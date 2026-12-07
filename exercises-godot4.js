// ---- banco de ejercicios: "Godot 4: tipos y arranque" ----
// int contra float (y cómo se imprimen), inferencia de tipo con :=, variables
// tipadas, _ready(), @export, @onready y campos de clase sin "self.".
//
// Se carga ANTES de exercises-bug.js / exercises-predict.js / exercises.js, que
// lo registran como tema "godot4" en cada modo. Los resultados se eligen para
// que los decimales sean exactos (mitades, cuartos, etc.).

const godot4Generators = [
  // ---------------- fácil ----------------
  { id: 'g4-1', difficulty: 'facil', title: L('División entre enteros', 'Integer division'), build: () => {
    const a = randInt(11, 99), b = randInt(2, 9);
    return { prompt: L(`Imprime <code>${a} / ${b}</code>. Entre dos enteros la división trunca: no hay decimales.`, `Print <code>${a} / ${b}</code>. Dividing two integers truncates: there are no decimals.`),
      code: `print(${a} / ${b})` };
  } },
  { id: 'g4-2', difficulty: 'facil', title: L('División con un float', 'Division with a float'), build: () => {
    const b = pickRandom([2, 4, 5, 8]), a = randInt(3, 40);
    return { prompt: L(`Imprime <code>${a} / ${b}.0</code>. Si uno de los dos es float, el resultado también lo es.`, `Print <code>${a} / ${b}.0</code>. If one of the two is a float, the result is a float too.`),
      code: `print(${a} / ${b}.0)` };
  } },
  { id: 'g4-3', difficulty: 'facil', title: L('Convertir a float', 'Convert to float'), build: () => {
    const n = randInt(2, 90);
    return { prompt: L(`Imprime <code>float(${n})</code>. Un float siempre se imprime con decimal.`, `Print <code>float(${n})</code>. A float is always printed with a decimal.`),
      code: `print(float(${n}))` };
  } },
  { id: 'g4-4', difficulty: 'facil', title: L('Tipo deducido con :=', 'Type inferred with :='), build: () => {
    const n = randInt(2, 30);
    return { prompt: L(`Crea <code>var x := ${n}</code> (Godot deduce el tipo) e imprime <code>x * 2</code>.`, `Create <code>var x := ${n}</code> (Godot infers the type) and print <code>x * 2</code>.`),
      code: `var x := ${n}\nprint(x * 2)` };
  } },
  { id: 'g4-5', difficulty: 'facil', title: L('int o float', 'int or float'), build: () => {
    const n = randInt(2, 30);
    return { prompt: L(`Imprime <code>typeof(${n})</code> y luego <code>typeof(${n}.0)</code> (cada uno con su <code>print</code>).`, `Print <code>typeof(${n})</code> and then <code>typeof(${n}.0)</code> (each with its own <code>print</code>).`),
      code: `print(typeof(${n}))\nprint(typeof(${n}.0))` };
  } },

  // ---------------- medio ----------------
  { id: 'g4-6', difficulty: 'medio', title: L('Variable float con un entero', 'Float variable with an integer'), build: () => {
    const n = randInt(2, 90);
    return { prompt: L(`Declara <code>var x: float = ${n}</code> e imprímela. El entero se convierte a float al guardarse.`, `Declare <code>var x: float = ${n}</code> and print it. The integer is converted to a float when stored.`),
      code: `var x: float = ${n}\nprint(x)` };
  } },
  { id: 'g4-7', difficulty: 'medio', title: L('int por float', 'int times float'), build: () => {
    const a = randInt(2, 9), b = pickRandom([1.5, 2.5, 0.5, 4.5]);
    return { prompt: L(`Imprime <code>${a} * ${b}</code>. Un int por un float da un float.`, `Print <code>${a} * ${b}</code>. An int times a float gives a float.`),
      code: `print(${a} * ${b})` };
  } },
  { id: 'g4-8', difficulty: 'medio', title: L('round devuelve float', 'round returns a float'), build: () => {
    const x = pickRandom([7.6, 3.2, 9.5, 12.4, 5.5, 8.7]);
    return { prompt: L(`Crea <code>x = ${x}</code>. Imprime <code>round(x)</code> y luego <code>roundi(x)</code> (<code>round</code> devuelve un float; <code>roundi</code>, un int).`, `Create <code>x = ${x}</code>. Print <code>round(x)</code> and then <code>roundi(x)</code> (<code>round</code> returns a float; <code>roundi</code>, an int).`),
      code: `var x = ${x}\nprint(round(x))\nprint(roundi(x))` };
  } },
  { id: 'g4-9', difficulty: 'medio', title: L('La función _ready', 'The _ready function'), build: () => {
    const a = pickRandom(['inicio', 'cargando', 'hola']), b = pickRandom(['listo', 'preparado', 'a jugar']);
    return { prompt: L(`Crea <code>func _ready():</code> que imprima <code>"${b}"</code>, y fuera de la función un <code>print("${a}")</code>. Godot llama a <code>_ready()</code> sola, al final del script.`, `Create <code>func _ready():</code> that prints <code>"${b}"</code>, and outside the function a <code>print("${a}")</code>. Godot calls <code>_ready()</code> on its own, at the end of the script.`),
      code: `func _ready():\n    print("${b}")\nprint("${a}")` };
  } },
  { id: 'g4-10', difficulty: 'medio', title: L('Variable exportada', 'Exported variable'), build: () => {
    const n = randInt(50, 500);
    return { prompt: L(`Declara <code>@export var velocidad = ${n}</code> (aparecería en el Inspector de Godot) e imprímela.`, `Declare <code>@export var velocidad = ${n}</code> (it would appear in Godot's Inspector) and print it.`),
      code: `@export var velocidad = ${n}\nprint(velocidad)` };
  } },

  // ---------------- difícil ----------------
  { id: 'g4-11', difficulty: 'dificil', title: L('@onready y _ready', '@onready and _ready'), build: () => {
    const n = randInt(2, 40);
    return { prompt: L(`Crea <code>var base = ${n}</code> y <code>@onready var doble = base * 2</code>. Crea <code>func _ready():</code> que imprima <code>doble</code>.`, `Create <code>var base = ${n}</code> and <code>@onready var doble = base * 2</code>. Create <code>func _ready():</code> that prints <code>doble</code>.`),
      code: `var base = ${n}\n@onready var doble = base * 2\nfunc _ready():\n    print(doble)` };
  } },
  { id: 'g4-12', difficulty: 'dificil', title: L('Campo de clase sin self', 'Class field without self'), build: () => {
    const a = randInt(2, 9), b = randInt(2, 9);
    return { prompt: L(`Crea <code>class Contador:</code> con <code>var n = 0</code> y un método <code>sumar(k)</code> que haga <code>n += k</code> (sin escribir <code>self.</code>). Crea una instancia, llama <code>sumar(${a})</code> y <code>sumar(${b})</code> e imprime <code>c.n</code>.`, `Create <code>class Contador:</code> with <code>var n = 0</code> and a method <code>sumar(k)</code> that does <code>n += k</code> (without writing <code>self.</code>). Create an instance, call <code>sumar(${a})</code> and <code>sumar(${b})</code>, and print <code>c.n</code>.`),
      code: `class Contador:\n    var n = 0\n    func sumar(k):\n        n += k\nvar c = Contador.new()\nc.sumar(${a})\nc.sumar(${b})\nprint(c.n)` };
  } },
  { id: 'g4-13', difficulty: 'dificil', title: L('Promedio decimal', 'Decimal average'), build: () => {
    const a = randInt(2, 9), b = randInt(2, 9);
    let c = randInt(1, 9);
    while ((a + b + c) % 3 !== 0) c++;   // la suma es múltiplo de 3: el promedio sale exacto
    return { prompt: L(`Crea <code>promedio(a, b, c)</code> que retorne <code>(a + b + c) / 3.0</code>. Imprime <code>promedio(${a}, ${b}, ${c})</code>.`, `Create <code>promedio(a, b, c)</code> that returns <code>(a + b + c) / 3.0</code>. Print <code>promedio(${a}, ${b}, ${c})</code>.`),
      code: `func promedio(a, b, c):\n    return (a + b + c) / 3.0\nprint(promedio(${a}, ${b}, ${c}))` };
  } },
  { id: 'g4-14', difficulty: 'dificil', title: L('Parámetro y retorno float', 'Float parameter and return'), build: () => {
    const n = randInt(2, 40) * 2 + 1;
    return { prompt: L(`Crea <code>func mitad(n: float) -> float:</code> que retorne <code>n / 2</code>. Imprime <code>mitad(${n})</code> (el entero se convierte a float al entrar).`, `Create <code>func mitad(n: float) -> float:</code> that returns <code>n / 2</code>. Print <code>mitad(${n})</code> (the integer is converted to a float on the way in).`),
      code: `func mitad(n: float) -> float:\n    return n / 2\nprint(mitad(${n}))` };
  } },

  // ---------------- experto ----------------
  { id: 'g4-15', difficulty: 'experto', title: L('Sumar precios decimales', 'Adding decimal prices'), build: () => {
    const precios = Array.from({ length: 4 }, () => pickRandom([0.5, 1.5, 2.5, 3.0, 4.0, 1.0, 2.0]));
    return { prompt: L(`Crea <code>var total := 0.0</code> y recorre <code>[${precios.join(', ')}]</code> sumando cada precio a <code>total</code>. Imprime <code>total</code>.`, `Create <code>var total := 0.0</code> and loop over <code>[${precios.join(', ')}]</code>, adding each price to <code>total</code>. Print <code>total</code>.`),
      code: `var total := 0.0\nfor p in [${precios.join(', ')}]:\n    total += p\nprint(total)` };
  } },
  { id: 'g4-16', difficulty: 'experto', title: L('Porcentaje', 'Percentage'), build: () => {
    const total = pickRandom([2, 4, 5, 8, 10, 20, 25, 40, 50]), parte = randInt(1, total - 1);
    return { prompt: L(`Crea <code>func porcentaje(parte: int, total: int) -> float:</code> que retorne <code>parte * 100.0 / total</code>. Imprime <code>porcentaje(${parte}, ${total})</code>.`, `Create <code>func porcentaje(parte: int, total: int) -> float:</code> that returns <code>parte * 100.0 / total</code>. Print <code>porcentaje(${parte}, ${total})</code>.`),
      code: `func porcentaje(parte: int, total: int) -> float:\n    return parte * 100.0 / total\nprint(porcentaje(${parte}, ${total}))` };
  } },
  { id: 'g4-17', difficulty: 'experto', title: L('Campo float en una clase', 'Float field in a class'), build: () => {
    const v0 = randInt(2, 9) * 10, n = randInt(5, 30);
    return { prompt: L(`Crea <code>class Jugador:</code> con <code>var vida: float = ${v0}</code> y un método <code>curar(n)</code> que haga <code>vida += n</code>. Crea un jugador, llama <code>curar(${n})</code> e imprime su <code>vida</code>.`, `Create <code>class Jugador:</code> with <code>var vida: float = ${v0}</code> and a method <code>curar(n)</code> that does <code>vida += n</code>. Create a player, call <code>curar(${n})</code>, and print its <code>vida</code>.`),
      code: `class Jugador:\n    var vida: float = ${v0}\n    func curar(n):\n        vida += n\nvar j = Jugador.new()\nj.curar(${n})\nprint(j.vida)` };
  } },
  { id: 'g4-18', difficulty: 'experto', title: L('Anotaciones y arranque juntos', 'Annotations and startup together'), build: () => {
    const v = randInt(2, 9) * 50;
    return { prompt: L(`Declara <code>@export var vel := ${v}</code> y <code>@onready var doble = vel * 2</code>. Crea <code>func _ready():</code> que imprima <code>doble</code> y, al final del script, un <code>print("script")</code>. ¿En qué orden salen?`, `Declare <code>@export var vel := ${v}</code> and <code>@onready var doble = vel * 2</code>. Create <code>func _ready():</code> that prints <code>doble</code> and, at the end of the script, a <code>print("script")</code>. In what order do they come out?`),
      code: `@export var vel := ${v}\n@onready var doble = vel * 2\nfunc _ready():\n    print(doble)\nprint("script")` };
  } },

  // ---------------- maestro ----------------
  { id: 'g4-19', difficulty: 'maestro', title: L('Mover con delta', 'Moving with delta'), build: () => {
    const v = randInt(2, 9) * 10, frames = randInt(3, 8);
    return { prompt: L(`Crea <code>var x: float = 0</code> y <code>var vel := ${v}</code>. En un <code>for</code> de ${frames} frames haz <code>x += vel * 0.5</code> (delta = 0.5). Imprime <code>x</code>.`, `Create <code>var x: float = 0</code> and <code>var vel := ${v}</code>. In a <code>for</code> loop of ${frames} frames do <code>x += vel * 0.5</code> (delta = 0.5). Print <code>x</code>.`),
      code: `var x: float = 0\nvar vel := ${v}\nfor i in range(${frames}):\n    x += vel * 0.5\nprint(x)` };
  } },
  { id: 'g4-20', difficulty: 'maestro', title: L('El parámetro tapa al campo', 'The parameter shadows the field'), build: () => {
    const n = randInt(2, 9) * 10;
    return { prompt: L(`Crea <code>class Enemigo:</code> con <code>var vida = 0</code> y <code>func _init(vida):</code> que guarde el parámetro en el campo (aquí sí hace falta <code>self.vida = vida</code>). Crea <code>Enemigo.new(${n})</code> y imprime su <code>vida</code>.`, `Create <code>class Enemigo:</code> with <code>var vida = 0</code> and <code>func _init(vida):</code> that stores the parameter in the field (here you do need <code>self.vida = vida</code>). Create <code>Enemigo.new(${n})</code> and print its <code>vida</code>.`),
      code: `class Enemigo:\n    var vida = 0\n    func _init(vida):\n        self.vida = vida\nvar e = Enemigo.new(${n})\nprint(e.vida)` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_GODOT4 = {
  label: L('Godot 4: tipos y arranque', 'Godot 4: types and startup'),
  items: [
    { id: 'bug-g4-1', difficulty: 'facil', title: L('El promedio sin decimales', 'The average without decimals'), prompt: L('Se quiere el promedio de 7 y 8, que es <code>7.5</code>, pero entre dos enteros <code>/</code> trunca. Corrígelo.', 'You want the average of 7 and 8, which is <code>7.5</code>, but between two integers <code>/</code> truncates. Fix it.'), code: 'print((7 + 8) / 2)', expected: '7.5' },
    { id: 'bug-g4-2', difficulty: 'medio', title: L('float() demasiado tarde', 'float() too late'), prompt: L('Se quiere imprimir <code>3.5</code>, pero la división entre enteros ocurre antes de convertir a float. Corrígelo.', 'You want to print <code>3.5</code>, but the integer division happens before converting to float. Fix it.'), code: 'print(float(7 / 2))', expected: '3.5' },
    { id: 'bug-g4-3', difficulty: 'medio', title: L('Nunca se llama a _ready', '_ready is never called'), prompt: L('Debería imprimir <code>listo</code> sola, al arrancar, pero la función no tiene el nombre que Godot espera. Corrígelo.', 'It should print <code>listo</code> on its own, at startup, but the function does not have the name Godot expects. Fix it.'), code: 'func ready():\n    print("listo")', expected: 'listo' },
    { id: 'bug-g4-4', difficulty: 'dificil', title: L('% con decimales', '% with decimals'), prompt: L('Se quiere el resto de dividir 7.5 entre 2 (<code>1.5</code>), pero <code>%</code> solo funciona con enteros. Corrígelo.', 'You want the remainder of dividing 7.5 by 2 (<code>1.5</code>), but <code>%</code> only works with integers. Fix it.'), code: 'print(7.5 % 2)', expected: '1.5' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_GODOT4 = {
  label: L('Godot 4: tipos y arranque', 'Godot 4: types and startup'),
  items: [
    { id: 'predict-g4-1', difficulty: 'facil', title: L('División entera', 'Integer division'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(7 / 2)', options: ['3.5', '3', '4', '3.0'], answerIndex: 1 },
    { id: 'predict-g4-2', difficulty: 'facil', title: L('División con float', 'Division with a float'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(7 / 2.0)', options: ['3', '3.0', '3.5', '4'], answerIndex: 2 },
    { id: 'predict-g4-3', difficulty: 'medio', title: L('El tipo de un cociente', 'The type of a quotient'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(typeof(10 / 4))\nprint(typeof(10 / 4.0))', options: ['int\nint', 'int\nfloat', 'float\nfloat', 'float\nint'], answerIndex: 1 },
    { id: 'predict-g4-4', difficulty: 'medio', title: L('Un entero guardado en un float', 'An integer stored in a float'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var x: float = 3\nprint(x)', options: ['3', '3.0', 'Error', 'null'], answerIndex: 1 },
    { id: 'predict-g4-5', difficulty: 'dificil', title: L('Orden de _ready', 'Order of _ready'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func _ready():\n    print("B")\nprint("A")', options: ['A\nB', 'B\nA', 'A', 'B'], answerIndex: 0 },
    { id: 'predict-g4-6', difficulty: 'dificil', title: L('@onready llega tarde', '@onready arrives late'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: '@onready var x = 5\nfunc _ready():\n    print(x)\nprint(x)', options: ['5\n5', 'null\n5', '5\nnull', 'null\nnull'], answerIndex: 1 },
    { id: 'predict-g4-7', difficulty: 'dificil', title: L('Campo sin self', 'Field without self'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'class Contador:\n    var n = 0\n    func inc():\n        n += 1\nvar c = Contador.new()\nc.inc()\nc.inc()\nprint(c.n)', options: ['0', '1', '2', 'Error'], answerIndex: 2 },
    { id: 'predict-g4-8', difficulty: 'experto', title: L('% y fmod', '% and fmod'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(10 % 4)\nprint(fmod(10.5, 4))', options: ['2\n2.5', '2.0\n2.5', '2\n2', '2.5\n2'], answerIndex: 0 },
  ]
};
