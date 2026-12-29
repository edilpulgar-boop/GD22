// ---- mini juego de plataformas en 6 pasos: moverse, saltar, monedas, daño, disparar, ganar/perder ----
(function () {
  SCENE_KEY_TO_ACTION.x = SCENE_KEY_TO_ACTION.X = 'shoot';
  const hit = (a, b) => Math.abs(a.x - b.x) < 24 && Math.abs(a.y - b.y) < 24;
  const nodes = (it, g) => it.callMethod(it.nodeCall(it.root, 'get_tree', []), 'get_nodes_in_group', [g]);
  function spawn(it, group, x, y) {
    const n = it.instantiateClass('Area2D', []);
    n.position = makeVec(x, y);
    it.nodeCall(n, 'add_to_group', [group]);
    it.nodeCall(it.root, 'add_child', [n]);
    return n;
  }
  const fire = (it, name, args) => { if (it.functions[name]) it.callFunction(name, args, it.globals); };

  function setup(it, st) {
    SCENE_TEMPLATES.personaje_plat.setupGlobals(it, st);
    it.globals.position = it.globals.global_position = makeVec(40, 386);
    it.hostFunctions.ganar = () => { st.end = 'win'; return null; };
    it.hostFunctions.perder = () => { st.end = 'lose'; return null; };
    const move = it.hostFunctions.move_and_slide;
    // cada move_and_slide() hace avanzar también el mundo
    it.hostFunctions.move_and_slide = () => {
      if (st.end) return null;
      if (!st.ready) {
        st.ready = true;
        [[130, 374], [300, 300], [440, 374]].forEach(p => spawn(it, 'monedas', ...p));
        [220, 370, 540].forEach(x => spawn(it, 'enemigos', x, 374));
      }
      move();
      const p = it.globals.position, vx = it.globals.velocity.x;
      if (vx) st.dir = Math.sign(vx);
      for (const b of nodes(it, 'balas')) {
        if (!b.position) b.position = p;
        b.position = makeVec(b.position.x + 420 * st.dir * st.delta, b.position.y);
        const e = nodes(it, 'enemigos').find(n => hit(n.position, b.position));
        if (e) fire(it, '_on_bala_impacto', [b, e]);
        if (b.position.x < 0 || b.position.x > 600) it.nodeCall(b, 'queue_free', []);
      }
      for (const n of [...nodes(it, 'monedas'), ...nodes(it, 'enemigos')]) {
        const on = !n.__node.queued && hit(n.position, p);
        if (on && !st.touching.has(n)) fire(it, '_on_area_entered', [n]);
        if (on) st.touching.add(n); else st.touching.delete(n);
      }
      it.advance(st.delta);
      st.world = { coins: nodes(it, 'monedas'), foes: nodes(it, 'enemigos'), shots: nodes(it, 'balas') };
      return null;
    };
  }

  function draw(ctx, canvas, st, it) {
    const g = it.globals, p = isVec(g.position) ? g.position : makeVec(40, 386);
    ctx.fillStyle = '#141a22';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const box = (o, s, color) => { if (o) { ctx.fillStyle = color; ctx.fillRect(o.x - s / 2, o.y - s / 2, s, s); } };
    const w = st.world || { coins: [], foes: [], shots: [] };
    w.coins.forEach(n => box(n.position, 16, '#ffd166'));
    w.foes.forEach(n => box(n.position, 24, '#ff6b6b'));
    w.shots.forEach(n => box(n.position, 8, '#e7eaf1'));
    box(p, 28, '#5fd9c0');
    ctx.fillStyle = '#e7eaf1';
    ctx.font = "14px 'JetBrains Mono', monospace";
    const hud = ['monedas', 'vida'].filter(k => g[k] !== undefined).map(k => k + ': ' + Number(g[k])).join('   ');
    ctx.fillText(hud, 10, 20);
    if (st.end) { ctx.font = '32px Inter, sans-serif'; ctx.fillText(st.end === 'win' ? L('¡Ganaste!', 'You win!') : L('Perdiste', 'You lose'), 220, 180); }
  }

  SCENE_TEMPLATES.juego = {
    exerciseOnly: true, label: L('Mini juego', 'Mini game'),
    hint: L('← → moverte · Espacio: saltar · X: disparar', '← → move · Space: jump · X: shoot'),
    touchLabel: 'shoot', touchAction: 'shoot', touchLabel2: 'jump', touchAction2: 'jump',
    createInitialState: () => ({ delta: 1 / 60, trail: [], blocks: [], touching: new Set(), dir: 1 }),
    setupGlobals: setup, draw,
  };

  // ---- pasos (cada uno añade algo al anterior) ----
  const move = `func _physics_process(delta):
    velocity.x = Input.get_axis("ui_left", "ui_right") * 200
`;
  const jump = `    if not is_on_floor():
        velocity.y += 980 * delta
    if Input.is_action_just_pressed("jump") and is_on_floor():
        velocity.y = -450
`;
  const shoot = `    if Input.is_action_just_pressed("shoot"):
        var bala = Node2D.new()
        bala.add_to_group("balas")
        bala.position = position
        add_child(bala)
`;
  const end = `    move_and_slide()
`;
  const coins = `var monedas = 0

func _on_area_entered(area):
    if area.is_in_group("monedas"):
        monedas += 1
        area.queue_free()
`;
  const damage = `    if area.is_in_group("enemigos"):
        vida -= 1
        area.queue_free()
`;
  const hitFn = `
func _on_bala_impacto(bala, enemigo):
    bala.queue_free()
    enemigo.queue_free()
`;
  const s4 = 'var vida = 3\n' + coins + damage;
  const solutions = [
    move + end,
    move + jump + end,
    coins + '\n' + move + jump + end,
    s4 + '\n' + move + jump + end,
    s4 + hitFn + '\n' + move + jump + shoot + end,
    s4.replace('monedas += 1\n', 'monedas += 1\n        if monedas == 3:\n            ganar()\n').replace('vida -= 1\n', 'vida -= 1\n        if vida <= 0:\n            perder()\n') + hitFn + '\n' + move + jump + shoot + end,
  ];

  // prueba cada mecánica que ya debería estar en ese paso
  function check(step, code) {
    const make = () => {
      const it = new Interpreter(() => {}), st = SCENE_TEMPLATES.juego.createInitialState();
      setup(it, st);
      const input = it.globals.Input = { __gd_input: true, heldActions: new Set(), justPressedActions: new Set() };
      it.run(code);
      const frames = (n) => { for (let i = 0; i < n; i++) { it.steps = 0; it.callFunction('_physics_process', [mkF(1 / 60)], it.globals); input.justPressedActions.clear(); } };
      frames(5);
      return { it, st, input, frames };
    };
    const need = (ok, es, en) => { if (!ok) throw new Error(L(es, en)); };
    let t = make();
    need(t.st.ready, 'Llama a move_and_slide() dentro de _physics_process(delta).', 'Call move_and_slide() inside _physics_process(delta).');
    for (const [key, sign] of [['ui_right', 1], ['ui_left', -1]]) {
      t = make(); t.input.heldActions.add(key); t.frames(2);
      need(Math.sign(t.it.globals.velocity.x) === sign, 'El personaje no se mueve bien a izquierda y derecha.', 'The character does not move left and right correctly.');
    }
    if (step >= 2) {
      t = make(); t.input.justPressedActions.add('jump'); t.frames(1);
      need(t.it.globals.velocity.y < 0, 'Al pulsar "jump" en el suelo debe saltar.', 'Pressing "jump" on the floor must jump.');
      t.frames(120);
      need(t.it.globals.position.y > 380, 'Después de saltar debe caer: aplica gravedad.', 'It must fall after jumping: apply gravity.');
    }
    const touch = (group) => { const n = spawn(t.it, group, 0, 0); fire(t.it, '_on_area_entered', [n]); return n; };
    if (step >= 3) {
      t = make(); const c = touch('monedas');
      need(Number(t.it.globals.monedas) === 1 && c.__node.queued, 'Al tocar una moneda: monedas suma 1 y la moneda hace queue_free().', 'Touching a coin: monedas adds 1 and the coin calls queue_free().');
    }
    if (step >= 4) {
      t = make(); const before = Number(t.it.globals.vida), e = touch('enemigos');
      need(Number(t.it.globals.vida) === before - 1 && e.__node.queued, 'Al tocar un enemigo: vida baja 1 y el enemigo hace queue_free().', 'Touching an enemy: vida drops by 1 and the enemy calls queue_free().');
    }
    if (step >= 5) {
      t = make(); t.input.justPressedActions.add('shoot'); t.frames(1);
      need(nodes(t.it, 'balas').length === 1, 'Al pulsar "shoot" crea una bala, ponla en el grupo "balas" y agrégala con add_child().', 'On "shoot" create a bullet, add it to group "balas" and add_child() it.');
      const b = spawn(t.it, 'balas', 0, 0), e = spawn(t.it, 'enemigos', 0, 0);
      fire(t.it, '_on_bala_impacto', [b, e]);
      need(b.__node.queued && e.__node.queued, '_on_bala_impacto debe liberar la bala y el enemigo.', '_on_bala_impacto must free the bullet and the enemy.');
    }
    if (step >= 6) {
      t = make(); touch('monedas'); touch('monedas'); need(!t.st.end, 'Todavía no debes ganar con 2 monedas.', 'You must not win with 2 coins yet.');
      touch('monedas'); need(t.st.end === 'win', 'Con 3 monedas llama a ganar().', 'With 3 coins call ganar().');
      t = make(); for (let i = 0; i < 3; i++) touch('enemigos');
      need(t.st.end === 'lose', 'Cuando vida llegue a 0 llama a perder().', 'When vida reaches 0 call perder().');
    }
  }

  const info = [
    ['Moverse', 'Move', 'En <code>_physics_process(delta)</code> pon <code>velocity.x</code> con <code>Input.get_axis("ui_left", "ui_right")</code> por 200 y llama <code>move_and_slide()</code>.'],
    ['Saltar', 'Jump', 'Añade gravedad (<code>velocity.y += 980 * delta</code> si no <code>is_on_floor()</code>) y salta con <code>Input.is_action_just_pressed("jump")</code> (<code>velocity.y = -450</code>).'],
    ['Monedas', 'Coins', 'Crea <code>var monedas = 0</code> y <code>func _on_area_entered(area)</code>: si <code>area.is_in_group("monedas")</code>, suma 1 y <code>area.queue_free()</code>.'],
    ['Recibir daño', 'Take damage', 'Crea <code>var vida = 3</code>. En <code>_on_area_entered</code>, si es del grupo <code>"enemigos"</code>, resta 1 y libéralo.'],
    ['Disparar', 'Shoot', 'Con <code>Input.is_action_just_pressed("shoot")</code> crea <code>Node2D.new()</code>, ponlo en <code>"balas"</code>, dale <code>position</code> y usa <code>add_child</code>. En <code>func _on_bala_impacto(bala, enemigo)</code> libera los dos.'],
    ['Ganar o perder', 'Win or lose', 'Con 3 monedas llama <code>ganar()</code>. Si <code>vida &lt;= 0</code> llama <code>perder()</code>.'],
  ];
  const DIFF = ['facil', 'facil', 'medio', 'medio', 'dificil', 'experto'];
  info.forEach(([es, en, text], i) => SCENE_EXERCISES.push({
    id: 'escena-juego-' + (i + 1), gameStep: i + 1, difficulty: DIFF[i], scene: 'juego',
    title: L(`Juego ${i + 1}/6: ${es}`, `Game ${i + 1}/6: ${en}`),
    prompt: text, solution: solutions[i], hints: [], scenarios: [],
  }));

  const KEY = 'gdconsola_game_code_v1';   // para seguir en el paso siguiente con tu propio código
  const original = checkSceneExercise;
  checkSceneExercise = function (ex, code) {
    if (!ex.gameStep) return original(ex, code);
    try { check(ex.gameStep, code); } catch (e) { return { ok: false, message: escapeHintHtml(e.message) }; }
    try { localStorage.setItem(KEY + ex.gameStep, code); } catch (e) { /* sin almacenamiento */ }
    return { ok: true };
  };
  const present = presentCurrentExercise;
  presentCurrentExercise = function (...args) {
    present.apply(this, args);
    const ex = currentExercise && SCENE_EXERCISES.find(x => x.id === currentExercise.id);
    if (!ex || !ex.gameStep) return;
    let saved = null;
    try { saved = localStorage.getItem(KEY + ex.gameStep) || localStorage.getItem(KEY + (ex.gameStep - 1)); } catch (e) { /* nada */ }
    if (saved) setEditorValue(saved, 0, true);
  };
  refreshStats();
})();
