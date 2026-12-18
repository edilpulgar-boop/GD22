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
      'Escribe el script de un <code>CharacterBody2D</code> visto desde arriba: <code>extends CharacterBody2D</code>. ' +
      'Declara <code>@export var speed: float = 150.0</code> y <code>@export var run_speed: float = 250.0</code>. ' +
      'En <code>_physics_process(delta)</code> crea <code>direction</code> con <code>Vector2(Input.get_axis("ui_left", "ui_right"), Input.get_axis("ui_up", "ui_down"))</code> ' +
      'y normalízala con <code>.normalized()</code> para que la diagonal no sea más rápida. ' +
      'Usa <code>run_speed</code> mientras <code>Input.is_action_pressed("run")</code> (tecla Shift) y <code>speed</code> si no. ' +
      'Termina con <code>velocity = direction * current_speed</code> y <code>move_and_slide()</code>. Cuando acabes, pulsa <b>▶ Jugar</b>.',
      'Write the script for a top-down <code>CharacterBody2D</code>: <code>extends CharacterBody2D</code>. ' +
      'Declare <code>@export var speed: float = 150.0</code> and <code>@export var run_speed: float = 250.0</code>. ' +
      'In <code>_physics_process(delta)</code> create <code>direction</code> with <code>Vector2(Input.get_axis("ui_left", "ui_right"), Input.get_axis("ui_up", "ui_down"))</code> ' +
      'and normalize it with <code>.normalized()</code> so diagonals are not faster. ' +
      'Use <code>run_speed</code> while <code>Input.is_action_pressed("run")</code> (Shift key) and <code>speed</code> otherwise. ' +
      'Finish with <code>velocity = direction * current_speed</code> and <code>move_and_slide()</code>. When you are done, press <b>▶ Play</b>.'
    ),
    solution:
`extends CharacterBody2D

@export var speed: float = 150.0
@export var run_speed: float = 250.0

func _physics_process(delta):
	# Obtener dirección
	var direction = Vector2(
		Input.get_axis("ui_left", "ui_right"),
		Input.get_axis("ui_up", "ui_down")
	)

	# Evitar que la diagonal sea más rápida
	direction = direction.normalized()

	# Comprobar si está corriendo
	var current_speed = speed

	if Input.is_action_pressed("run"):
		current_speed = run_speed

	# Aplicar movimiento
	velocity = direction * current_speed

	move_and_slide()
`,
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
    ],
    params: ['speed', 'run_speed'],
    requires: [
      { re: /^\s*extends\s+CharacterBody2D\b/m,
        msg: L('Falta <code>extends CharacterBody2D</code> al principio del script.', 'Missing <code>extends CharacterBody2D</code> at the top of the script.') },
      { re: /func\s+_physics_process\s*\(/,
        msg: L('Falta la función <code>_physics_process(delta)</code>.', 'The <code>_physics_process(delta)</code> function is missing.') },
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
  for (const r of ex.requires || []) {
    if (!r.re.test(code)) return { ok: false, message: r.msg };
  }
  for (const sc of ex.scenarios) {
    let want, got;
    try { got = simulateScene(ex.scene, code, sc.actions, SCENE_SIM_FRAMES); }
    catch (e) {
      const ge = (typeof godotError === 'function') ? godotError(e.message) : { head: e.message, tip: '' };
      return { ok: false, message: escapeHintHtml(ge.head) + (ge.tip ? ' — ' + ge.tip : '') };
    }
    const values = {};
    for (const name of ex.params || []) { const v = got.globals[name]; values[name] = (v && typeof v === 'object' && 'v' in v) ? v.v : v; }
    try { want = simulateScene(ex.scene, solutionWithParams(ex, values), sc.actions, SCENE_SIM_FRAMES); }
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
