// ---- nodos de Godot simulados ($, grupos, queue_free, Area2D, Timer, await, instantiate) y su tema de ejercicios ----
(function () {
  const P = Interpreter.prototype;
  const BASES = { Node: null, Node2D: 'Node', Area2D: 'Node2D', Timer: 'Node' };
  const signal = n => ({ __gdsignal: n, listeners: [] });
  const isNode = o => !!(o && o.__node);
  const API = ['add_child', 'remove_child', 'get_node', 'has_node', 'get_parent', 'get_children', 'get_child_count', 'add_to_group', 'is_in_group', 'queue_free', 'is_queued_for_deletion', 'get_tree', 'start', 'stop'];
  const fail = (es, en) => { throw new Error(L(es, en)); };

  // traduce $Nodo, await y preload("res://X.tscn") a llamadas que el intérprete entiende
  function translate(code, bases) {
    return code.split('\n').map(line => line
      .replace(/^(\s*class\s+)(\w+)\s+extends\s+(\w+)\s*:/, (m, head, name, base) => { bases[name] = base; return `${head}${name}:`; })
      .replace(/preload\(\s*"res:\/\/(\w+)\.tscn"\s*\)/g, '__scene("$1")')
      .replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#.*)|\$(?:"([^"]*)"|([A-Za-z_][\w\/]*))/g, (m, skip, a, b) => skip || `get_node("${a || b}")`)
      .replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#.*)|\bawait\s+([^#]+?)\s*(?=#|$)/g, (m, skip, expr) => skip || `__await(${expr})`)
    ).join('\n');
  }

  const run = P.run;
  P.run = function (code) {
    for (const [name, base] of Object.entries(BASES)) {
      this.classes[name] = { name, extendsName: base, fields: [], methods: {} };
      this.globals[name] = { __gdclass: name };
    }
    this.timers = []; this.freed = []; this.named = 0;
    this.root = this.instantiateClass('Node', []);
    this.root.name = 'Main';
    this.bases = {};
    run.call(this, translate(code, this.bases));
    for (const t of this.timers.filter(x => x.one_shot)) this.advance(t.__left);   // los de un disparo llegan a sonar
    this.flush();
  };

  const exec = P.execStmtInner;
  P.execStmtInner = function (s, scope) {   // class Bala extends Node2D:
    const r = exec.call(this, s, scope);
    if (s.type === 'class' && this.bases && this.bases[s.name]) this.classes[s.name].extendsName = this.bases[s.name];
    return r;
  };

  const make = P.instantiateClass;
  P.instantiateClass = function (name, args) {
    const o = make.call(this, name, args);
    const chain = [];
    for (let c = name; c && this.classes[c]; c = this.classes[c].extendsName) chain.push(c);
    if (!chain.includes('Node')) return o;
    Object.defineProperties(o, { __node: { value: { kids: [], parent: null, groups: new Set(), queued: false, ready: false, chain } } });
    if (!('name' in o)) o.name = '';
    if (chain.includes('Area2D')) { o.body_entered = signal('body_entered'); o.area_entered = signal('area_entered'); }
    if (chain.includes('Timer')) Object.assign(o, { timeout: signal('timeout'), wait_time: 1, one_shot: false });
    return o;
  };

  P.detach = function (o) {
    const p = o.__node.parent;
    if (p) p.__node.kids.splice(p.__node.kids.indexOf(o), 1);
    o.__node.parent = null;
  };
  P.flush = function () {   // fin del cuadro: aquí se borra lo marcado con queue_free()
    const kill = o => { o.__node.kids.slice().forEach(kill); this.detach(o); o.__node.dead = true; this.timers = this.timers.filter(t => t !== o); };
    this.freed.splice(0).forEach(kill);
  };
  P.advance = function (seconds) {   // reloj virtual: hace sonar los Timer en orden
    let left = Number(seconds);
    for (;;) {
      this.tick();
      const t = this.timers.slice().sort((a, b) => a.__left - b.__left)[0];
      if (!t || t.__left > left + 1e-9) break;
      const step = t.__left;
      left -= step;
      this.timers.forEach(x => { x.__left -= step; });
      if (t.one_shot) this.timers.splice(this.timers.indexOf(t), 1); else t.__left = Number(t.wait_time);
      this.callMethod(t.timeout, 'emit', []);
    }
    this.timers.forEach(x => { x.__left -= left; });
    this.flush();
  };

  function group(root, g, out = []) {
    if (root.__node.groups.has(g)) out.push(root);
    root.__node.kids.forEach(k => group(k, g, out));
    return out;
  }
  function find(o, path) {
    for (const part of String(path).split('/')) o = o && (part === '..' ? o.__node.parent : o.__node.kids.find(k => k.name === part));
    return o || null;
  }
  P.nodeCall = function (o, m, a) {
    const n = o.__node;
    switch (m) {
      case 'add_child': {
        const k = a[0];
        if (!isNode(k)) fail('add_child() necesita un nodo', 'add_child() needs a node');
        if (k.__node.parent) fail('Ese nodo ya tiene padre', 'That node already has a parent');
        if (!k.name) k.name = k.__gdclass_instance + (++this.named);
        k.__node.parent = o; n.kids.push(k);
        const ready = !k.__node.ready && this.findMethod(k.__gdclass_instance, '_ready');
        k.__node.ready = true;
        if (ready) this.invokeMethod(k, ready.def, []);
        return null;
      }
      case 'remove_child': this.detach(a[0]); return null;
      case 'get_node': return find(o, a[0]) || fail(`Nodo no encontrado: "${a[0]}"`, `Node not found: "${a[0]}"`);
      case 'has_node': return !!find(o, a[0]);
      case 'get_parent': return n.parent;
      case 'get_children': return n.kids.slice();
      case 'get_child_count': return n.kids.length;
      case 'add_to_group': n.groups.add(a[0]); return null;
      case 'is_in_group': return n.groups.has(a[0]);
      case 'queue_free': if (!n.queued) { n.queued = true; this.freed.push(o); } return null;
      case 'is_queued_for_deletion': return n.queued;
      case 'get_tree': return { __tree: true, process_frame: { __gdsignal: 'process_frame', listeners: [], __delay: 0 } };
      case 'start': case 'stop':
        if (!n.chain.includes('Timer')) fail(`Solo un Timer tiene ${m}()`, `Only a Timer has ${m}()`);
        this.timers = this.timers.filter(t => t !== o);
        if (m === 'start') {
          if (a.length) o.wait_time = a[0];
          if (!(Number(o.wait_time) > 0)) fail('wait_time debe ser mayor que 0', 'wait_time must be greater than 0');
          Object.defineProperty(o, '__left', { value: Number(o.wait_time), writable: true, configurable: true });
          this.timers.push(o);
        }
        return null;
    }
  };

  const method = P.callMethod;
  P.callMethod = function (o, m, a) {
    if (o && o.__tree) {
      if (m === 'get_nodes_in_group') return group(this.root, a[0]);
      if (m === 'call_group') { group(this.root, a[0]).forEach(k => this.callMethod(k, a[1], a.slice(2))); return null; }
      if (m === 'create_timer') return { timeout: { __gdsignal: 'timeout', listeners: [], __delay: a[0] } };
    }
    if (o && o.__scene && m === 'instantiate') return this.instantiateClass(o.__scene, []);
    if (isNode(o) && API.includes(m) && !this.findMethod(o.__gdclass_instance, m)) return this.nodeCall(o, m, a);
    return method.call(this, o, m, a);
  };

  const call = P.callFunction;
  P.callFunction = function (name, args, scope) {
    if (name === '__scene') return { __scene: args[0] };
    if (name === 'is_instance_valid') return !!args[0] && !(args[0].__node && args[0].__node.dead);
    if (name === '__await') {
      const s = args[0];
      if (!s || s.__delay === undefined) fail('Aquí "await" solo sirve con get_tree().create_timer(...).timeout o get_tree().process_frame', '"await" only works here with get_tree().create_timer(...).timeout or get_tree().process_frame');
      this.advance(s.__delay);
      return null;
    }
    if (API.includes(name) && !this.functions[name]) {
      const self = scope && scope.self;
      if (!self) return this.nodeCall(this.root, name, args);
      if (isNode(self) && !this.findMethod(self.__gdclass_instance, name)) return this.nodeCall(self, name, args);
    }
    return call.call(this, name, args, scope);
  };

  // ---- ejercicios ----
  const ex = (id, difficulty, es, en, pes, pen, code) => ({ id: 'nodos-' + id, difficulty, title: L(es, en), build: () => ({ prompt: L(pes, pen), code }) });
  EXERCISES.nodos = { label: L('Nodos de Godot', 'Godot nodes'), generators: [
    ex('hijo', 'facil', 'Agregar un hijo', 'Add a child', 'Crea un <code>Node</code>, ponle de nombre "Arma", agrégalo como hijo y muestra <code>get_child_count()</code> y <code>$Arma.name</code>.', 'Create a <code>Node</code> named "Arma", add it as a child and print <code>get_child_count()</code> and <code>$Arma.name</code>.',
`var arma = Node.new()
arma.name = "Arma"
add_child(arma)
print(get_child_count())
print($Arma.name)`),
    ex('grupo', 'facil', 'Unirse a un grupo', 'Join a group', 'Crea un <code>Node</code>, agrégalo al grupo "enemigos" y muestra si está en "enemigos" y en "aliados".', 'Create a <code>Node</code>, add it to group "enemigos" and print whether it is in "enemigos" and in "aliados".',
`var orco = Node.new()
orco.add_to_group("enemigos")
print(orco.is_in_group("enemigos"))
print(orco.is_in_group("aliados"))`),
    ex('free', 'medio', 'queue_free en acción', 'queue_free at work', 'Crea un nodo hijo, llama <code>queue_free()</code> y muestra <code>is_queued_for_deletion()</code>. Espera <code>get_tree().process_frame</code> y muestra si sigue siendo válido y cuántos hijos quedan.', 'Create a child node, call <code>queue_free()</code>, print <code>is_queued_for_deletion()</code>. Await <code>get_tree().process_frame</code>, then print whether it is still valid and the child count.',
`var moneda = Node.new()
add_child(moneda)
moneda.queue_free()
print(moneda.is_queued_for_deletion())
await get_tree().process_frame
print(is_instance_valid(moneda))
print(get_child_count())`),
    ex('await', 'medio', 'Cuenta atrás', 'Countdown', 'Muestra 3, 2 y 1 esperando un segundo después de cada número con <code>await</code>, y al final "Ya".', 'Print 3, 2, 1 waiting one second after each with <code>await</code>, then "Ya".',
`for i in [3, 2, 1]:
    print(i)
    await get_tree().create_timer(1.0).timeout
print("Ya")`),
    ex('area', 'dificil', 'Area2D: recoger', 'Area2D: pick up', 'Crea un <code>Area2D</code> y conecta <code>body_entered</code> a una función que, si el cuerpo está en el grupo "jugador", muestre "Recogido". Simula el choque emitiendo la señal con un jugador.', 'Create an <code>Area2D</code> and connect <code>body_entered</code> to a function that prints "Recogido" if the body is in group "jugador". Simulate the hit by emitting the signal with a player.',
`func al_entrar(cuerpo):
    if cuerpo.is_in_group("jugador"):
        print("Recogido")

var area = Area2D.new()
area.body_entered.connect(al_entrar)
var jugador = Node2D.new()
jugador.add_to_group("jugador")
area.body_entered.emit(jugador)`),
    ex('timer', 'dificil', 'Nodo Timer', 'Timer node', 'Crea un <code>Timer</code> de un solo disparo y 2 segundos, conecta <code>timeout</code> a una función que muestre "Boom", agrégalo, inícialo y muestra "Esperando".', 'Create a one-shot 2 second <code>Timer</code>, connect <code>timeout</code> to a function printing "Boom", add it, start it and print "Esperando".',
`func explotar():
    print("Boom")

var t = Timer.new()
t.wait_time = 2.0
t.one_shot = true
t.timeout.connect(explotar)
add_child(t)
t.start()
print("Esperando")`),
    ex('instancia', 'experto', 'Instanciar escenas', 'Instance scenes', 'Declara <code>class Bala extends Node2D</code> con <code>dano = 5</code>. Instancia 3 con <code>preload("res://Bala.tscn")</code>, agrégalas y muestra la suma del daño de los hijos.', 'Declare <code>class Bala extends Node2D</code> with <code>dano = 5</code>. Instance 3 with <code>preload("res://Bala.tscn")</code>, add them and print the total damage of the children.',
`class Bala extends Node2D:
    var dano = 5

var escena = preload("res://Bala.tscn")
for i in range(3):
    add_child(escena.instantiate())
var total = 0
for b in get_children():
    total += b.dano
print(total)`),
    ex('callgroup', 'experto', 'Dañar a un grupo', 'Damage a group', 'Clase <code>Enemigo</code> (Node) con <code>vida = 10</code>, que en <code>_ready</code> se une a "enemigos", y un método <code>herir(n)</code> que reste y muestre la vida. Agrega 2 y usa <code>call_group</code> con 4.', 'Class <code>Enemigo</code> (Node) with <code>vida = 10</code> joining "enemigos" in <code>_ready</code>, plus <code>herir(n)</code> that subtracts and prints health. Add 2 and use <code>call_group</code> with 4.',
`class Enemigo extends Node:
    var vida = 10
    func _ready():
        add_to_group("enemigos")
    func herir(n):
        vida -= n
        print(vida)

add_child(Enemigo.new())
add_child(Enemigo.new())
get_tree().call_group("enemigos", "herir", 4)`),
    ex('oleada', 'maestro', 'Limpiar la oleada', 'Clear the wave', 'Agrega 4 nodos al grupo "enemigos". Libera los dos primeros del grupo, espera un cuadro y muestra cuántos quedan.', 'Add 4 nodes to group "enemigos". Free the first two in the group, wait a frame and print how many remain.',
`for i in range(4):
    var e = Node.new()
    e.add_to_group("enemigos")
    add_child(e)
var lista = get_tree().get_nodes_in_group("enemigos")
for i in range(2):
    lista[i].queue_free()
await get_tree().process_frame
print(get_tree().get_nodes_in_group("enemigos").size())`),
    ex('veneno', 'maestro', 'Veneno por tiempo', 'Poison over time', 'Un <code>Timer</code> repetitivo de 1 segundo quita 5 a <code>vida = 30</code> y la muestra. Déjalo correr 3 segundos con <code>await</code>, detenlo y muestra "Curado".', 'A repeating 1 second <code>Timer</code> takes 5 from <code>vida = 30</code> and prints it. Let it run 3 seconds with <code>await</code>, stop it and print "Curado".',
`var vida = 30

func veneno():
    vida -= 5
    print(vida)

var t = Timer.new()
t.timeout.connect(veneno)
add_child(t)
t.start()
await get_tree().create_timer(3.0).timeout
t.stop()
print("Curado")`),
  ] };
  refreshStats();
})();
