// ---- exercises-escenas.js ----
// Ejercicios del modo "🎮 Escenas": el estudiante escribe el script de un nodo, pulsa ▶ Jugar y,
// si el script se comporta como el de referencia, la escena arranca y puede jugarla.
//
// Cada ejercicio:
//   id, difficulty, title, prompt (HTML; los <code> se pueden tocar para insertarlos en el editor),
//   scene      -> clave de SCENE_TEMPLATES donde se juega
//   solution   -> script de referencia (también es la "solución" del candado 🔒)
//   hints      -> pistas de la más vaga a la más concreta (las del esqueleto se añaden solas)
//   requires   -> regex que debe aparecer en el código (+ mensaje si falta)
//   params     -> variables @export que el estudiante puede cambiar (la solución se prueba con SUS valores)
//   scenarios  -> teclas mantenidas durante 1 s; se compara el script del estudiante con la solución

const SCENE_EXERCISES = [
  {
    id: 'escena-topdown-mover-correr',
    difficulty: 'facil',
    title: L('Movimiento top-down con correr', 'Top-down movement with run'),
    scene: 'movimiento',
    prompt: L(
      "<b>Mini proyecto:</b> un personaje top-down que además lleva sus <b>estadísticas</b> en otro script. <b>1)</b> En <code>script.gd</code> haz el movimiento: <code>extends CharacterBody2D</code>, <code>@export var speed: float = 150.0</code> y <code>@export var run_speed: float = 250.0</code>; en <code>_physics_process(delta)</code> crea <code>direction</code> con <code>Input.get_axis(...)</code> en X e Y, normalízala, usa <code>run_speed</code> mientras <code>Input.is_action_pressed(\"run\")</code> (Shift) y termina con <code>velocity = direction * current_speed</code> y <code>move_and_slide()</code>. <b>2)</b> Abre la pestaña <code>estadisticas.gd</code> (ya está creada) y completa <code>registrar(vel)</code>: con <code>if / elif</code> y <code>vel.length()</code> decide si está quieto, caminando o corriendo (corriendo = más que <code>LIMITE_CORRER</code>), guarda el estado, suma 1 a <code>frames[NOMBRES[estado]]</code> y devuelve <code>true</code> solo cuando <i>acaba de empezar</i> a correr. <b>3)</b> Completa <code>resumen()</code>: con un <code>for</code> sobre <code>frames</code> arma el texto <code>\"quieto: 2  caminando: 1  corriendo: 2  \"</code>. <b>4)</b> En <code>script.gd</code> crea <code>var stats = Estadisticas.new()</code>, declara <code>signal empezo_a_correr</code> con una función <code>_on_empezo_a_correr()</code> que imprima <code>stats.resumen()</code>, conéctala con <code>.connect(...)</code> y, al final de <code>_physics_process</code>, llama a <code>stats.registrar(velocity)</code> y emite la señal si devuelve <code>true</code>. Cuando acabes, pulsa <b>▶ Jugar</b>.",
      "<b>Mini project:</b> a top-down character that also keeps its <b>stats</b> in another script. <b>1)</b> In <code>script.gd</code> write the movement: <code>extends CharacterBody2D</code>, <code>@export var speed: float = 150.0</code> and <code>@export var run_speed: float = 250.0</code>; in <code>_physics_process(delta)</code> build <code>direction</code> with <code>Input.get_axis(...)</code> for X and Y, normalize it, use <code>run_speed</code> while <code>Input.is_action_pressed(\"run\")</code> (Shift) and finish with <code>velocity = direction * current_speed</code> and <code>move_and_slide()</code>. <b>2)</b> Open the <code>estadisticas.gd</code> tab (already created) and complete <code>registrar(vel)</code>: with <code>if / elif</code> and <code>vel.length()</code> decide idle, walking or running (running = above <code>LIMITE_CORRER</code>), store the state, add 1 to <code>frames[NOMBRES[estado]]</code> and return <code>true</code> only when it <i>just started</i> running. <b>3)</b> Complete <code>resumen()</code>: with a <code>for</code> over <code>frames</code> build the text <code>\"quieto: 2  caminando: 1  corriendo: 2  \"</code>. <b>4)</b> In <code>script.gd</code> create <code>var stats = Estadisticas.new()</code>, declare <code>signal empezo_a_correr</code> with a function <code>_on_empezo_a_correr()</code> that prints <code>stats.resumen()</code>, connect it with <code>.connect(...)</code> and, at the end of <code>_physics_process</code>, call <code>stats.registrar(velocity)</code> and emit the signal if it returns <code>true</code>. When you are done, press <b>▶ Play</b>."
    ),
    solution:
`extends CharacterBody2D

@export var speed: float = 150.0
@export var run_speed: float = 250.0

var stats = Estadisticas.new()

signal empezo_a_correr

func _on_empezo_a_correr():
	print("¡Empezaste a correr! ", stats.resumen())

empezo_a_correr.connect(_on_empezo_a_correr)

func _physics_process(delta):
	var direction = Vector2(
		Input.get_axis("ui_left", "ui_right"),
		Input.get_axis("ui_up", "ui_down")
	)
	direction = direction.normalized()

	var current_speed = speed
	if Input.is_action_pressed("run"):
		current_speed = run_speed

	velocity = direction * current_speed
	move_and_slide()

	if stats.registrar(velocity):
		empezo_a_correr.emit()
`,
    // scripts extra del proyecto: los de partida se crean al abrir el ejercicio; los de la solución se usan para comparar
    starterScripts: { estadisticas: "class_name Estadisticas\n\n# Tipado, const y enum\nenum Estado { QUIETO, CAMINANDO, CORRIENDO }\nconst NOMBRES = [\"quieto\", \"caminando\", \"corriendo\"]\nconst LIMITE_CORRER = 200.0\n\nvar estado: int = 0\nvar frames = {\"quieto\": 0, \"caminando\": 0, \"corriendo\": 0}\n\n# Recibe la velocity. Devuelve true solo en el frame en que EMPIEZA a correr.\nfunc registrar(vel: Vector2) -> bool:\n    # TODO 1: crea \"nuevo\" (Estado.QUIETO, Estado.CAMINANDO o Estado.CORRIENDO) con if / elif usando vel.length()\n    # TODO 2: calcula si empezó a correr (ahora corre y antes no), actualiza \"estado\"\n    # TODO 3: suma 1 a frames[NOMBRES[estado]]\n    return false\n\n# Devuelve un texto como \"quieto: 2  caminando: 1  corriendo: 2  \"\nfunc resumen() -> String:\n    # TODO 4: recorre \"frames\" con un for y ve armando el texto\n    return \"\"\n" },
    solutionScripts: { estadisticas: "class_name Estadisticas\n\nenum Estado { QUIETO, CAMINANDO, CORRIENDO }\nconst NOMBRES = [\"quieto\", \"caminando\", \"corriendo\"]\nconst LIMITE_CORRER = 200.0\n\nvar estado: int = 0\nvar frames = {\"quieto\": 0, \"caminando\": 0, \"corriendo\": 0}\n\nfunc registrar(vel: Vector2) -> bool:\n    var nuevo: int = Estado.QUIETO\n    if vel.length() > LIMITE_CORRER:\n        nuevo = Estado.CORRIENDO\n    elif vel.length() > 0:\n        nuevo = Estado.CAMINANDO\n    var empezo = nuevo == Estado.CORRIENDO and estado != Estado.CORRIENDO\n    estado = nuevo\n    frames[NOMBRES[estado]] += 1\n    return empezo\n\nfunc resumen() -> String:\n    var texto = \"\"\n    for nombre in frames:\n        texto += nombre + \": \" + str(frames[nombre]) + \"  \"\n    return texto\n" },
    scriptTests: [
      { file: 'estadisticas.gd',
        program: "var s = Estadisticas.new()\nfor v in [Vector2(0, 0), Vector2(100, 0), Vector2(250, 0), Vector2(250, 0), Vector2(0, 0)]:\n\tprint(s.registrar(v))\nprint(s.resumen())",
        expected: 'false\nfalse\ntrue\nfalse\nfalse\nquieto: 2  caminando: 1  corriendo: 2' },
    ],
    hints: [
      L('Empieza con <code>extends CharacterBody2D</code>: es el nodo que trae <code>velocity</code> y <code>move_and_slide()</code>.',
        'Start with <code>extends CharacterBody2D</code>: that node provides <code>velocity</code> and <code>move_and_slide()</code>.'),
      L('La dirección sale de dos ejes: <code>Input.get_axis("ui_left", "ui_right")</code> para X e <code>Input.get_axis("ui_up", "ui_down")</code> para Y, juntos dentro de un <code>Vector2(...)</code>.',
        'The direction comes from two axes: <code>Input.get_axis("ui_left", "ui_right")</code> for X and <code>Input.get_axis("ui_up", "ui_down")</code> for Y, together inside a <code>Vector2(...)</code>.'),
      L('En diagonal X e Y valen 1 y vas ~1.41 veces más rápido. Se arregla con <code>direction = direction.normalized()</code>.',
        'On a diagonal X and Y are both 1 and you move ~1.41 times faster. Fix it with <code>direction = direction.normalized()</code>.'),
      L('Guarda la rapidez en una variable: <code>var current_speed = speed</code> y, solo dentro de <code>if Input.is_action_pressed("run"):</code>, cámbiala a <code>run_speed</code>.',
        'Store the speed in a variable: <code>var current_speed = speed</code> and, only inside <code>if Input.is_action_pressed("run"):</code>, change it to <code>run_speed</code>.'),
      L('Al final: <code>velocity = direction * current_speed</code> y después <code>move_and_slide()</code>. Sin esa llamada el personaje no se mueve.',
        'At the end: <code>velocity = direction * current_speed</code> and then <code>move_and_slide()</code>. Without that call the character will not move.'),
      L("Las estadísticas viven en la pestaña <code>estadisticas.gd</code>: es una clase (<code>class_name Estadisticas</code>). Desde <code>script.gd</code> se crea con <code>Estadisticas.new()</code>.",
        "The stats live in the <code>estadisticas.gd</code> tab: it is a class (<code>class_name Estadisticas</code>). From <code>script.gd</code> create it with <code>Estadisticas.new()</code>."),
      L("En <code>registrar</code>: <code>var nuevo: int = Estado.QUIETO</code>; <code>if vel.length() > LIMITE_CORRER:</code> → corriendo; <code>elif vel.length() > 0:</code> → caminando.",
        "In <code>registrar</code>: <code>var nuevo: int = Estado.QUIETO</code>; <code>if vel.length() > LIMITE_CORRER:</code> → running; <code>elif vel.length() > 0:</code> → walking."),
      L("Empezó a correr si <code>nuevo == Estado.CORRIENDO and estado != Estado.CORRIENDO</code>. Guárdalo en una variable ANTES de hacer <code>estado = nuevo</code>.",
        "It just started running if <code>nuevo == Estado.CORRIENDO and estado != Estado.CORRIENDO</code>. Store it in a variable BEFORE doing <code>estado = nuevo</code>."),
      L("Para contar: <code>frames[NOMBRES[estado]] += 1</code>. Para el texto: <code>for nombre in frames:</code> y <code>texto += nombre + \": \" + str(frames[nombre]) + \"  \"</code>.",
        "To count: <code>frames[NOMBRES[estado]] += 1</code>. For the text: <code>for nombre in frames:</code> and <code>texto += nombre + \": \" + str(frames[nombre]) + \"  \"</code>."),
      L("En <code>script.gd</code>: <code>signal empezo_a_correr</code>, tu función <code>_on_empezo_a_correr()</code>, <code>empezo_a_correr.connect(_on_empezo_a_correr)</code> y al final de <code>_physics_process</code>: <code>if stats.registrar(velocity): empezo_a_correr.emit()</code>.",
        "In <code>script.gd</code>: <code>signal empezo_a_correr</code>, your function <code>_on_empezo_a_correr()</code>, <code>empezo_a_correr.connect(_on_empezo_a_correr)</code> and at the end of <code>_physics_process</code>: <code>if stats.registrar(velocity): empezo_a_correr.emit()</code>."),
    ],
    params: ['speed', 'run_speed'],
    requires: [
      { re: /^\s*extends\s+CharacterBody2D\b/m,
        msg: L('Falta <code>extends CharacterBody2D</code> al principio del script.', 'Missing <code>extends CharacterBody2D</code> at the top of the script.') },
      { re: /func\s+_physics_process\s*\(/,
        msg: L('Falta la función <code>_physics_process(delta)</code>.', 'The <code>_physics_process(delta)</code> function is missing.') },
    ],
    requires2: [
      { re: /Estadisticas\.new\(\)|preload\([^)]*estadisticas/, msg: L('Crea las estadísticas en <code>script.gd</code>: <code>var stats = Estadisticas.new()</code>.', 'Create the stats in <code>script.gd</code>: <code>var stats = Estadisticas.new()</code>.') },
      { re: /^\s*signal\s+empezo_a_correr/m, msg: L('Falta declarar la señal <code>signal empezo_a_correr</code>.', 'The <code>signal empezo_a_correr</code> declaration is missing.') },
      { re: /empezo_a_correr\s*\.\s*connect\s*\(/, msg: L('Conecta la señal con <code>empezo_a_correr.connect(...)</code>.', 'Connect the signal with <code>empezo_a_correr.connect(...)</code>.') },
      { re: /\.registrar\s*\(\s*velocity\s*\)/, msg: L('Llama a <code>stats.registrar(velocity)</code> en <code>_physics_process</code>.', 'Call <code>stats.registrar(velocity)</code> in <code>_physics_process</code>.') },
    ],
    scenarios: [
      { actions: [], label: L('sin tocar ninguna tecla', 'with no key pressed'),
        tip: L('Sin teclas la <code>velocity</code> debe ser (0, 0): el personaje se queda quieto.', 'With no keys the <code>velocity</code> must be (0, 0): the character stays still.') },
      { actions: ['ui_right'], label: L('al ir a la derecha', 'when moving right'),
        tip: L('Revisa la dirección con <code>Input.get_axis(...)</code> y que uses <code>speed</code>.', 'Check the direction with <code>Input.get_axis(...)</code> and that you use <code>speed</code>.') },
      { actions: ['ui_right', 'ui_down'], label: L('al ir en diagonal (→ y ↓)', 'when moving diagonally (→ and ↓)'),
        tip: L('¿Normalizaste la dirección? Con <code>direction = direction.normalized()</code> la diagonal no es más rápida.', 'Did you normalize the direction? With <code>direction = direction.normalized()</code> the diagonal is not faster.') },
      { actions: ['ui_right', 'run'], label: L('al correr a la derecha (Shift)', 'when running right (Shift)'),
        tip: L('Con la acción <code>"run"</code> presionada debes usar <code>run_speed</code>.', 'With the <code>"run"</code> action pressed you must use <code>run_speed</code>.') },
      { actions: ['ui_left', 'ui_up', 'run'], label: L('al correr en diagonal (← y ↑)', 'when running diagonally (← and ↑)'),
        tip: L('Normaliza la dirección <b>antes</b> de multiplicarla por la rapidez.', 'Normalize the direction <b>before</b> multiplying it by the speed.') },
    ],
  },
];

const SCENE_SIM_FRAMES = 60;   // 1 segundo a 60 fps

function fmtSceneVec(v) {
  return (v && typeof v.x === 'number') ? '(' + v.x.toFixed(1) + ', ' + v.y.toFixed(1) + ')' : String(v);
}

// Compara el script del estudiante con el de referencia.
// Devuelve { ok: true } o { ok: false, message: <HTML> } con la razón concreta del fallo.
// Los valores de las variables @export (speed, run_speed...) se pueden cambiar: el script de referencia
// se prueba con los valores del propio estudiante, así solo se compara el comportamiento.
function solutionWithParams(ex, values) {
  let sol = ex.solution;
  for (const name of ex.params || []) {
    const v = values[name];
    if (typeof v !== 'number' || !isFinite(v)) continue;
    sol = sol.replace(new RegExp('(@export\\s+var\\s+' + name + '\\b[^=\\n]*=\\s*)-?[\\d.]+'), '$1' + String(v));
  }
  return sol;
}

function checkSceneExercise(ex, code) {
  for (const r of [...(ex.requires || []), ...(ex.requires2 || [])]) {
    if (!r.re.test(code)) return { ok: false, message: r.msg };
  }
  // proyectos con varios scripts: se prueba cada script extra con un mini programa y se compara su salida
  const files = (window.gdScriptFiles ? gdScriptFiles() : {});
  const bs = window.gdBuildWith ? gdBuildWith(files, code) : { code, ranges: [], offset: 0 };
  for (const t of ex.scriptTests || []) {
    const out = [];
    try { new Interpreter((m, isErr) => { if (!isErr) out.push(String(m).trimEnd()); }).run(gdBuildWith(files, t.program).code); }
    catch (e) {
      const ge = (typeof godotError === 'function') ? godotError(e.message) : { head: e.message, tip: '' };
      return { ok: false, message: `<code>${t.file}</code>: ` + escapeHintHtml(ge.head) + (ge.tip ? ' — ' + ge.tip : '') };
    }
    if (out.join('\n') !== t.expected) {
      return { ok: false, message: L(
        `Prueba de <code>${t.file}</code>: se esperaba <code>${escapeHintHtml(t.expected.replace(/\n/g, ' | '))}</code> pero tu script dio <code>${escapeHintHtml(out.join(' | ') || '(nada)')}</code>.`,
        `Test of <code>${t.file}</code>: expected <code>${escapeHintHtml(t.expected.replace(/\n/g, ' | '))}</code> but your script gave <code>${escapeHintHtml(out.join(' | ') || '(nothing)')}</code>.`) };
    }
  }
  for (const sc of ex.scenarios) {
    let want, got;
    try { got = simulateScene(ex.scene, bs.code, sc.actions, SCENE_SIM_FRAMES); }
    catch (e) {
      if (window.gdRemap) e.message = gdRemap(e.message, bs);
      const ge = (typeof godotError === 'function') ? godotError(e.message) : { head: e.message, tip: '' };
      return { ok: false, message: escapeHintHtml(ge.head) + (ge.tip ? ' — ' + ge.tip : '') };
    }
    const values = {};
    for (const name of ex.params || []) { const v = got.globals[name]; values[name] = (v && typeof v === 'object' && 'v' in v) ? v.v : v; }
    try { want = simulateScene(ex.scene, window.gdBuildWith ? gdBuildWith(ex.solutionScripts || {}, solutionWithParams(ex, values)).code : solutionWithParams(ex, values), sc.actions, SCENE_SIM_FRAMES); }
    catch (e) { return { ok: true }; }   // la solución de referencia no debería fallar; si pasa, no bloqueamos
    const dv = Math.hypot(want.velocity.x - got.velocity.x, want.velocity.y - got.velocity.y);
    if (!(dv < 0.01)) {
      return { ok: false, message: L(
        `${sc.label}: la <code>velocity</code> debería ser ${fmtSceneVec(want.velocity)} y la tuya es ${fmtSceneVec(got.velocity)}. ${sc.tip}`,
        `${sc.label}: <code>velocity</code> should be ${fmtSceneVec(want.velocity)} and yours is ${fmtSceneVec(got.velocity)}. ${sc.tip}`) };
    }
    const dp = Math.hypot(want.position.x - got.position.x, want.position.y - got.position.y);
    if (!(dp < 0.5)) {
      return { ok: false, message: L(
        `${sc.label}: tu <code>velocity</code> está bien, pero el personaje no se mueve como debería. ¿Llamas a <code>move_and_slide()</code> al final de <code>_physics_process</code>?`,
        `${sc.label}: your <code>velocity</code> is right, but the character does not move as it should. Do you call <code>move_and_slide()</code> at the end of <code>_physics_process</code>?`) };
    }
  }
  return { ok: true };
}
