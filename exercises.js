// ---- exercises ----
// ---- helpers para ejercicios procedurales ----
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randFloat1(min, max) { return Math.round((Math.random() * (max - min) + min) * 10) / 10; }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function computeExpected(code) {
  const lines = [];
  const interp = new Interpreter((msg, isErr) => { if (!isErr) lines.push(msg); });
  interp.run(code);
  return lines.join('\n').trim();
}

const variablesGenerators = [
  // ---- migrated originals (facil: 6) ----
  { id: 'variables-1', difficulty: 'facil', title: L('Declarar e imprimir', 'Declare and print'), build: () => ({
    prompt: L('Crea una variable llamada <code>mensaje</code> con el valor <code>"Hola GDScript"</code> e imprímela con <code>print()</code>.', 'Create a variable called <code>mensaje</code> with the value <code>"Hola GDScript"</code> and print it with <code>print()</code>.'),
    code: 'var mensaje = "Hola GDScript"\nprint(mensaje)' }) },
  { id: 'variables-2', difficulty: 'facil', title: L('Suma de dos variables', 'Sum of two variables'), build: () => ({
    prompt: L('Crea dos variables <code>a = 8</code> y <code>b = 15</code>. Imprime su suma con <code>print(a + b)</code>.', 'Create two variables <code>a = 8</code> and <code>b = 15</code>. Print their sum with <code>print(a + b)</code>.'),
    code: 'var a = 8\nvar b = 15\nprint(a + b)' }) },
  { id: 'variables-3', difficulty: 'facil', title: L('Intercambiar valores', 'Swapping values'), build: () => ({
    prompt: L('Crea <code>x = 3</code> e <code>y = 9</code>. Imprime primero el valor de <code>y</code> y luego el de <code>x</code>, cada uno con su propio <code>print()</code>.', 'Create <code>x = 3</code> and <code>y = 9</code>. First print the value of <code>y</code>, then the value of <code>x</code>, each with its own <code>print()</code>.'),
    code: 'var x = 3\nvar y = 9\nprint(y)\nprint(x)' }) },
  { id: 'variables-6', difficulty: 'facil', title: L('Multiplicación simple', 'Simple multiplication'), build: () => ({
    prompt: L('Crea <code>a = 6</code> y <code>b = 7</code>. Imprime su producto con <code>print(a * b)</code>.', 'Create <code>a = 6</code> and <code>b = 7</code>. Print their product with <code>print(a * b)</code>.'),
    code: 'var a = 6\nvar b = 7\nprint(a * b)' }) },
  { id: 'variables-7', difficulty: 'facil', title: L('Asignación compuesta', 'Compound assignment'), build: () => ({
    prompt: L('Crea <code>contador = 10</code>. Súmale 5 con <code>contador += 5</code> e imprímelo.', 'Create <code>contador = 10</code>. Add 5 to it with <code>contador += 5</code> and print it.'),
    code: 'var contador = 10\ncontador += 5\nprint(contador)' }) },
  { id: 'variables-9', difficulty: 'facil', title: L('Valor absoluto', 'Absolute value'), build: () => ({
    prompt: L('Crea <code>n = -15</code>. Imprime <code>abs(n)</code>.', 'Create <code>n = -15</code>. Print <code>abs(n)</code>.'),
    code: 'var n = -15\nprint(abs(n))' }) },
  // ---- migrated originals (medio: 4) ----
  { id: 'variables-4', difficulty: 'medio', title: L('Concatenar texto', 'Concatenating text'), build: () => ({
    prompt: L('Crea <code>nombre = "Luna"</code> y <code>edad = 12</code>. Imprime exactamente <code>Luna tiene 12 años</code> usando un solo <code>print(nombre, " tiene ", edad, " años")</code>.', 'Create <code>nombre = "Luna"</code> and <code>edad = 12</code>. Print exactly <code>Luna tiene 12 años</code> using a single <code>print(nombre, " tiene ", edad, " años")</code>.'),
    code: 'var nombre = "Luna"\nvar edad = 12\nprint(nombre, " tiene ", edad, " años")' }) },
  { id: 'variables-5', difficulty: 'medio', title: L('Tipo de dato', 'Data type'), build: () => ({
    prompt: L('Crea <code>var valor = 3.5</code>. Imprime su tipo con <code>print(typeof(valor))</code>.', 'Create <code>var valor = 3.5</code>. Print its type with <code>print(typeof(valor))</code>.'),
    code: 'var valor = 3.5\nprint(typeof(valor))' }) },
  { id: 'variables-8', difficulty: 'medio', title: L('Conversión de tipo', 'Type conversion'), build: () => ({
    prompt: L('Crea <code>texto = "42"</code>. Imprime <code>int(texto) + 8</code>.', 'Create <code>texto = "42"</code>. Print <code>int(texto) + 8</code>.'),
    code: 'var texto = "42"\nprint(int(texto) + 8)' }) },
  { id: 'variables-10', difficulty: 'medio', title: L('Booleanos combinados', 'Combined booleans'), build: () => ({
    prompt: L('Crea <code>activo = true</code> y <code>nivel = 5</code>. Imprime <code>activo and nivel > 3</code>.', 'Create <code>activo = true</code> and <code>nivel = 5</code>. Print <code>activo and nivel > 3</code>.'),
    code: 'var activo = true\nvar nivel = 5\nprint(activo and nivel > 3)' }) },

  // ---- new facil (4) ----
  { id: 'variables-11', difficulty: 'facil', title: L('Resta de variables', 'Subtracting variables'), build: () => {
    const a = randInt(20, 60), b = randInt(1, 19);
    return { prompt: L(`Crea <code>a = ${a}</code> y <code>b = ${b}</code>. Imprime su resta con <code>print(a - b)</code>.`, `Create <code>a = ${a}</code> and <code>b = ${b}</code>. Print their difference with <code>print(a - b)</code>.`),
      code: `var a = ${a}\nvar b = ${b}\nprint(a - b)` };
  } },
  { id: 'variables-12', difficulty: 'facil', title: L('Tamaño de un texto', 'Length of a string'), build: () => {
    const palabra = pickRandom(['dragón', 'espada', 'castillo', 'aventura', 'mapa']);
    return { prompt: L(`Crea <code>palabra = "${palabra}"</code>. Imprime su longitud con <code>print(palabra.length())</code>.`, `Create <code>palabra = "${palabra}"</code>. Print its length with <code>print(palabra.length())</code>.`),
      code: `var palabra = "${palabra}"\nprint(palabra.length())` };
  } },
  { id: 'variables-13', difficulty: 'facil', title: L('Booleano directo', 'Direct boolean'), build: () => {
    const val = pickRandom([true, false]);
    return { prompt: L(`Crea <code>encendido = ${val}</code>. Imprímela directamente con <code>print(encendido)</code>.`, `Create <code>encendido = ${val}</code>. Print it directly with <code>print(encendido)</code>.`),
      code: `var encendido = ${val}\nprint(encendido)` };
  } },
  { id: 'variables-14', difficulty: 'facil', title: L('Menor entre dos', 'Smaller of two'), build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: L(`Crea <code>a = ${a}</code> y <code>b = ${b}</code>. Imprime el menor con <code>print(min(a, b))</code>.`, `Create <code>a = ${a}</code> and <code>b = ${b}</code>. Print the smaller one with <code>print(min(a, b))</code>.`),
      code: `var a = ${a}\nvar b = ${b}\nprint(min(a, b))` };
  } },

  // ---- new medio (6) ----
  { id: 'variables-15', difficulty: 'medio', title: L('División entera', 'Integer division'), build: () => {
    const a = randInt(20, 99), b = randInt(2, 9);
    return { prompt: L(`Crea <code>a = ${a}</code> y <code>b = ${b}</code> (ambos enteros). Imprime <code>a / b</code> y observa que el resultado se trunca (división entera).`, `Create <code>a = ${a}</code> and <code>b = ${b}</code> (both integers). Print <code>a / b</code> and notice that the result is truncated (integer division).`),
      code: `var a = ${a}\nvar b = ${b}\nprint(a / b)` };
  } },
  { id: 'variables-16', difficulty: 'medio', title: L('Redondear un valor', 'Rounding a value'), build: () => {
    const n = randFloat1(1, 20);
    return { prompt: L(`Crea <code>n = ${n}</code>. Imprime <code>round(n)</code>.`, `Create <code>n = ${n}</code>. Print <code>round(n)</code>.`),
      code: `var n = ${n}\nprint(round(n))` };
  } },
  { id: 'variables-17', difficulty: 'medio', title: L('Asignaciones compuestas encadenadas', 'Chained compound assignments'), build: () => {
    const inicio = randInt(2, 10), suma = randInt(2, 8), mult = randInt(2, 4);
    return { prompt: L(`Crea <code>valor = ${inicio}</code>. Súmale ${suma} con <code>+=</code> y luego multiplícalo por ${mult} con <code>*=</code>. Imprime el resultado final.`, `Create <code>valor = ${inicio}</code>. Add ${suma} to it with <code>+=</code>, then multiply it by ${mult} with <code>*=</code>. Print the final result.`),
      code: `var valor = ${inicio}\nvalor += ${suma}\nvalor *= ${mult}\nprint(valor)` };
  } },
  { id: 'variables-18', difficulty: 'medio', title: L('Expresión ternaria', 'Ternary expression'), build: () => {
    const n = randInt(-10, 10);
    return { prompt: L(`Crea <code>n = ${n}</code>. Con una sola línea, imprime <code>"positivo"</code> si <code>n >= 0</code> o <code>"negativo"</code> en caso contrario, usando la expresión ternaria: <code>print("positivo" if n >= 0 else "negativo")</code>.`, `Create <code>n = ${n}</code>. In a single line, print <code>"positivo"</code> if <code>n >= 0</code> or <code>"negativo"</code> otherwise, using the ternary expression: <code>print("positivo" if n >= 0 else "negativo")</code>.`),
      code: `var n = ${n}\nprint("positivo" if n >= 0 else "negativo")` };
  } },
  { id: 'variables-19', difficulty: 'medio', title: L('Convertir texto a decimal', 'Converting a string to a float'), build: () => {
    const texto = randFloat1(1, 50).toString();
    const suma = randInt(1, 10);
    return { prompt: L(`Crea <code>texto = "${texto}"</code>. Imprime <code>float(texto) + ${suma}</code>.`, `Create <code>texto = "${texto}"</code>. Print <code>float(texto) + ${suma}</code>.`),
      code: `var texto = "${texto}"\nprint(float(texto) + ${suma})` };
  } },
  { id: 'variables-20', difficulty: 'medio', title: L('Comparar mayor o igual', 'Greater than or equal comparison'), build: () => {
    const puntaje = randInt(0, 100), meta = randInt(0, 100);
    return { prompt: L(`Crea <code>puntaje = ${puntaje}</code> y <code>meta = ${meta}</code>. Imprime <code>puntaje >= meta</code>.`, `Create <code>puntaje = ${puntaje}</code> and <code>meta = ${meta}</code>. Print <code>puntaje >= meta</code>.`),
      code: `var puntaje = ${puntaje}\nvar meta = ${meta}\nprint(puntaje >= meta)` };
  } },

  // ---- new dificil (10) ----
  { id: 'variables-21', difficulty: 'dificil', title: L('Ternario anidado', 'Nested ternary'), build: () => {
    const n = randInt(0, 100);
    return { prompt: L(`Crea <code>n = ${n}</code>. En una sola línea, usando ternarios anidados, imprime <code>"alto"</code> si <code>n > 70</code>, <code>"medio"</code> si <code>n > 30</code>, o <code>"bajo"</code> en otro caso: <code>print("alto" if n > 70 else ("medio" if n > 30 else "bajo"))</code>.`, `Create <code>n = ${n}</code>. In a single line, using nested ternaries, print <code>"alto"</code> if <code>n > 70</code>, <code>"medio"</code> if <code>n > 30</code>, or <code>"bajo"</code> otherwise: <code>print("alto" if n > 70 else ("medio" if n > 30 else "bajo"))</code>.`),
      code: `var n = ${n}\nprint("alto" if n > 70 else ("medio" if n > 30 else "bajo"))` };
  } },
  { id: 'variables-22', difficulty: 'dificil', title: L('Formatear con %', 'Formatting with %'), build: () => {
    const nombre = pickRandom(['Ana', 'Kai', 'Sol']);
    const puntos = randInt(1, 999);
    return { prompt: L(`Crea <code>nombre = "${nombre}"</code> y <code>puntos = ${puntos}</code>. Imprime <code>"%s tiene %d puntos" % [nombre, puntos]</code>.`, `Create <code>nombre = "${nombre}"</code> and <code>puntos = ${puntos}</code>. Print <code>"%s tiene %d puntos" % [nombre, puntos]</code>.`),
      code: `var nombre = "${nombre}"\nvar puntos = ${puntos}\nprint("%s tiene %d puntos" % [nombre, puntos])` };
  } },
  { id: 'variables-23', difficulty: 'dificil', title: L('Repartir un array en variables', 'Unpacking an array into variables'), build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: L(`Crea <code>var x, y = [${a}, ${b}]</code> para repartir el array en dos variables de una sola vez. Imprime <code>x + y</code>.`, `Create <code>var x, y = [${a}, ${b}]</code> to unpack the array into two variables at once. Print <code>x + y</code>.`),
      code: `var x, y = [${a}, ${b}]\nprint(x + y)` };
  } },
  { id: 'variables-24', difficulty: 'dificil', title: L('Lógica combinada con not', 'Combined logic with not'), build: () => {
    const a = pickRandom([true, false]), b = pickRandom([true, false]);
    return { prompt: L(`Crea <code>a = ${a}</code> y <code>b = ${b}</code>. Imprime <code>not a and b or not b</code>.`, `Create <code>a = ${a}</code> and <code>b = ${b}</code>. Print <code>not a and b or not b</code>.`),
      code: `var a = ${a}\nvar b = ${b}\nprint(not a and b or not b)` };
  } },
  { id: 'variables-25', difficulty: 'dificil', title: L('Truncar un decimal a entero', 'Truncating a float to an integer'), build: () => {
    const n = randFloat1(1, 99);
    return { prompt: L(`Crea <code>n = ${n}</code>. Imprime <code>int(n)</code> y observa cómo se trunca (no redondea) el decimal.`, `Create <code>n = ${n}</code>. Print <code>int(n)</code> and notice how the decimal is truncated (not rounded).`),
      code: `var n = ${n}\nprint(int(n))` };
  } },
  { id: 'variables-26', difficulty: 'dificil', title: L('Encadenar métodos de texto', 'Chaining string methods'), build: () => {
    const frase = pickRandom(['hola mundo', 'gdscript es genial', 'godot engine']);
    return { prompt: L(`Crea <code>frase = "${frase}"</code>. Imprime <code>frase.to_upper().substr(0, 5)</code> (mayúsculas y luego los primeros 5 caracteres).`, `Create <code>frase = "${frase}"</code>. Print <code>frase.to_upper().substr(0, 5)</code> (uppercase, then the first 5 characters).`),
      code: `var frase = "${frase}"\nprint(frase.to_upper().substr(0, 5))` };
  } },
  { id: 'variables-27', difficulty: 'dificil', title: L('Comparar tipos distintos', 'Comparing different types'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea <code>n = ${n}</code> y <code>texto = "${n}"</code>. Imprime <code>typeof(n) == typeof(texto)</code>.`, `Create <code>n = ${n}</code> and <code>texto = "${n}"</code>. Print <code>typeof(n) == typeof(texto)</code>.`),
      code: `var n = ${n}\nvar texto = "${n}"\nprint(typeof(n) == typeof(texto))` };
  } },
  { id: 'variables-28', difficulty: 'dificil', title: L('Separar y volver a unir texto', 'Splitting and rejoining a string'), build: () => {
    const frase = pickRandom(['uno dos tres', 'sol luna estrella', 'rojo verde azul']);
    return { prompt: L(`Crea <code>frase = "${frase}"</code>. Usa <code>frase.split(" ")</code> para separarla en palabras, guarda el resultado en <code>partes</code>, y luego imprime <code>partes.join("-")</code>.`, `Create <code>frase = "${frase}"</code>. Use <code>frase.split(" ")</code> to split it into words, store the result in <code>partes</code>, and then print <code>partes.join("-")</code>.`),
      code: `var frase = "${frase}"\nvar partes = frase.split(" ")\nprint(partes.join("-"))` };
  } },
  { id: 'variables-29', difficulty: 'dificil', title: L('Máximo de un conjunto', 'Maximum of a set'), build: () => {
    const a = randInt(1, 30), b = randInt(1, 30), c = randInt(1, 30);
    return { prompt: L(`Crea <code>a = ${a}</code>, <code>b = ${b}</code> y <code>c = ${c}</code>. Imprime <code>max(a, b, c)</code>.`, `Create <code>a = ${a}</code>, <code>b = ${b}</code> and <code>c = ${c}</code>. Print <code>max(a, b, c)</code>.`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint(max(a, b, c))` };
  } },
  { id: 'variables-30', difficulty: 'dificil', title: L('Precedencia de operadores', 'Operator precedence'), build: () => {
    const a = randInt(2, 9), b = randInt(2, 9), c = randInt(2, 9);
    return { prompt: L(`Crea <code>a = ${a}</code>, <code>b = ${b}</code> y <code>c = ${c}</code>. Imprime <code>a + b * c - a % b</code> (respetando la precedencia de operadores).`, `Create <code>a = ${a}</code>, <code>b = ${b}</code> and <code>c = ${c}</code>. Print <code>a + b * c - a % b</code> (respecting operator precedence).`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint(a + b * c - a % b)` };
  } },

  // ---- new experto (10) ----
  { id: 'variables-31', difficulty: 'experto', title: L('Diccionario anidado en una variable', 'Nested dictionary in a variable'), build: () => {
    const nombre = pickRandom(['Rex', 'Nova', 'Zeta']);
    const nivel = randInt(1, 20);
    return { prompt: L(`Crea <code>heroe = {"nombre": "${nombre}", "stats": {"nivel": ${nivel}}}</code>. Imprime <code>heroe["stats"]["nivel"]</code>.`, `Create <code>heroe = {"nombre": "${nombre}", "stats": {"nivel": ${nivel}}}</code>. Print <code>heroe["stats"]["nivel"]</code>.`),
      code: `var heroe = {"nombre": "${nombre}", "stats": {"nivel": ${nivel}}}\nprint(heroe["stats"]["nivel"])` };
  } },
  { id: 'variables-32', difficulty: 'experto', title: L('Array dentro de un array', 'Array inside an array'), build: () => {
    const a = randInt(1, 9), b = randInt(1, 9);
    return { prompt: L(`Crea <code>tablero = [[1, 2], [${a}, ${b}]]</code>. Imprime <code>tablero[1][1]</code>.`, `Create <code>tablero = [[1, 2], [${a}, ${b}]]</code>. Print <code>tablero[1][1]</code>.`),
      code: `var tablero = [[1, 2], [${a}, ${b}]]\nprint(tablero[1][1])` };
  } },
  { id: 'variables-33', difficulty: 'experto', title: L('Guardar una función en una variable', 'Storing a function in a variable'), build: () => {
    const a = randInt(1, 9), b = randInt(1, 9), c = randInt(1, 9);
    return { prompt: L(`Crea una función <code>doblar(n):</code> que retorne <code>n * 2</code>. Crea <code>operacion = doblar</code> (sin paréntesis, para guardar la función en la variable) y un array <code>numeros = [${a}, ${b}, ${c}]</code>. Imprime <code>numeros.map(operacion)</code>.`, `Create a function <code>doblar(n):</code> that returns <code>n * 2</code>. Create <code>operacion = doblar</code> (without parentheses, to store the function in the variable) and an array <code>numeros = [${a}, ${b}, ${c}]</code>. Print <code>numeros.map(operacion)</code>.`),
      code: `func doblar(n):\n    return n * 2\nvar operacion = doblar\nvar numeros = [${a}, ${b}, ${c}]\nprint(numeros.map(operacion))` };
  } },
  { id: 'variables-34', difficulty: 'experto', title: L('Conversión mixta con texto', 'Mixed conversion with strings'), build: () => {
    const flag = pickRandom([true, false]);
    const val = randFloat1(1, 9);
    return { prompt: L(`Crea <code>activo = ${flag}</code> y <code>medida = ${val}</code>. Imprime <code>str(activo) + " / " + str(medida)</code>.`, `Create <code>activo = ${flag}</code> and <code>medida = ${val}</code>. Print <code>str(activo) + " / " + str(medida)</code>.`),
      code: `var activo = ${flag}\nvar medida = ${val}\nprint(str(activo) + " / " + str(medida))` };
  } },
  { id: 'variables-35', difficulty: 'experto', title: L('Orden de evaluación con reasignación', 'Evaluation order with reassignment'), build: () => {
    const inicio = randInt(1, 10);
    return { prompt: L(`Crea <code>x = ${inicio}</code>. Imprime <code>x</code>, luego haz <code>x = x + x</code> e imprímela de nuevo, y finalmente haz <code>x = x * x</code> e imprímela una tercera vez (tres <code>print()</code> distintos).`, `Create <code>x = ${inicio}</code>. Print <code>x</code>, then do <code>x = x + x</code> and print it again, and finally do <code>x = x * x</code> and print it a third time (three separate <code>print()</code> calls).`),
      code: `var x = ${inicio}\nprint(x)\nx = x + x\nprint(x)\nx = x * x\nprint(x)` };
  } },
  { id: 'variables-36', difficulty: 'experto', title: L('Texto con salto de línea', 'String with a line break'), build: () => {
    const a = pickRandom(['Fuego', 'Hielo', 'Rayo']);
    const b = pickRandom(['Ataque', 'Defensa', 'Velocidad']);
    return { prompt: L(`Crea <code>linea = "${a}\\n${b}"</code> (usando <code>\\n</code> como salto de línea dentro del texto). Imprímela con un solo <code>print(linea)</code>.`, `Create <code>linea = "${a}\\n${b}"</code> (using <code>\\n</code> as a line break inside the string). Print it with a single <code>print(linea)</code>.`),
      code: `var linea = "${a}\\n${b}"\nprint(linea)` };
  } },
  { id: 'variables-37', difficulty: 'experto', title: L('Valor absoluto de una resta', 'Absolute value of a difference'), build: () => {
    const a = randInt(1, 100), b = randInt(1, 100);
    return { prompt: L(`Crea <code>a = ${a}</code> y <code>b = ${b}</code>. Imprime <code>abs(a - b)</code> (la distancia entre ambos, sin importar cuál es mayor).`, `Create <code>a = ${a}</code> and <code>b = ${b}</code>. Print <code>abs(a - b)</code> (the distance between them, no matter which is larger).`),
      code: `var a = ${a}\nvar b = ${b}\nprint(abs(a - b))` };
  } },
  { id: 'variables-38', difficulty: 'experto', title: L('Comparación encadenada con and/or', 'Chained comparison with and/or'), build: () => {
    const edad = randInt(0, 100);
    const tieneEntrada = pickRandom([true, false]);
    return { prompt: L(`Crea <code>edad = ${edad}</code> y <code>tiene_entrada = ${tieneEntrada}</code>. Imprime <code>(edad >= 18 or tiene_entrada) and edad < 90</code>.`, `Create <code>edad = ${edad}</code> and <code>tiene_entrada = ${tieneEntrada}</code>. Print <code>(edad >= 18 or tiene_entrada) and edad < 90</code>.`),
      code: `var edad = ${edad}\nvar tiene_entrada = ${tieneEntrada}\nprint((edad >= 18 or tiene_entrada) and edad < 90)` };
  } },
  { id: 'variables-39', difficulty: 'experto', title: L('Reemplazar texto', 'Replacing text'), build: () => {
    const opciones = [
      { original: 'gato negro', buscar: 'negro', reemplazo: 'blanco' },
      { original: 'perro café', buscar: 'café', reemplazo: 'gris' },
      { original: 'ave azul', buscar: 'azul', reemplazo: 'roja' },
    ];
    const { original, buscar, reemplazo } = pickRandom(opciones);
    return { prompt: L(`Crea <code>texto = "${original}"</code>. Imprime <code>texto.replace("${buscar}", "${reemplazo}")</code>.`, `Create <code>texto = "${original}"</code>. Print <code>texto.replace("${buscar}", "${reemplazo}")</code>.`),
      code: `var texto = "${original}"\nprint(texto.replace("${buscar}", "${reemplazo}"))` };
  } },
  { id: 'variables-40', difficulty: 'experto', title: L('Piso y techo combinados', 'Combined floor and ceiling'), build: () => {
    const n = randFloat1(1, 50);
    return { prompt: L(`Crea <code>n = ${n}</code>. Imprime <code>ceil(n) - floor(n)</code>.`, `Create <code>n = ${n}</code>. Print <code>ceil(n) - floor(n)</code>.`),
      code: `var n = ${n}\nprint(ceil(n) - floor(n))` };
  } },

  // ---- new maestro (10) ----
  { id: 'variables-41', difficulty: 'maestro', title: L('Cadena de conversiones', 'Chain of conversions'), build: () => {
    const n = randInt(1, 50);
    return { prompt: L(`Crea <code>n = ${n}</code>. Imprime <code>int(str(float(n)))</code> (convierte a decimal, luego a texto, y de vuelta a entero).`, `Create <code>n = ${n}</code>. Print <code>int(str(float(n)))</code> (converts to float, then to string, and back to integer).`),
      code: `var n = ${n}\nprint(int(str(float(n))))` };
  } },
  { id: 'variables-42', difficulty: 'maestro', title: L('Diccionario con array y acceso a método', 'Dictionary with an array and method access'), build: () => {
    const items = pickRandom([['espada', 'escudo'], ['poción', 'mapa'], ['arco', 'flecha']]);
    return { prompt: L(`Crea <code>mochila = {"objetos": ["${items[0]}", "${items[1]}"], "peso": 5}</code>. Imprime <code>mochila["objetos"].size() + mochila["peso"]</code>.`, `Create <code>mochila = {"objetos": ["${items[0]}", "${items[1]}"], "peso": 5}</code>. Print <code>mochila["objetos"].size() + mochila["peso"]</code>.`),
      code: `var mochila = {"objetos": ["${items[0]}", "${items[1]}"], "peso": 5}\nprint(mochila["objetos"].size() + mochila["peso"])` };
  } },
  { id: 'variables-43', difficulty: 'maestro', title: L('Ternario dentro de un formateo', 'Ternary inside a format string'), build: () => {
    const vida = randInt(0, 100);
    return { prompt: L(`Crea <code>vida = ${vida}</code>. Imprime <code>"Estado: %s" % ["vivo" if vida > 0 else "muerto"]</code>.`, `Create <code>vida = ${vida}</code>. Print <code>"Estado: %s" % ["vivo" if vida > 0 else "muerto"]</code>.`),
      code: `var vida = ${vida}\nprint("Estado: %s" % ["vivo" if vida > 0 else "muerto"])` };
  } },
  { id: 'variables-44', difficulty: 'maestro', title: L('Reasignar usando su propio valor formateado', 'Reassigning using its own value'), build: () => {
    const base = randInt(1, 20);
    return { prompt: L(`Crea <code>puntaje = ${base}</code>. Reasígnala así: <code>puntaje = puntaje * 2 - 1</code>. Imprime <code>"Puntaje final: " + str(puntaje)</code>.`, `Create <code>puntaje = ${base}</code>. Reassign it like this: <code>puntaje = puntaje * 2 - 1</code>. Print <code>"Puntaje final: " + str(puntaje)</code>.`),
      code: `var puntaje = ${base}\npuntaje = puntaje * 2 - 1\nprint("Puntaje final: " + str(puntaje))` };
  } },
  { id: 'variables-45', difficulty: 'maestro', title: L('Múltiples condiciones booleanas combinadas', 'Multiple combined boolean conditions'), build: () => {
    const a = randInt(0, 20), b = randInt(0, 20), c = randInt(0, 20);
    return { prompt: L(`Crea <code>a = ${a}</code>, <code>b = ${b}</code> y <code>c = ${c}</code>. Imprime <code>(a > b and b > c) or (a == c and not (a > b))</code>.`, `Create <code>a = ${a}</code>, <code>b = ${b}</code> and <code>c = ${c}</code>. Print <code>(a > b and b > c) or (a == c and not (a > b))</code>.`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint((a > b and b > c) or (a == c and not (a > b)))` };
  } },
  { id: 'variables-46', difficulty: 'maestro', title: L('Repartir y recombinar valores', 'Unpacking and recombining values'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20), c = randInt(1, 20);
    return { prompt: L(`Crea <code>var x, y, z = [${a}, ${b}, ${c}]</code>. Imprime <code>(x + y + z) / 3</code> (el promedio, como división entera).`, `Create <code>var x, y, z = [${a}, ${b}, ${c}]</code>. Print <code>(x + y + z) / 3</code> (the average, as integer division).`),
      code: `var x, y, z = [${a}, ${b}, ${c}]\nprint((x + y + z) / 3)` };
  } },
  { id: 'variables-47', difficulty: 'maestro', title: L('Texto anidado con formateo múltiple', 'Nested string with multiple formatting'), build: () => {
    const nombre = pickRandom(['Iris', 'Draco', 'Nyx']);
    const nivel = randInt(1, 99);
    const clase = pickRandom(['Mago', 'Guerrero', 'Arquero']);
    return { prompt: L(`Crea <code>nombre = "${nombre}"</code>, <code>nivel = ${nivel}</code> y <code>clase = "${clase}"</code>. Imprime <code>"%s (Nv. %d) - %s" % [nombre, nivel, clase]</code>.`, `Create <code>nombre = "${nombre}"</code>, <code>nivel = ${nivel}</code> and <code>clase = "${clase}"</code>. Print <code>"%s (Nv. %d) - %s" % [nombre, nivel, clase]</code>.`),
      code: `var nombre = "${nombre}"\nvar nivel = ${nivel}\nvar clase = "${clase}"\nprint("%s (Nv. %d) - %s" % [nombre, nivel, clase])` };
  } },
  { id: 'variables-48', difficulty: 'maestro', title: L('Filtrar con una función guardada en variable', 'Filtering with a function stored in a variable'), build: () => {
    const vals = [randInt(-10, -1), randInt(1, 10), randInt(-10, -1), randInt(1, 10)];
    return { prompt: L(`Crea <code>es_positivo(n):</code> que retorne <code>n > 0</code>. Crea <code>verificador = es_positivo</code> y <code>numeros = [${vals.join(', ')}]</code>. Imprime <code>numeros.filter(verificador)</code>.`, `Create <code>es_positivo(n):</code> that returns <code>n > 0</code>. Create <code>verificador = es_positivo</code> and <code>numeros = [${vals.join(', ')}]</code>. Print <code>numeros.filter(verificador)</code>.`),
      code: `func es_positivo(n):\n    return n > 0\nvar verificador = es_positivo\nvar numeros = [${vals.join(', ')}]\nprint(numeros.filter(verificador))` };
  } },
  { id: 'variables-49', difficulty: 'maestro', title: L('Encadenar substr, to_upper y longitud', 'Chaining substr, to_upper and length'), build: () => {
    const frase = pickRandom(['el dragón vuela alto', 'la princesa lee libros', 'el mago lanza hechizos']);
    return { prompt: L(`Crea <code>frase = "${frase}"</code>. Imprime <code>frase.substr(3, 6).to_upper().length()</code>.`, `Create <code>frase = "${frase}"</code>. Print <code>frase.substr(3, 6).to_upper().length()</code>.`),
      code: `var frase = "${frase}"\nprint(frase.substr(3, 6).to_upper().length())` };
  } },
  { id: 'variables-50', difficulty: 'maestro', title: L('Tres variables, dos condiciones ternarias', 'Three variables, two ternary conditions'), build: () => {
    const hp = randInt(0, 100), mp = randInt(0, 100);
    return { prompt: L(`Crea <code>hp = ${hp}</code> y <code>mp = ${mp}</code>. Imprime en una sola línea: <code>print("HP:", "bajo" if hp < 30 else "ok", " MP:", "bajo" if mp < 30 else "ok")</code>.`, `Create <code>hp = ${hp}</code> and <code>mp = ${mp}</code>. Print on a single line: <code>print("HP:", "bajo" if hp < 30 else "ok", " MP:", "bajo" if mp < 30 else "ok")</code>.`),
      code: `var hp = ${hp}\nvar mp = ${mp}\nprint("HP:", "bajo" if hp < 30 else "ok", " MP:", "bajo" if mp < 30 else "ok")` };
  } },
];

const condicionalesGenerators = [
  // ---- migrated originals ----
  { id: 'condicionales-mayor-menor', difficulty: 'facil', title: L('Comparar con un número', 'Comparing with a number'), build: () => {
    const num = randInt(1, 50); const umbral = randInt(1, 50);
    return { prompt: L(`Crea <code>num = ${num}</code>. Si <code>num</code> es mayor que ${umbral}, imprime <code>"Mayor"</code>. Si no, imprime <code>"Menor o igual"</code>.`, `Create <code>num = ${num}</code>. If <code>num</code> is greater than ${umbral}, print <code>"Mayor"</code>. Otherwise, print <code>"Menor o igual"</code>.`),
      code: `var num = ${num}\nif num > ${umbral}:\n    print("Mayor")\nelse:\n    print("Menor o igual")` };
  } },
  { id: 'condicionales-signo', difficulty: 'medio', title: L('Positivo, negativo o cero', 'Positive, negative or zero'), build: () => {
    const num = pickRandom([0, randInt(-30, -1), randInt(1, 30)]);
    return { prompt: L(`Crea <code>num = ${num}</code>. Usa <code>if/elif/else</code> para imprimir <code>"Positivo"</code> si es mayor que 0, <code>"Negativo"</code> si es menor que 0, o <code>"Cero"</code> si es igual.`, `Create <code>num = ${num}</code>. Use <code>if/elif/else</code> to print <code>"Positivo"</code> if it is greater than 0, <code>"Negativo"</code> if it is less than 0, or <code>"Cero"</code> if it is equal.`),
      code: `var num = ${num}\nif num > 0:\n    print("Positivo")\nelif num < 0:\n    print("Negativo")\nelse:\n    print("Cero")` };
  } },
  { id: 'condicionales-par-impar', difficulty: 'facil', title: L('Par o impar', 'Even or odd'), build: () => {
    const num = randInt(1, 100);
    return { prompt: L(`Crea <code>num = ${num}</code>. Imprime <code>"Par"</code> si <code>num % 2 == 0</code>, si no imprime <code>"Impar"</code>.`, `Create <code>num = ${num}</code>. Print <code>"Par"</code> if <code>num % 2 == 0</code>, otherwise print <code>"Impar"</code>.`),
      code: `var num = ${num}\nif num % 2 == 0:\n    print("Par")\nelse:\n    print("Impar")` };
  } },
  { id: 'condicionales-rango-edad', difficulty: 'medio', title: L('Rango de edad', 'Age range'), build: () => {
    const edad = randInt(1, 90);
    return { prompt: L(`Crea <code>edad = ${edad}</code>. Con <code>if/elif/else</code> imprime <code>"Niño"</code> si es menor a 13, <code>"Adolescente"</code> si es menor a 18, <code>"Adulto"</code> si es menor a 65, o <code>"Adulto mayor"</code> en cualquier otro caso.`, `Create <code>edad = ${edad}</code>. With <code>if/elif/else</code> print <code>"Niño"</code> if it is less than 13, <code>"Adolescente"</code> if it is less than 18, <code>"Adulto"</code> if it is less than 65, or <code>"Adulto mayor"</code> otherwise.`),
      code: `var edad = ${edad}\nif edad < 13:\n    print("Niño")\nelif edad < 18:\n    print("Adolescente")\nelif edad < 65:\n    print("Adulto")\nelse:\n    print("Adulto mayor")` };
  } },
  { id: 'condicionales-nota-aprobatoria', difficulty: 'facil', title: L('Nota aprobatoria', 'Passing grade'), build: () => {
    const nota = randFloat1(2, 10);
    return { prompt: L(`Crea <code>nota = ${nota}</code>. Imprime <code>"Aprobado"</code> si <code>nota >= 6</code>, si no imprime <code>"Reprobado"</code>.`, `Create <code>nota = ${nota}</code>. Print <code>"Aprobado"</code> if <code>nota >= 6</code>, otherwise print <code>"Reprobado"</code>.`),
      code: `var nota = ${nota}\nif nota >= 6:\n    print("Aprobado")\nelse:\n    print("Reprobado")` };
  } },
  { id: 'condicionales-multiplo', difficulty: 'medio', title: L('Múltiplo de 3 y 5', 'Multiple of 3 and 5'), build: () => {
    const num = pickRandom([15, 30, 45, 60, randInt(1, 60)]);
    return { prompt: L(`Crea <code>num = ${num}</code>. Si es múltiplo de 3 <b>y</b> de 5 imprime <code>"FizzBuzz"</code>, si no imprime <code>"No"</code>.`, `Create <code>num = ${num}</code>. If it is a multiple of 3 <b>and</b> of 5 print <code>"FizzBuzz"</code>, otherwise print <code>"No"</code>.`),
      code: `var num = ${num}\nif num % 3 == 0 and num % 5 == 0:\n    print("FizzBuzz")\nelse:\n    print("No")` };
  } },
  { id: 'condicionales-comparar-strings', difficulty: 'facil', title: L('Comparar strings', 'Comparing strings'), build: () => {
    const nombres = ['Ana', 'Leo', 'Sol', 'Kai', 'Mia', 'Tom'];
    const nombre = pickRandom(nombres); const objetivo = pickRandom(nombres);
    return { prompt: L(`Crea <code>nombre = "${nombre}"</code>. Si <code>nombre == "${objetivo}"</code> imprime <code>"Coincide"</code>, si no imprime <code>"No coincide"</code>.`, `Create <code>nombre = "${nombre}"</code>. If <code>nombre == "${objetivo}"</code> print <code>"Coincide"</code>, otherwise print <code>"No coincide"</code>.`),
      code: `var nombre = "${nombre}"\nif nombre == "${objetivo}":\n    print("Coincide")\nelse:\n    print("No coincide")` };
  } },
  { id: 'condicionales-validar-rango', difficulty: 'medio', title: L('Validar rango', 'Validating a range'), build: () => {
    const x = pickRandom([randInt(1, 100), randInt(-20, 0), randInt(101, 130)]);
    return { prompt: L(`Crea <code>x = ${x}</code>. Si <code>x</code> está entre 1 y 100 (inclusive) imprime <code>"En rango"</code>, si no imprime <code>"Fuera de rango"</code>.`, `Create <code>x = ${x}</code>. If <code>x</code> is between 1 and 100 (inclusive) print <code>"En rango"</code>, otherwise print <code>"Fuera de rango"</code>.`),
      code: `var x = ${x}\nif x >= 1 and x <= 100:\n    print("En rango")\nelse:\n    print("Fuera de rango")` };
  } },
  { id: 'condicionales-negar', difficulty: 'dificil', title: L('Negar una condición', 'Negating a condition'), build: () => {
    const n = pickRandom([0, 0, randInt(1, 20)]);
    return { prompt: L(`Crea <code>n = ${n}</code>. Usa <code>not n</code> en un <code>if</code> para imprimir <code>"Es cero"</code> si <code>n</code> es "falsy", si no imprime <code>"No es cero"</code>.`, `Create <code>n = ${n}</code>. Use <code>not n</code> in an <code>if</code> to print <code>"Es cero"</code> if <code>n</code> is "falsy", otherwise print <code>"No es cero"</code>.`),
      code: `var n = ${n}\nif not n:\n    print("Es cero")\nelse:\n    print("No es cero")` };
  } },
  { id: 'condicionales-categoria-nota', difficulty: 'medio', title: L('Categoría de nota', 'Grade category'), build: () => {
    const nota = randInt(0, 100);
    return { prompt: L(`Crea <code>nota = ${nota}</code>. Con <code>if/elif/elif/else</code> imprime <code>"A"</code> (>=90), <code>"B"</code> (>=80), <code>"C"</code> (>=70) o <code>"D"</code>.`, `Create <code>nota = ${nota}</code>. With <code>if/elif/elif/else</code> print <code>"A"</code> (>=90), <code>"B"</code> (>=80), <code>"C"</code> (>=70) or <code>"D"</code>.`),
      code: `var nota = ${nota}\nif nota >= 90:\n    print("A")\nelif nota >= 80:\n    print("B")\nelif nota >= 70:\n    print("C")\nelse:\n    print("D")` };
  } },

  // ---- new facil (6) ----
  { id: 'condicionales-11', difficulty: 'facil', title: L('Es mayor de edad', 'Is of legal age'), build: () => {
    const edad = randInt(1, 99);
    return { prompt: L(`Crea <code>edad = ${edad}</code>. Imprime <code>"Mayor de edad"</code> si <code>edad >= 18</code>, si no imprime <code>"Menor de edad"</code>.`, `Create <code>edad = ${edad}</code>. Print <code>"Mayor de edad"</code> if <code>edad >= 18</code>, otherwise print <code>"Menor de edad"</code>.`),
      code: `var edad = ${edad}\nif edad >= 18:\n    print("Mayor de edad")\nelse:\n    print("Menor de edad")` };
  } },
  { id: 'condicionales-12', difficulty: 'facil', title: L('Contraseña correcta', 'Correct password'), build: () => {
    const opciones = ['1234', 'clave', 'abcd', 'admin'];
    const real = pickRandom(opciones); const ingresada = pickRandom(opciones);
    return { prompt: L(`Crea <code>real = "${real}"</code> e <code>ingresada = "${ingresada}"</code>. Si son iguales imprime <code>"Acceso concedido"</code>, si no <code>"Acceso denegado"</code>.`, `Create <code>real = "${real}"</code> and <code>ingresada = "${ingresada}"</code>. If they are equal print <code>"Acceso concedido"</code>, otherwise <code>"Acceso denegado"</code>.`),
      code: `var real = "${real}"\nvar ingresada = "${ingresada}"\nif real == ingresada:\n    print("Acceso concedido")\nelse:\n    print("Acceso denegado")` };
  } },
  { id: 'condicionales-13', difficulty: 'facil', title: L('Número dentro de un array', 'Number inside an array'), build: () => {
    const lista = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const buscado = pickRandom([...lista, randInt(21, 30)]);
    return { prompt: L(`Crea <code>lista = [${lista.join(', ')}]</code> y <code>buscado = ${buscado}</code>. Si <code>lista.has(buscado)</code> imprime <code>"Está"</code>, si no <code>"No está"</code>.`, `Create <code>lista = [${lista.join(', ')}]</code> and <code>buscado = ${buscado}</code>. If <code>lista.has(buscado)</code> print <code>"Está"</code>, otherwise <code>"No está"</code>.`),
      code: `var lista = [${lista.join(', ')}]\nvar buscado = ${buscado}\nif lista.has(buscado):\n    print("Está")\nelse:\n    print("No está")` };
  } },
  { id: 'condicionales-14', difficulty: 'facil', title: L('Vida agotada', 'Health depleted'), build: () => {
    const vida = randInt(0, 20);
    return { prompt: L(`Crea <code>vida = ${vida}</code>. Imprime <code>"Game Over"</code> si <code>vida <= 0</code>, si no imprime <code>"Sigue jugando"</code>.`, `Create <code>vida = ${vida}</code>. Print <code>"Game Over"</code> if <code>vida <= 0</code>, otherwise print <code>"Sigue jugando"</code>.`),
      code: `var vida = ${vida}\nif vida <= 0:\n    print("Game Over")\nelse:\n    print("Sigue jugando")` };
  } },
  { id: 'condicionales-15', difficulty: 'facil', title: L('Temperatura de congelación', 'Freezing temperature'), build: () => {
    const temp = randInt(-10, 30);
    return { prompt: L(`Crea <code>temp = ${temp}</code>. Imprime <code>"Se congela"</code> si <code>temp <= 0</code>, si no imprime <code>"No se congela"</code>.`, `Create <code>temp = ${temp}</code>. Print <code>"Se congela"</code> if <code>temp <= 0</code>, otherwise print <code>"No se congela"</code>.`),
      code: `var temp = ${temp}\nif temp <= 0:\n    print("Se congela")\nelse:\n    print("No se congela")` };
  } },
  { id: 'condicionales-16', difficulty: 'facil', title: L('Divisible por 4', 'Divisible by 4'), build: () => {
    const num = randInt(1, 100);
    return { prompt: L(`Crea <code>num = ${num}</code>. Imprime <code>"Divisible"</code> si <code>num % 4 == 0</code>, si no <code>"No divisible"</code>.`, `Create <code>num = ${num}</code>. Print <code>"Divisible"</code> if <code>num % 4 == 0</code>, otherwise <code>"No divisible"</code>.`),
      code: `var num = ${num}\nif num % 4 == 0:\n    print("Divisible")\nelse:\n    print("No divisible")` };
  } },

  // ---- new medio (5) ----
  { id: 'condicionales-17', difficulty: 'medio', title: L('Clasificar triángulo por lados', 'Classifying a triangle by its sides'), build: () => {
    const tipo = pickRandom(['equilatero', 'isoceles', 'escaleno']);
    let a, b, c;
    if (tipo === 'equilatero') { a = b = c = randInt(2, 10); }
    else if (tipo === 'isoceles') { a = b = randInt(2, 10); c = a + randInt(1, 3); }
    else { a = randInt(2, 6); b = a + randInt(1, 3); c = b + randInt(1, 3); }
    return { prompt: L(`Crea <code>a = ${a}</code>, <code>b = ${b}</code>, <code>c = ${c}</code>. Con <code>if/elif/else</code> imprime <code>"Equilátero"</code> si los tres son iguales, <code>"Isósceles"</code> si al menos dos son iguales, o <code>"Escaleno"</code> si todos son distintos.`, `Create <code>a = ${a}</code>, <code>b = ${b}</code>, <code>c = ${c}</code>. With <code>if/elif/else</code> print <code>"Equilátero"</code> if all three are equal, <code>"Isósceles"</code> if at least two are equal, or <code>"Escaleno"</code> if all are different.`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nif a == b and b == c:\n    print("Equilátero")\nelif a == b or b == c or a == c:\n    print("Isósceles")\nelse:\n    print("Escaleno")` };
  } },
  { id: 'condicionales-18', difficulty: 'medio', title: L('Año bisiesto', 'Leap year'), build: () => {
    const anio = pickRandom([2000, 2020, 2024, 1900, 2023, 2100, randInt(1900, 2100)]);
    return { prompt: L(`Crea <code>anio = ${anio}</code>. Imprime <code>"Bisiesto"</code> si <code>(anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0</code>, si no imprime <code>"No bisiesto"</code>.`, `Create <code>anio = ${anio}</code>. Print <code>"Bisiesto"</code> if <code>(anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0</code>, otherwise print <code>"No bisiesto"</code>.`),
      code: `var anio = ${anio}\nif (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0:\n    print("Bisiesto")\nelse:\n    print("No bisiesto")` };
  } },
  { id: 'condicionales-19', difficulty: 'medio', title: L('Descuento por cantidad', 'Quantity discount'), build: () => {
    const cantidad = randInt(1, 30);
    return { prompt: L(`Crea <code>cantidad = ${cantidad}</code>. Con <code>if/elif/else</code> imprime <code>"20% descuento"</code> si compra 10 o más, <code>"10% descuento"</code> si compra 5 o más, o <code>"Sin descuento"</code>.`, `Create <code>cantidad = ${cantidad}</code>. With <code>if/elif/else</code> print <code>"20% descuento"</code> if they buy 10 or more, <code>"10% descuento"</code> if they buy 5 or more, or <code>"Sin descuento"</code>.`),
      code: `var cantidad = ${cantidad}\nif cantidad >= 10:\n    print("20% descuento")\nelif cantidad >= 5:\n    print("10% descuento")\nelse:\n    print("Sin descuento")` };
  } },
  { id: 'condicionales-20', difficulty: 'medio', title: L('Rango de IMC simplificado', 'Simplified BMI range'), build: () => {
    const imc = randInt(15, 35);
    return { prompt: L(`Crea <code>imc = ${imc}</code>. Con <code>if/elif/elif/else</code> imprime <code>"Bajo peso"</code> (<18), <code>"Normal"</code> (<25), <code>"Sobrepeso"</code> (<30) o <code>"Obesidad"</code>.`, `Create <code>imc = ${imc}</code>. With <code>if/elif/elif/else</code> print <code>"Bajo peso"</code> (<18), <code>"Normal"</code> (<25), <code>"Sobrepeso"</code> (<30) or <code>"Obesidad"</code>.`),
      code: `var imc = ${imc}\nif imc < 18:\n    print("Bajo peso")\nelif imc < 25:\n    print("Normal")\nelif imc < 30:\n    print("Sobrepeso")\nelse:\n    print("Obesidad")` };
  } },
  { id: 'condicionales-21', difficulty: 'medio', title: L('Ambos positivos', 'Both positive'), build: () => {
    const a = randInt(-10, 10); const b = randInt(-10, 10);
    return { prompt: L(`Crea <code>a = ${a}</code> y <code>b = ${b}</code>. Imprime <code>"Ambos positivos"</code> si <code>a > 0 and b > 0</code>, si no imprime <code>"No ambos positivos"</code>.`, `Create <code>a = ${a}</code> and <code>b = ${b}</code>. Print <code>"Ambos positivos"</code> if <code>a > 0 and b > 0</code>, otherwise print <code>"No ambos positivos"</code>.`),
      code: `var a = ${a}\nvar b = ${b}\nif a > 0 and b > 0:\n    print("Ambos positivos")\nelse:\n    print("No ambos positivos")` };
  } },

  // ---- new dificil (9) ----
  { id: 'condicionales-22', difficulty: 'dificil', title: L('Día de la semana laboral', 'Weekday or weekend'), build: () => {
    const dia = randInt(1, 7);
    return { prompt: L(`Crea <code>dia = ${dia}</code> (1=Lunes ... 7=Domingo). Imprime <code>"Fin de semana"</code> si <code>dia == 6 or dia == 7</code>, si no imprime <code>"Día laboral"</code>.`, `Create <code>dia = ${dia}</code> (1=Monday ... 7=Sunday). Print <code>"Fin de semana"</code> if <code>dia == 6 or dia == 7</code>, otherwise print <code>"Día laboral"</code>.`),
      code: `var dia = ${dia}\nif dia == 6 or dia == 7:\n    print("Fin de semana")\nelse:\n    print("Día laboral")` };
  } },
  { id: 'condicionales-23', difficulty: 'dificil', title: L('Match con números', 'Match with numbers'), build: () => {
    const n = randInt(1, 5);
    return { prompt: L(`Crea <code>n = ${n}</code>. Usa <code>match n:</code> con casos <code>1:</code>, <code>2:</code>, <code>3:</code> imprimiendo <code>"Uno"</code>, <code>"Dos"</code>, <code>"Tres"</code> respectivamente, y un caso <code>_:</code> que imprima <code>"Otro"</code>.`, `Create <code>n = ${n}</code>. Use <code>match n:</code> with cases <code>1:</code>, <code>2:</code>, <code>3:</code> printing <code>"Uno"</code>, <code>"Dos"</code>, <code>"Tres"</code> respectively, and a <code>_:</code> case that prints <code>"Otro"</code>.`),
      code: `var n = ${n}\nmatch n:\n    1:\n        print("Uno")\n    2:\n        print("Dos")\n    3:\n        print("Tres")\n    _:\n        print("Otro")` };
  } },
  { id: 'condicionales-24', difficulty: 'dificil', title: L('Match con varios valores por caso', 'Match with several values per case'), build: () => {
    const dia = randInt(1, 7);
    return { prompt: L(`Crea <code>dia = ${dia}</code>. Usa <code>match dia:</code> con un caso <code>1, 2, 3, 4, 5:</code> que imprima <code>"Semana"</code> y otro caso <code>6, 7:</code> que imprima <code>"Finde"</code>.`, `Create <code>dia = ${dia}</code>. Use <code>match dia:</code> with a case <code>1, 2, 3, 4, 5:</code> that prints <code>"Semana"</code> and another case <code>6, 7:</code> that prints <code>"Finde"</code>.`),
      code: `var dia = ${dia}\nmatch dia:\n    1, 2, 3, 4, 5:\n        print("Semana")\n    6, 7:\n        print("Finde")` };
  } },
  { id: 'condicionales-25', difficulty: 'dificil', title: L('Condición con paréntesis mixtos', 'Condition with mixed parentheses'), build: () => {
    const a = randInt(0, 20); const b = randInt(0, 20); const c = randInt(0, 20);
    return { prompt: L(`Crea <code>a = ${a}</code>, <code>b = ${b}</code>, <code>c = ${c}</code>. Imprime <code>"Cumple"</code> si <code>(a > 10 or b > 10) and c > 5</code>, si no <code>"No cumple"</code>.`, `Create <code>a = ${a}</code>, <code>b = ${b}</code>, <code>c = ${c}</code>. Print <code>"Cumple"</code> if <code>(a > 10 or b > 10) and c > 5</code>, otherwise <code>"No cumple"</code>.`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nif (a > 10 or b > 10) and c > 5:\n    print("Cumple")\nelse:\n    print("No cumple")` };
  } },
  { id: 'condicionales-26', difficulty: 'dificil', title: L('Clasificación de un carácter', 'Classifying a character'), build: () => {
    const c = pickRandom(['a', 'e', 'b', 'z', 'o', 'x']);
    const vocales = ['a', 'e', 'i', 'o', 'u'];
    return { prompt: L(`Crea <code>letra = "${c}"</code>. Imprime <code>"Vocal"</code> si <code>letra == "a" or letra == "e" or letra == "i" or letra == "o" or letra == "u"</code>, si no imprime <code>"Consonante"</code>.`, `Create <code>letra = "${c}"</code>. Print <code>"Vocal"</code> if <code>letra == "a" or letra == "e" or letra == "i" or letra == "o" or letra == "u"</code>, otherwise print <code>"Consonante"</code>.`),
      code: `var letra = "${c}"\nif letra == "a" or letra == "e" or letra == "i" or letra == "o" or letra == "u":\n    print("Vocal")\nelse:\n    print("Consonante")` };
  } },
  { id: 'condicionales-27', difficulty: 'dificil', title: L('Condición anidada (if dentro de if)', 'Nested condition (if inside if)'), build: () => {
    const edad = randInt(1, 90); const tienePermiso = pickRandom([true, false]);
    return { prompt: L(`Crea <code>edad = ${edad}</code> y <code>tiene_permiso = ${tienePermiso}</code>. Si <code>edad >= 18</code>, evalúa (anidado) si <code>tiene_permiso</code> es verdadero para imprimir <code>"Puede entrar"</code>, o <code>"Necesita permiso"</code> si no. Si <code>edad < 18</code>, imprime <code>"No puede entrar"</code>.`, `Create <code>edad = ${edad}</code> and <code>tiene_permiso = ${tienePermiso}</code>. If <code>edad >= 18</code>, check (nested) whether <code>tiene_permiso</code> is true to print <code>"Puede entrar"</code>, or <code>"Necesita permiso"</code> otherwise. If <code>edad < 18</code>, print <code>"No puede entrar"</code>.`),
      code: `var edad = ${edad}\nvar tiene_permiso = ${tienePermiso}\nif edad >= 18:\n    if tiene_permiso:\n        print("Puede entrar")\n    else:\n        print("Necesita permiso")\nelse:\n    print("No puede entrar")` };
  } },
  { id: 'condicionales-28', difficulty: 'dificil', title: L('Comparar longitudes de texto', 'Comparing string lengths'), build: () => {
    const a = pickRandom(['sol', 'luna', 'estrellas', 'cielo']);
    const b = pickRandom(['sol', 'luna', 'estrellas', 'cielo']);
    return { prompt: L(`Crea <code>a = "${a}"</code> y <code>b = "${b}"</code>. Imprime <code>"a es más larga"</code> si <code>a.length() > b.length()</code>, <code>"b es más larga"</code> si es al revés, o <code>"Iguales"</code> si tienen la misma longitud.`, `Create <code>a = "${a}"</code> and <code>b = "${b}"</code>. Print <code>"a es más larga"</code> if <code>a.length() > b.length()</code>, <code>"b es más larga"</code> if it's the other way around, or <code>"Iguales"</code> if they have the same length.`),
      code: `var a = "${a}"\nvar b = "${b}"\nif a.length() > b.length():\n    print("a es más larga")\nelif b.length() > a.length():\n    print("b es más larga")\nelse:\n    print("Iguales")` };
  } },
  { id: 'condicionales-29', difficulty: 'dificil', title: L('Match con rango simulado', 'Match with a simulated range'), build: () => {
    const nota = randInt(0, 10);
    return { prompt: L(`Crea <code>nota = ${nota}</code>. Usa <code>match nota:</code> con casos <code>0, 1, 2, 3, 4:</code> para <code>"Reprobado"</code>, <code>5, 6:</code> para <code>"Suficiente"</code>, y <code>_:</code> para <code>"Bueno"</code>.`, `Create <code>nota = ${nota}</code>. Use <code>match nota:</code> with cases <code>0, 1, 2, 3, 4:</code> for <code>"Reprobado"</code>, <code>5, 6:</code> for <code>"Suficiente"</code>, and <code>_:</code> for <code>"Bueno"</code>.`),
      code: `var nota = ${nota}\nmatch nota:\n    0, 1, 2, 3, 4:\n        print("Reprobado")\n    5, 6:\n        print("Suficiente")\n    _:\n        print("Bueno")` };
  } },
  { id: 'condicionales-30', difficulty: 'dificil', title: L('Verificar clave y nivel mínimo', 'Checking key and minimum level'), build: () => {
    const nivel = randInt(1, 30); const clave = pickRandom(['oro', 'plata', 'bronce']);
    return { prompt: L(`Crea <code>nivel = ${nivel}</code> y <code>clave = "${clave}"</code>. Imprime <code>"Acceso VIP"</code> si <code>clave == "oro" and nivel >= 10</code>, si no imprime <code>"Acceso normal"</code>.`, `Create <code>nivel = ${nivel}</code> and <code>clave = "${clave}"</code>. Print <code>"Acceso VIP"</code> if <code>clave == "oro" and nivel >= 10</code>, otherwise print <code>"Acceso normal"</code>.`),
      code: `var nivel = ${nivel}\nvar clave = "${clave}"\nif clave == "oro" and nivel >= 10:\n    print("Acceso VIP")\nelse:\n    print("Acceso normal")` };
  } },

  // ---- new experto (10) ----
  { id: 'condicionales-31', difficulty: 'experto', title: L('Clasificar con dict y match', 'Classifying with a dictionary and match'), build: () => {
    const opcion = randInt(1, 4);
    return { prompt: L(`Crea <code>opciones = {1: "Espada", 2: "Escudo", 3: "Poción", 4: "Mapa"}</code> y <code>opcion = ${opcion}</code>. Usa <code>match opcion:</code> con casos <code>1, 2:</code> imprimiendo <code>"Equipo: " + opciones[opcion]</code>, y <code>_:</code> imprimiendo <code>"Objeto: " + opciones[opcion]</code>.`, `Create <code>opciones = {1: "Espada", 2: "Escudo", 3: "Poción", 4: "Mapa"}</code> and <code>opcion = ${opcion}</code>. Use <code>match opcion:</code> with cases <code>1, 2:</code> printing <code>"Equipo: " + opciones[opcion]</code>, and <code>_:</code> printing <code>"Objeto: " + opciones[opcion]</code>.`),
      code: `var opciones = {1: "Espada", 2: "Escudo", 3: "Poción", 4: "Mapa"}\nvar opcion = ${opcion}\nmatch opcion:\n    1, 2:\n        print("Equipo: " + opciones[opcion])\n    _:\n        print("Objeto: " + opciones[opcion])` };
  } },
  { id: 'condicionales-32', difficulty: 'experto', title: L('Validar dentro de un array de rangos', 'Validating within an array of ranges'), build: () => {
    const valores = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea <code>valores = [${valores.join(', ')}]</code> y una lista vacía <code>validos = []</code>. Recorre <code>valores</code> con <code>for</code>; si el valor es <code>>= 50</code>, agrégalo a <code>validos</code> con <code>.append()</code>. Al final imprime <code>validos</code>.`, `Create <code>valores = [${valores.join(', ')}]</code> and an empty list <code>validos = []</code>. Loop over <code>valores</code> with <code>for</code>; if the value is <code>>= 50</code>, add it to <code>validos</code> with <code>.append()</code>. At the end, print <code>validos</code>.`),
      code: `var valores = [${valores.join(', ')}]\nvar validos = []\nfor v in valores:\n    if v >= 50:\n        validos.append(v)\nprint(validos)` };
  } },
  { id: 'condicionales-33', difficulty: 'experto', title: L('Condición con enum', 'Condition with enum'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea <code>enum Estado { IDLE, CORRIENDO, SALTANDO }</code> y <code>actual = ${idx}</code>. Imprime <code>"En movimiento"</code> si <code>actual == Estado.CORRIENDO or actual == Estado.SALTANDO</code>, si no imprime <code>"Quieto"</code>.`, `Create <code>enum Estado { IDLE, CORRIENDO, SALTANDO }</code> and <code>actual = ${idx}</code>. Print <code>"En movimiento"</code> if <code>actual == Estado.CORRIENDO or actual == Estado.SALTANDO</code>, otherwise print <code>"Quieto"</code>.`),
      code: `enum Estado { IDLE, CORRIENDO, SALTANDO }\nvar actual = ${idx}\nif actual == Estado.CORRIENDO or actual == Estado.SALTANDO:\n    print("En movimiento")\nelse:\n    print("Quieto")` };
  } },
  { id: 'condicionales-34', difficulty: 'experto', title: L('Condicional dentro de una función', 'Conditional inside a function'), build: () => {
    const n = randInt(-20, 20);
    return { prompt: L(`Crea una función <code>clasificar(n):</code> que retorne <code>"cero"</code> si <code>n == 0</code>, <code>"positivo"</code> si <code>n > 0</code>, o <code>"negativo"</code> si no. Imprime <code>clasificar(${n})</code>.`, `Create a function <code>clasificar(n):</code> that returns <code>"cero"</code> if <code>n == 0</code>, <code>"positivo"</code> if <code>n > 0</code>, or <code>"negativo"</code> otherwise. Print <code>clasificar(${n})</code>.`),
      code: `func clasificar(n):\n    if n == 0:\n        return "cero"\n    elif n > 0:\n        return "positivo"\n    else:\n        return "negativo"\nprint(clasificar(${n}))` };
  } },
  { id: 'condicionales-35', difficulty: 'experto', title: L('Verificar clave en diccionario antes de usarla', 'Checking a dictionary key before using it'), build: () => {
    const stock = { manzana: randInt(0, 10), pera: randInt(0, 10) };
    const buscado = pickRandom(['manzana', 'pera', 'uva']);
    return { prompt: L(`Crea <code>stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}}</code> y <code>producto = "${buscado}"</code>. Si <code>stock.has(producto)</code> imprime <code>stock[producto]</code>, si no imprime <code>"No existe"</code>.`, `Create <code>stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}}</code> and <code>producto = "${buscado}"</code>. If <code>stock.has(producto)</code> print <code>stock[producto]</code>, otherwise print <code>"No existe"</code>.`),
      code: `var stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}}\nvar producto = "${buscado}"\nif stock.has(producto):\n    print(stock[producto])\nelse:\n    print("No existe")` };
  } },
  { id: 'condicionales-36', difficulty: 'experto', title: L('Condición con tamaño de array', 'Condition with array size'), build: () => {
    const n = randInt(1, 6);
    const items = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Crea <code>items = [${items.join(', ')}]</code>. Imprime <code>"Inventario lleno"</code> si <code>items.size() >= 5</code>, si no imprime <code>"Hay espacio"</code>.`, `Create <code>items = [${items.join(', ')}]</code>. Print <code>"Inventario lleno"</code> if <code>items.size() >= 5</code>, otherwise print <code>"Hay espacio"</code>.`),
      code: `var items = [${items.join(', ')}]\nif items.size() >= 5:\n    print("Inventario lleno")\nelse:\n    print("Hay espacio")` };
  } },
  { id: 'condicionales-37', difficulty: 'experto', title: L('Condición combinando funciones', 'Condition combining functions'), build: () => {
    const n = randInt(1, 50);
    return { prompt: L(`Crea una función <code>es_par(n):</code> que retorne <code>n % 2 == 0</code>. Crea <code>num = ${n}</code>. Imprime <code>"Par y mayor a 10"</code> si <code>es_par(num) and num > 10</code>, si no imprime <code>"No cumple"</code>.`, `Create a function <code>es_par(n):</code> that returns <code>n % 2 == 0</code>. Create <code>num = ${n}</code>. Print <code>"Par y mayor a 10"</code> if <code>es_par(num) and num > 10</code>, otherwise print <code>"No cumple"</code>.`),
      code: `func es_par(n):\n    return n % 2 == 0\nvar num = ${n}\nif es_par(num) and num > 10:\n    print("Par y mayor a 10")\nelse:\n    print("No cumple")` };
  } },
  { id: 'condicionales-38', difficulty: 'experto', title: L('Match con clases de daño', 'Match with damage types'), build: () => {
    const tipo = pickRandom(['fuego', 'agua', 'planta']);
    return { prompt: L(`Crea <code>tipo = "${tipo}"</code>. Usa <code>match tipo:</code> con casos <code>"fuego":</code>, <code>"agua":</code>, <code>"planta":</code> que impriman <code>"Débil contra agua"</code>, <code>"Débil contra planta"</code>, <code>"Débil contra fuego"</code> respectivamente.`, `Create <code>tipo = "${tipo}"</code>. Use <code>match tipo:</code> with cases <code>"fuego":</code>, <code>"agua":</code>, <code>"planta":</code> that print <code>"Débil contra agua"</code>, <code>"Débil contra planta"</code>, <code>"Débil contra fuego"</code> respectively.`),
      code: `var tipo = "${tipo}"\nmatch tipo:\n    "fuego":\n        print("Débil contra agua")\n    "agua":\n        print("Débil contra planta")\n    "planta":\n        print("Débil contra fuego")` };
  } },
  { id: 'condicionales-39', difficulty: 'experto', title: L('Doble condición con distintas variables', 'Double condition with different variables'), build: () => {
    const hp = randInt(0, 100); const mp = randInt(0, 100); const escudo = pickRandom([true, false]);
    return { prompt: L(`Crea <code>hp = ${hp}</code>, <code>mp = ${mp}</code> y <code>escudo = ${escudo}</code>. Imprime <code>"Sobrevive"</code> si <code>hp > 0 and (mp > 20 or escudo)</code>, si no <code>"Derrotado"</code>.`, `Create <code>hp = ${hp}</code>, <code>mp = ${mp}</code> and <code>escudo = ${escudo}</code>. Print <code>"Sobrevive"</code> if <code>hp > 0 and (mp > 20 or escudo)</code>, otherwise <code>"Derrotado"</code>.`),
      code: `var hp = ${hp}\nvar mp = ${mp}\nvar escudo = ${escudo}\nif hp > 0 and (mp > 20 or escudo):\n    print("Sobrevive")\nelse:\n    print("Derrotado")` };
  } },
  { id: 'condicionales-40', difficulty: 'experto', title: L('Clasificación de string vacío', 'Classifying an empty string'), build: () => {
    const texto = pickRandom(['', 'hola', '', 'mundo']);
    return { prompt: L(`Crea <code>texto = "${texto}"</code>. Imprime <code>"Vacío"</code> si <code>not texto</code>, si no imprime <code>"Tiene contenido"</code>.`, `Create <code>texto = "${texto}"</code>. Print <code>"Vacío"</code> if <code>not texto</code>, otherwise print <code>"Tiene contenido"</code>.`),
      code: `var texto = "${texto}"\nif not texto:\n    print("Vacío")\nelse:\n    print("Tiene contenido")` };
  } },

  // ---- new maestro (10) ----
  { id: 'condicionales-41', difficulty: 'maestro', title: L('Sistema de rangos con match y función', 'Rank system with match and a function'), build: () => {
    const puntos = randInt(0, 3000);
    return { prompt: L(`Crea una función <code>rango(puntos):</code> que use <code>match</code>: si <code>puntos / 1000 == 0</code> retorna <code>"Bronce"</code>, si es <code>1</code> retorna <code>"Plata"</code>, si es <code>2</code> retorna <code>"Oro"</code>, de otro modo <code>"Platino"</code> (usa <code>_:</code>). Imprime <code>rango(${puntos})</code>.`, `Create a function <code>rango(puntos):</code> that uses <code>match</code>: if <code>puntos / 1000 == 0</code> return <code>"Bronce"</code>, if it is <code>1</code> return <code>"Plata"</code>, if it is <code>2</code> return <code>"Oro"</code>, otherwise <code>"Platino"</code> (use <code>_:</code>). Print <code>rango(${puntos})</code>.`),
      code: `func rango(puntos):\n    match puntos / 1000:\n        0:\n            return "Bronce"\n        1:\n            return "Plata"\n        2:\n            return "Oro"\n        _:\n            return "Platino"\nprint(rango(${puntos}))` };
  } },
  { id: 'condicionales-42', difficulty: 'maestro', title: L('Filtrar y clasificar en un solo flujo', 'Filtering and classifying in a single pass'), build: () => {
    const n = randInt(3, 6);
    const nums = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Crea <code>numeros = [${nums.join(', ')}]</code>, <code>pares_pos = []</code> y <code>impares_neg = []</code>. Recorre <code>numeros</code>: si es par y positivo agrégalo a <code>pares_pos</code>; si es impar y negativo agrégalo a <code>impares_neg</code>. Imprime primero <code>pares_pos</code> y luego <code>impares_neg</code>.`, `Create <code>numeros = [${nums.join(', ')}]</code>, <code>pares_pos = []</code> and <code>impares_neg = []</code>. Loop over <code>numeros</code>: if a number is even and positive add it to <code>pares_pos</code>; if it is odd and negative add it to <code>impares_neg</code>. Print <code>pares_pos</code> first and then <code>impares_neg</code>.`),
      code: `var numeros = [${nums.join(', ')}]\nvar pares_pos = []\nvar impares_neg = []\nfor n in numeros:\n    if n % 2 == 0 and n > 0:\n        pares_pos.append(n)\n    elif n % 2 != 0 and n < 0:\n        impares_neg.append(n)\nprint(pares_pos)\nprint(impares_neg)` };
  } },
  { id: 'condicionales-43', difficulty: 'maestro', title: L('Condición con clase y método', 'Condition with a class and method'), build: () => {
    const vida = randInt(0, 100);
    return { prompt: L(`Crea <code>class Personaje:</code> con <code>var vida = ${vida}</code> y un método <code>esta_vivo():</code> que retorne <code>self.vida > 0</code>. Instancia <code>p = Personaje.new()</code>. Imprime <code>"Vivo"</code> si <code>p.esta_vivo()</code>, si no <code>"Muerto"</code>.`, `Create <code>class Personaje:</code> with <code>var vida = ${vida}</code> and a method <code>esta_vivo():</code> that returns <code>self.vida > 0</code>. Instantiate <code>p = Personaje.new()</code>. Print <code>"Vivo"</code> if <code>p.esta_vivo()</code>, otherwise <code>"Muerto"</code>.`),
      code: `class Personaje:\n    var vida = ${vida}\n    func esta_vivo():\n        return self.vida > 0\nvar p = Personaje.new()\nif p.esta_vivo():\n    print("Vivo")\nelse:\n    print("Muerto")` };
  } },
  { id: 'condicionales-44', difficulty: 'maestro', title: L('Match anidado dentro de un for', 'Nested match inside a for'), build: () => {
    const n = randInt(3, 5);
    const vals = Array.from({ length: n }, () => randInt(1, 3));
    return { prompt: L(`Crea <code>valores = [${vals.join(', ')}]</code>. Recorre con <code>for</code> y usa <code>match v:</code> dentro del bucle con casos <code>1:</code>, <code>2:</code>, <code>3:</code> imprimiendo <code>"Uno"</code>, <code>"Dos"</code>, <code>"Tres"</code> respectivamente.`, `Create <code>valores = [${vals.join(', ')}]</code>. Loop with <code>for</code> and use <code>match v:</code> inside the loop with cases <code>1:</code>, <code>2:</code>, <code>3:</code> printing <code>"Uno"</code>, <code>"Dos"</code>, <code>"Tres"</code> respectively.`),
      code: `var valores = [${vals.join(', ')}]\nfor v in valores:\n    match v:\n        1:\n            print("Uno")\n        2:\n            print("Dos")\n        3:\n            print("Tres")` };
  } },
  { id: 'condicionales-45', difficulty: 'maestro', title: L('Combinar condición, diccionario y formateo', 'Combining condition, dictionary and formatting'), build: () => {
    const jugador = { nombre: pickRandom(['Kai', 'Mia', 'Leo']), vida: randInt(0, 100) };
    return { prompt: L(`Crea <code>jugador = {"nombre": "${jugador.nombre}", "vida": ${jugador.vida}}</code>. Si <code>jugador["vida"] > 50</code> imprime <code>"%s está bien" % jugador["nombre"]</code>, si no imprime <code>"%s necesita ayuda" % jugador["nombre"]</code>.`, `Create <code>jugador = {"nombre": "${jugador.nombre}", "vida": ${jugador.vida}}</code>. If <code>jugador["vida"] > 50</code> print <code>"%s está bien" % jugador["nombre"]</code>, otherwise print <code>"%s necesita ayuda" % jugador["nombre"]</code>.`),
      code: `var jugador = {"nombre": "${jugador.nombre}", "vida": ${jugador.vida}}\nif jugador["vida"] > 50:\n    print("%s está bien" % jugador["nombre"])\nelse:\n    print("%s necesita ayuda" % jugador["nombre"])` };
  } },
  { id: 'condicionales-46', difficulty: 'maestro', title: L('Triple condición con break', 'Triple condition with break'), build: () => {
    const objetivo = randInt(1, 20);
    const lista = [randInt(1, 20), randInt(1, 20), objetivo, randInt(1, 20)];
    return { prompt: L(`Crea <code>lista = [${lista.join(', ')}]</code> y <code>objetivo = ${objetivo}</code>. Recorre <code>lista</code> con <code>for</code>; si encuentras un valor igual a <code>objetivo</code>, imprime <code>"Encontrado"</code> y sal del bucle con <code>break</code>. Si el bucle termina sin usar <code>break</code>, el programa no imprimirá nada extra (no necesitas manejar ese caso).`, `Create <code>lista = [${lista.join(', ')}]</code> and <code>objetivo = ${objetivo}</code>. Loop over <code>lista</code> with <code>for</code>; if you find a value equal to <code>objetivo</code>, print <code>"Encontrado"</code> and exit the loop with <code>break</code>. If the loop ends without using <code>break</code>, the program won't print anything extra (you don't need to handle that case).`),
      code: `var lista = [${lista.join(', ')}]\nvar objetivo = ${objetivo}\nfor v in lista:\n    if v == objetivo:\n        print("Encontrado")\n        break` };
  } },
  { id: 'condicionales-47', difficulty: 'maestro', title: L('Herencia con condición sobre el método', 'Inheritance with a condition on the method'), build: () => {
    const esGato = pickRandom([true, false]);
    const clase = esGato ? 'Gato' : 'Perro';
    return { prompt: L(`Crea <code>class Animal:</code> con método <code>sonido():</code> que retorne <code>"..."</code>. Crea <code>class Gato:</code> con <code>extends Animal</code> que sobrescriba <code>sonido()</code> para retornar <code>"Miau"</code>, y <code>class Perro:</code> con <code>extends Animal</code> que retorne <code>"Guau"</code>. Instancia <code>a = ${clase}.new()</code>. Imprime <code>"Es un gato"</code> si <code>a.sonido() == "Miau"</code>, si no imprime <code>"No es un gato"</code>.`, `Create <code>class Animal:</code> with a method <code>sonido():</code> that returns <code>"..."</code>. Create <code>class Gato:</code> with <code>extends Animal</code> that overrides <code>sonido()</code> to return <code>"Miau"</code>, and <code>class Perro:</code> with <code>extends Animal</code> that returns <code>"Guau"</code>. Instantiate <code>a = ${clase}.new()</code>. Print <code>"Es un gato"</code> if <code>a.sonido() == "Miau"</code>, otherwise print <code>"No es un gato"</code>.`),
      code: `class Animal:\n    func sonido():\n        return "..."\nclass Gato:\n    extends Animal\n    func sonido():\n        return "Miau"\nclass Perro:\n    extends Animal\n    func sonido():\n        return "Guau"\nvar a = ${clase}.new()\nif a.sonido() == "Miau":\n    print("Es un gato")\nelse:\n    print("No es un gato")` };
  } },
  { id: 'condicionales-48', difficulty: 'maestro', title: L('Validación compuesta con reduce', 'Compound validation with reduce'), build: () => {
    const n = randInt(3, 5);
    const nums = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Crea <code>numeros = [${nums.join(', ')}]</code>. Crea una función <code>sumar(a, b):</code> que retorne <code>a + b</code>. Usa <code>numeros.reduce(sumar)</code> para obtener el total en <code>total</code>. Imprime <code>"Alto"</code> si <code>total > 30</code>, si no <code>"Bajo"</code>.`, `Create <code>numeros = [${nums.join(', ')}]</code>. Create a function <code>sumar(a, b):</code> that returns <code>a + b</code>. Use <code>numeros.reduce(sumar)</code> to get the total in <code>total</code>. Print <code>"Alto"</code> if <code>total > 30</code>, otherwise <code>"Bajo"</code>.`),
      code: `var numeros = [${nums.join(', ')}]\nfunc sumar(a, b):\n    return a + b\nvar total = numeros.reduce(sumar)\nif total > 30:\n    print("Alto")\nelse:\n    print("Bajo")` };
  } },
  { id: 'condicionales-49', difficulty: 'maestro', title: L('Señal disparada bajo condición compuesta', 'Signal emitted under a compound condition'), build: () => {
    const vida = randInt(1, 20); const dano = randInt(1, 25);
    return { prompt: L(`Crea <code>signal murio</code> y <code>vida = ${vida}</code>. Crea <code>func on_murio():</code> que imprima <code>"Game Over"</code> y conéctala a <code>murio</code>. Crea <code>func recibir_dano(cantidad):</code> que reste <code>cantidad</code> de <code>vida</code> (usando <code>vida</code> como variable global) y, si <code>vida <= 0</code>, emita <code>murio</code>; si no, imprima <code>"Vida restante: " + str(vida)</code>. Llama <code>recibir_dano(${dano})</code>.`, `Create <code>signal murio</code> and <code>vida = ${vida}</code>. Create <code>func on_murio():</code> that prints <code>"Game Over"</code> and connect it to <code>murio</code>. Create <code>func recibir_dano(cantidad):</code> that subtracts <code>cantidad</code> from <code>vida</code> (using <code>vida</code> as a global variable) and, if <code>vida <= 0</code>, emits <code>murio</code>; otherwise, prints <code>"Vida restante: " + str(vida)</code>. Call <code>recibir_dano(${dano})</code>.`),
      code: `signal murio\nvar vida = ${vida}\nfunc on_murio():\n    print("Game Over")\nmurio.connect(on_murio)\nfunc recibir_dano(cantidad):\n    vida -= cantidad\n    if vida <= 0:\n        murio.emit()\n    else:\n        print("Vida restante: " + str(vida))\nrecibir_dano(${dano})` };
  } },
  { id: 'condicionales-50', difficulty: 'maestro', title: L('Clasificación completa de un personaje', 'Full character classification'), build: () => {
    const clase = pickRandom(['Mago', 'Guerrero', 'Arquero']);
    const nivel = randInt(1, 50);
    return { prompt: L(`Crea <code>clase = "${clase}"</code> y <code>nivel = ${nivel}</code>. Usa <code>match clase:</code> con casos <code>"Mago":</code>, <code>"Guerrero":</code>, <code>"Arquero":</code> que impriman <code>"Ataque mágico"</code>, <code>"Ataque cuerpo a cuerpo"</code>, <code>"Ataque a distancia"</code> respectivamente. Luego, fuera del match, imprime <code>"Veterano"</code> si <code>nivel >= 30</code>, si no <code>"Novato"</code>.`, `Create <code>clase = "${clase}"</code> and <code>nivel = ${nivel}</code>. Use <code>match clase:</code> with cases <code>"Mago":</code>, <code>"Guerrero":</code>, <code>"Arquero":</code> that print <code>"Ataque mágico"</code>, <code>"Ataque cuerpo a cuerpo"</code>, <code>"Ataque a distancia"</code> respectively. Then, outside the match, print <code>"Veterano"</code> if <code>nivel >= 30</code>, otherwise <code>"Novato"</code>.`),
      code: `var clase = "${clase}"\nvar nivel = ${nivel}\nmatch clase:\n    "Mago":\n        print("Ataque mágico")\n    "Guerrero":\n        print("Ataque cuerpo a cuerpo")\n    "Arquero":\n        print("Ataque a distancia")\nif nivel >= 30:\n    print("Veterano")\nelse:\n    print("Novato")` };
  } },
];

const buclesGenerators = [
  // ---- migrated originals ----
  { id: 'bucles-1', difficulty: 'facil', title: L('Contar del 1 al 5', 'Count from 1 to 5'), build: () => ({
    prompt: L('Usa un <code>for</code> con <code>range()</code> para imprimir los números del 1 al 5, cada uno en su propia línea.', 'Use a <code>for</code> with <code>range()</code> to print the numbers from 1 to 5, each on its own line.'),
    code: 'for i in range(1, 6):\n    print(i)' }) },
  { id: 'bucles-4', difficulty: 'facil', title: L('Pares con while', 'Even numbers with while'), build: () => ({
    prompt: L('Usa un <code>while</code> para imprimir los números pares del 2 al 10 (2,4,6,8,10), cada uno en su propia línea.', 'Use a <code>while</code> to print the even numbers from 2 to 10 (2,4,6,8,10), each on its own line.'),
    code: 'var i = 2\nwhile i <= 10:\n    print(i)\n    i += 2' }) },
  { id: 'bucles-10', difficulty: 'facil', title: L('Recorrer un string', 'Looping over a string'), build: () => ({
    prompt: L('Crea <code>palabra = "sol"</code>. Usa un <code>for</code> para imprimir cada letra en su propia línea.', 'Create <code>palabra = "sol"</code>. Use a <code>for</code> to print each letter on its own line.'),
    code: 'var palabra = "sol"\nfor letra in palabra:\n    print(letra)' }) },
  { id: 'bucles-2', difficulty: 'medio', title: L('Sumar del 1 al 10', 'Sum from 1 to 10'), build: () => ({
    prompt: L('Usa un <code>for</code> con <code>range()</code> para sumar los números del 1 al 10 en una variable <code>suma</code>, y al final imprime el resultado con un solo <code>print()</code>.', 'Use a <code>for</code> with <code>range()</code> to add up the numbers from 1 to 10 in a variable <code>suma</code>, and at the end print the result with a single <code>print()</code>.'),
    code: 'var suma = 0\nfor i in range(1, 11):\n    suma += i\nprint(suma)' }) },
  { id: 'bucles-3', difficulty: 'medio', title: L('Tabla del 3', 'Times table of 3'), build: () => ({
    prompt: L('Con un <code>for</code>, imprime la tabla del 3 del 1 al 5. Cada línea con <code>print(3, " x ", i, " = ", 3*i)</code>.', 'With a <code>for</code>, print the 3 times table from 1 to 5. Each line with <code>print(3, " x ", i, " = ", 3*i)</code>.'),
    code: 'for i in range(1, 6):\n    print(3, " x ", i, " = ", 3*i)' }) },
  { id: 'bucles-5', difficulty: 'medio', title: L('Saltar múltiplos de 3', 'Skipping multiples of 3'), build: () => ({
    prompt: L('Usa un <code>for</code> con <code>range(1, 11)</code> y <code>continue</code> para imprimir todos los números del 1 al 10 excepto los múltiplos de 3.', 'Use a <code>for</code> with <code>range(1, 11)</code> and <code>continue</code> to print all the numbers from 1 to 10 except the multiples of 3.'),
    code: 'for i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    print(i)' }) },
  { id: 'bucles-6', difficulty: 'medio', title: L('Cuenta regresiva', 'Countdown'), build: () => ({
    prompt: L('Usa <code>range(5, 0, -1)</code> en un <code>for</code> para imprimir del 5 al 1, cada uno en su propia línea.', 'Use <code>range(5, 0, -1)</code> in a <code>for</code> to print from 5 to 1, each on its own line.'),
    code: 'for i in range(5, 0, -1):\n    print(i)' }) },
  { id: 'bucles-8', difficulty: 'medio', title: L('Bucle anidado', 'Nested loop'), build: () => ({
    prompt: L('Usa dos <code>for</code> anidados con <code>range(1, 3)</code> para imprimir <code>print(i, "-", j)</code> para cada combinación.', 'Use two nested <code>for</code> loops with <code>range(1, 3)</code> to print <code>print(i, "-", j)</code> for each combination.'),
    code: 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, "-", j)' }) },
  { id: 'bucles-9', difficulty: 'medio', title: L('Filtrar impares con continue', 'Filtering with continue'), build: () => ({
    prompt: L('Usa un <code>for</code> con <code>range(1, 11)</code> y <code>continue</code> para imprimir solo los números pares del 1 al 10.', 'Use a <code>for</code> with <code>range(1, 11)</code> and <code>continue</code> to print only the even numbers from 1 to 10.'),
    code: 'for i in range(1, 11):\n    if i % 2 != 0:\n        continue\n    print(i)' }) },
  { id: 'bucles-7', difficulty: 'dificil', title: L('Suma con while y break', 'Sum with while and break'), build: () => ({
    prompt: L('Crea <code>i = 0</code> y <code>suma = 0</code>. Con <code>while true:</code> suma <code>i</code> a <code>suma</code> y aumenta <code>i</code> en 1, usando <code>if i >= 5: break</code> para detenerte. Imprime <code>suma</code> al final.', 'Create <code>i = 0</code> and <code>suma = 0</code>. With <code>while true:</code> add <code>i</code> to <code>suma</code> and increase <code>i</code> by 1, using <code>if i >= 5: break</code> to stop. Print <code>suma</code> at the end.'),
    code: 'var i = 0\nvar suma = 0\nwhile true:\n    suma += i\n    i += 1\n    if i >= 5:\n        break\nprint(suma)' }) },

  // ---- new facil (7) ----
  { id: 'bucles-11', difficulty: 'facil', title: L('Rango personalizado', 'Custom range'), build: () => {
    const a = randInt(1, 5), b = randInt(a + 3, a + 10);
    return { prompt: L(`Usa un <code>for</code> con <code>range(${a}, ${b})</code> para imprimir cada número, cada uno en su propia línea.`, `Use a <code>for</code> with <code>range(${a}, ${b})</code> to print each number, each on its own line.`),
      code: `for i in range(${a}, ${b}):\n    print(i)` };
  } },
  { id: 'bucles-12', difficulty: 'facil', title: L('Repetir un mensaje N veces', 'Repeating a message N times'), build: () => {
    const n = randInt(3, 8);
    return { prompt: L(`Usa un <code>for</code> con <code>range(${n})</code> para imprimir <code>"Hola"</code> exactamente ${n} veces, cada una en su propia línea.`, `Use a <code>for</code> with <code>range(${n})</code> to print <code>"Hola"</code> exactly ${n} times, each on its own line.`),
      code: `for i in range(${n}):\n    print("Hola")` };
  } },
  { id: 'bucles-13', difficulty: 'facil', title: L('Recorrer un array simple', 'Looping over a simple array'), build: () => {
    const items = [pickRandom(['rojo', 'verde', 'azul']), pickRandom(['sol', 'luna']), pickRandom(['gato', 'perro'])];
    return { prompt: L(`Crea <code>lista = ["${items[0]}", "${items[1]}", "${items[2]}"]</code>. Usa un <code>for</code> para imprimir cada elemento en su propia línea.`, `Create <code>lista = ["${items[0]}", "${items[1]}", "${items[2]}"]</code>. Use a <code>for</code> to print each element on its own line.`),
      code: `var lista = ["${items[0]}", "${items[1]}", "${items[2]}"]\nfor v in lista:\n    print(v)` };
  } },
  { id: 'bucles-14', difficulty: 'facil', title: L('Sumar de 2 en 2', 'Counting by 2s'), build: () => {
    const tope = randInt(6, 10) * 2;
    return { prompt: L(`Usa <code>range(0, ${tope + 1}, 2)</code> en un <code>for</code> para imprimir los números pares del 0 al ${tope}, cada uno en su propia línea.`, `Use <code>range(0, ${tope + 1}, 2)</code> in a <code>for</code> to print the even numbers from 0 to ${tope}, each on its own line.`),
      code: `for i in range(0, ${tope + 1}, 2):\n    print(i)` };
  } },
  { id: 'bucles-15', difficulty: 'facil', title: L('While simple decreciente', 'Simple decreasing while'), build: () => {
    const inicio = randInt(3, 8);
    return { prompt: L(`Crea <code>i = ${inicio}</code>. Usa un <code>while i > 0:</code> para imprimir <code>i</code> y luego restarle 1 (<code>i -= 1</code>), hasta llegar a 0.`, `Create <code>i = ${inicio}</code>. Use a <code>while i > 0:</code> to print <code>i</code> and then subtract 1 from it (<code>i -= 1</code>), until reaching 0.`),
      code: `var i = ${inicio}\nwhile i > 0:\n    print(i)\n    i -= 1` };
  } },
  { id: 'bucles-16', difficulty: 'facil', title: L('Contar caracteres de un array con for', 'Looping over array indices with for'), build: () => {
    const n = randInt(3, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 9));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code>. Usa un <code>for</code> con <code>range(numeros.size())</code> para imprimir cada índice <code>i</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code>. Use a <code>for</code> with <code>range(numeros.size())</code> to print each index <code>i</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nfor i in range(numeros.size()):\n    print(i)` };
  } },
  { id: 'bucles-17', difficulty: 'facil', title: L('Imprimir cuadrados pequeños', 'Printing small squares'), build: () => {
    const tope = randInt(3, 6);
    return { prompt: L(`Usa un <code>for</code> con <code>range(1, ${tope + 1})</code> para imprimir <code>i * i</code> en cada línea.`, `Use a <code>for</code> with <code>range(1, ${tope + 1})</code> to print <code>i * i</code> on each line.`),
      code: `for i in range(1, ${tope + 1}):\n    print(i * i)` };
  } },

  // ---- new medio (4) ----
  { id: 'bucles-18', difficulty: 'medio', title: L('Producto acumulado', 'Running product'), build: () => {
    const tope = randInt(3, 6);
    return { prompt: L(`Crea <code>producto = 1</code>. Usa un <code>for</code> con <code>range(1, ${tope + 1})</code> para multiplicar <code>producto</code> por cada <code>i</code>. Imprime <code>producto</code> al final.`, `Create <code>producto = 1</code>. Use a <code>for</code> with <code>range(1, ${tope + 1})</code> to multiply <code>producto</code> by each <code>i</code>. Print <code>producto</code> at the end.`),
      code: `var producto = 1\nfor i in range(1, ${tope + 1}):\n    producto *= i\nprint(producto)` };
  } },
  { id: 'bucles-19', difficulty: 'medio', title: L('Contar cuántos son mayores a un umbral', 'Counting how many are above a threshold'), build: () => {
    const n = randInt(4, 7);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    const umbral = randInt(5, 25);
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>contador = 0</code>. Recorre <code>numeros</code> con <code>for</code> y suma 1 a <code>contador</code> por cada valor mayor a ${umbral}. Imprime <code>contador</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>contador = 0</code>. Loop over <code>numeros</code> with <code>for</code> and add 1 to <code>contador</code> for each value greater than ${umbral}. Print <code>contador</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar contador = 0\nfor n in numeros:\n    if n > ${umbral}:\n        contador += 1\nprint(contador)` };
  } },
  { id: 'bucles-20', difficulty: 'medio', title: L('While con condición compuesta', 'While with a compound condition'), build: () => {
    const limite = randInt(15, 30);
    return { prompt: L(`Crea <code>i = 1</code> y <code>suma = 0</code>. Usa <code>while suma < ${limite}:</code> para sumar <code>i</code> a <code>suma</code> y luego incrementar <code>i</code> en 1. Al terminar, imprime <code>suma</code>.`, `Create <code>i = 1</code> and <code>suma = 0</code>. Use <code>while suma < ${limite}:</code> to add <code>i</code> to <code>suma</code> and then increase <code>i</code> by 1. When it finishes, print <code>suma</code>.`),
      code: `var i = 1\nvar suma = 0\nwhile suma < ${limite}:\n    suma += i\n    i += 1\nprint(suma)` };
  } },
  { id: 'bucles-21', difficulty: 'medio', title: L('Recorrer claves de un diccionario', 'Looping over dictionary keys'), build: () => {
    const precios = { pan: randInt(1, 5), leche: randInt(1, 5), huevo: randInt(1, 5) };
    return { prompt: L(`Crea <code>precios = {"pan": ${precios.pan}, "leche": ${precios.leche}, "huevo": ${precios.huevo}}</code>. Usa un <code>for</code> sobre <code>precios.keys()</code> para imprimir cada <code>print(clave, ": ", precios[clave])</code>.`, `Create <code>precios = {"pan": ${precios.pan}, "leche": ${precios.leche}, "huevo": ${precios.huevo}}</code>. Use a <code>for</code> over <code>precios.keys()</code> to print each <code>print(clave, ": ", precios[clave])</code>.`),
      code: `var precios = {"pan": ${precios.pan}, "leche": ${precios.leche}, "huevo": ${precios.huevo}}\nfor clave in precios.keys():\n    print(clave, ": ", precios[clave])` };
  } },

  // ---- new dificil (9) ----
  { id: 'bucles-22', difficulty: 'dificil', title: L('Bucle anidado con multiplicación', 'Nested loop with multiplication'), build: () => {
    const n = randInt(2, 4);
    return { prompt: L(`Usa dos <code>for</code> anidados, ambos con <code>range(1, ${n + 1})</code>, para imprimir <code>print(i, "*", j, "=", i*j)</code> para cada combinación.`, `Use two nested <code>for</code> loops, both with <code>range(1, ${n + 1})</code>, to print <code>print(i, "*", j, "=", i*j)</code> for each combination.`),
      code: `for i in range(1, ${n + 1}):\n    for j in range(1, ${n + 1}):\n        print(i, "*", j, "=", i*j)` };
  } },
  { id: 'bucles-23', difficulty: 'dificil', title: L('Break dentro de un for', 'Break inside a for'), build: () => {
    const objetivo = randInt(3, 8);
    return { prompt: L(`Usa un <code>for</code> con <code>range(1, 20)</code> para imprimir cada número, pero detén el bucle con <code>break</code> apenas <code>i</code> sea igual a ${objetivo} (sin imprimir ese número).`, `Use a <code>for</code> with <code>range(1, 20)</code> to print each number, but stop the loop with <code>break</code> as soon as <code>i</code> equals ${objetivo} (without printing that number).`),
      code: `for i in range(1, 20):\n    if i == ${objetivo}:\n        break\n    print(i)` };
  } },
  { id: 'bucles-24', difficulty: 'dificil', title: L('Suma solo de números pares con while', 'Sum of even numbers only with while'), build: () => {
    const tope = randInt(10, 20);
    return { prompt: L(`Crea <code>i = 1</code> y <code>suma = 0</code>. Usa <code>while i <= ${tope}:</code> para sumar <code>i</code> a <code>suma</code> solo si es par, incrementando <code>i</code> en 1 en cada vuelta. Imprime <code>suma</code> al final.`, `Create <code>i = 1</code> and <code>suma = 0</code>. Use <code>while i <= ${tope}:</code> to add <code>i</code> to <code>suma</code> only if it is even, increasing <code>i</code> by 1 on each pass. Print <code>suma</code> at the end.`),
      code: `var i = 1\nvar suma = 0\nwhile i <= ${tope}:\n    if i % 2 == 0:\n        suma += i\n    i += 1\nprint(suma)` };
  } },
  { id: 'bucles-25', difficulty: 'dificil', title: L('Contar vocales en un texto', 'Counting vowels in a string'), build: () => {
    const palabra = pickRandom(['aventura', 'biblioteca', 'montaña', 'oceano']);
    return { prompt: L(`Crea <code>palabra = "${palabra}"</code> y <code>contador = 0</code>. Recorre cada letra con <code>for</code>; si es <code>"a"</code>, <code>"e"</code>, <code>"i"</code>, <code>"o"</code> o <code>"u"</code>, suma 1 a <code>contador</code>. Imprime <code>contador</code>.`, `Create <code>palabra = "${palabra}"</code> and <code>contador = 0</code>. Loop over each letter with <code>for</code>; if it is <code>"a"</code>, <code>"e"</code>, <code>"i"</code>, <code>"o"</code> or <code>"u"</code>, add 1 to <code>contador</code>. Print <code>contador</code>.`),
      code: `var palabra = "${palabra}"\nvar contador = 0\nfor letra in palabra:\n    if letra == "a" or letra == "e" or letra == "i" or letra == "o" or letra == "u":\n        contador += 1\nprint(contador)` };
  } },
  { id: 'bucles-26', difficulty: 'dificil', title: L('Bucle con for anidado y break interno', 'Nested for loop with inner break'), build: () => {
    const objetivo = randInt(2, 3);
    return { prompt: L(`Usa un <code>for i in range(1, 4):</code> y adentro un <code>for j in range(1, 4):</code>; cuando <code>j == ${objetivo}</code>, usa <code>break</code> para salir solo del bucle interno (no del externo). Antes del <code>break</code>, imprime <code>print(i, "-", j)</code> en cada vuelta del bucle interno.`, `Use a <code>for i in range(1, 4):</code> and inside it a <code>for j in range(1, 4):</code>; when <code>j == ${objetivo}</code>, use <code>break</code> to exit only the inner loop (not the outer one). Before the <code>break</code>, print <code>print(i, "-", j)</code> on each pass of the inner loop.`),
      code: `for i in range(1, 4):\n    for j in range(1, 4):\n        print(i, "-", j)\n        if j == ${objetivo}:\n            break` };
  } },
  { id: 'bucles-27', difficulty: 'dificil', title: L('Encontrar el primer múltiplo', 'Finding the first multiple'), build: () => {
    const divisor = randInt(3, 9);
    return { prompt: L(`Crea <code>i = 1</code>. Usa <code>while true:</code> para incrementar <code>i</code> hasta encontrar el primer valor múltiplo de ${divisor} (usa <code>if i % ${divisor} == 0: break</code> luego de incrementar). Imprime <code>i</code> al final.`, `Create <code>i = 1</code>. Use <code>while true:</code> to increment <code>i</code> until you find the first value that is a multiple of ${divisor} (use <code>if i % ${divisor} == 0: break</code> after incrementing). Print <code>i</code> at the end.`),
      code: `var i = 0\nwhile true:\n    i += 1\n    if i % ${divisor} == 0:\n        break\nprint(i)` };
  } },
  { id: 'bucles-28', difficulty: 'dificil', title: L('Recorrer array con índice y valor', 'Looping through an array with index and value'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(10, 99));
    return { prompt: L(`Crea <code>lista = [${arr.join(', ')}]</code>. Usa un <code>for</code> con <code>range(lista.size())</code> para imprimir <code>print(i, ": ", lista[i])</code>.`, `Create <code>lista = [${arr.join(', ')}]</code>. Use a <code>for</code> with <code>range(lista.size())</code> to print <code>print(i, ": ", lista[i])</code>.`),
      code: `var lista = [${arr.join(', ')}]\nfor i in range(lista.size()):\n    print(i, ": ", lista[i])` };
  } },
  { id: 'bucles-29', difficulty: 'dificil', title: L('Doble condición con continue', 'Double condition with continue'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Usa un <code>for</code> con <code>range(1, 21)</code>. Con <code>continue</code>, salta los números que sean divisibles por 2 <b>o</b> por 7. Imprime todos los demás.`, `Use a <code>for</code> with <code>range(1, 21)</code>. With <code>continue</code>, skip the numbers that are divisible by 2 <b>or</b> by 7. Print all the others.`),
      code: `for i in range(1, 21):\n    if i % 2 == 0 or i % 7 == 0:\n        continue\n    print(i)` };
  } },
  { id: 'bucles-30', difficulty: 'dificil', title: L('Bucle con acumulador de texto', 'Loop with a text accumulator'), build: () => {
    const letras = ['a', 'b', 'c', 'd'].slice(0, randInt(2, 4));
    return { prompt: L(`Crea <code>letras = [${letras.map(l => `"${l}"`).join(', ')}]</code> y <code>resultado = ""</code>. Con un <code>for</code>, concatena cada letra a <code>resultado</code> usando <code>resultado += letra</code>. Imprime <code>resultado</code>.`, `Create <code>letras = [${letras.map(l => `"${l}"`).join(', ')}]</code> and <code>resultado = ""</code>. With a <code>for</code>, concatenate each letter to <code>resultado</code> using <code>resultado += letra</code>. Print <code>resultado</code>.`),
      code: `var letras = [${letras.map(l => `"${l}"`).join(', ')}]\nvar resultado = ""\nfor letra in letras:\n    resultado += letra\nprint(resultado)` };
  } },

  // ---- new experto (10) ----
  { id: 'bucles-31', difficulty: 'experto', title: L('Tabla de multiplicar completa', 'Full multiplication table'), build: () => {
    const tabla = randInt(2, 9);
    return { prompt: L(`Usa un <code>for</code> con <code>range(1, 11)</code> para imprimir la tabla del ${tabla}, con el formato <code>print(${tabla}, " x ", i, " = ", ${tabla}*i)</code>.`, `Use a <code>for</code> with <code>range(1, 11)</code> to print the table of ${tabla}, using the format <code>print(${tabla}, " x ", i, " = ", ${tabla}*i)</code>.`),
      code: `for i in range(1, 11):\n    print(${tabla}, " x ", i, " = ", ${tabla}*i)` };
  } },
  { id: 'bucles-32', difficulty: 'experto', title: L('Bucle sobre valores de un diccionario', 'Looping over dictionary values'), build: () => {
    const edades = { Ana: randInt(5, 80), Leo: randInt(5, 80), Sol: randInt(5, 80) };
    return { prompt: L(`Crea <code>edades = {"Ana": ${edades.Ana}, "Leo": ${edades.Leo}, "Sol": ${edades.Sol}}</code> y <code>adultos = 0</code>. Recorre <code>edades.values()</code> con <code>for</code> y cuenta cuántos son <code>>= 18</code>. Imprime <code>adultos</code>.`, `Create <code>edades = {"Ana": ${edades.Ana}, "Leo": ${edades.Leo}, "Sol": ${edades.Sol}}</code> and <code>adultos = 0</code>. Loop over <code>edades.values()</code> with <code>for</code> and count how many are <code>>= 18</code>. Print <code>adultos</code>.`),
      code: `var edades = {"Ana": ${edades.Ana}, "Leo": ${edades.Leo}, "Sol": ${edades.Sol}}\nvar adultos = 0\nfor v in edades.values():\n    if v >= 18:\n        adultos += 1\nprint(adultos)` };
  } },
  { id: 'bucles-33', difficulty: 'experto', title: L('Fibonacci con while', 'Fibonacci with while'), build: () => {
    const n = randInt(6, 10);
    return { prompt: L(`Crea <code>a = 0</code>, <code>b = 1</code> y <code>contador = 0</code>. Usa <code>while contador < ${n}:</code> para imprimir <code>a</code>, luego calcular <code>var siguiente = a + b</code>, actualizar <code>a = b</code>, <code>b = siguiente</code>, y sumar 1 a <code>contador</code>.`, `Create <code>a = 0</code>, <code>b = 1</code> and <code>contador = 0</code>. Use <code>while contador < ${n}:</code> to print <code>a</code>, then compute <code>var siguiente = a + b</code>, update <code>a = b</code>, <code>b = siguiente</code>, and add 1 to <code>contador</code>.`),
      code: `var a = 0\nvar b = 1\nvar contador = 0\nwhile contador < ${n}:\n    print(a)\n    var siguiente = a + b\n    a = b\n    b = siguiente\n    contador += 1` };
  } },
  { id: 'bucles-34', difficulty: 'experto', title: L('Bucle dentro de una función', 'Loop inside a function'), build: () => {
    const tope = randInt(3, 8);
    return { prompt: L(`Crea una función <code>sumar_hasta(n):</code> que use un <code>for</code> con <code>range(1, n + 1)</code> para acumular la suma en una variable local y la retorne. Imprime <code>sumar_hasta(${tope})</code>.`, `Create a function <code>sumar_hasta(n):</code> that uses a <code>for</code> with <code>range(1, n + 1)</code> to accumulate the sum in a local variable and return it. Print <code>sumar_hasta(${tope})</code>.`),
      code: `func sumar_hasta(n):\n    var total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\nprint(sumar_hasta(${tope}))` };
  } },
  { id: 'bucles-35', difficulty: 'experto', title: L('Encontrar el máximo con un bucle', 'Finding the maximum with a loop'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 99));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>maximo = numeros[0]</code>. Recorre <code>numeros</code> con <code>for</code> y actualiza <code>maximo</code> si encuentras un valor mayor. Imprime <code>maximo</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>maximo = numeros[0]</code>. Loop over <code>numeros</code> with <code>for</code> and update <code>maximo</code> if you find a larger value. Print <code>maximo</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar maximo = numeros[0]\nfor n in numeros:\n    if n > maximo:\n        maximo = n\nprint(maximo)` };
  } },
  { id: 'bucles-36', difficulty: 'experto', title: L('Doble bucle generando un array de pares', 'Nested loop generating an array of pairs'), build: () => {
    const n = randInt(2, 3);
    return { prompt: L(`Crea <code>pares = []</code>. Usa dos <code>for</code> anidados con <code>range(1, ${n + 1})</code> para agregar <code>[i, j]</code> a <code>pares</code> con <code>.append()</code> en cada combinación. Imprime <code>pares</code>.`, `Create <code>pares = []</code>. Use two nested <code>for</code> loops with <code>range(1, ${n + 1})</code> to add <code>[i, j]</code> to <code>pares</code> with <code>.append()</code> for each combination. Print <code>pares</code>.`),
      code: `var pares = []\nfor i in range(1, ${n + 1}):\n    for j in range(1, ${n + 1}):\n        pares.append([i, j])\nprint(pares)` };
  } },
  { id: 'bucles-37', difficulty: 'experto', title: L('Contar palabras de un texto separado', 'Counting words in a split text'), build: () => {
    const frase = pickRandom(['el sol brilla fuerte', 'la luna sale de noche', 'las estrellas son bellas']);
    return { prompt: L(`Crea <code>frase = "${frase}"</code> y <code>palabras = frase.split(" ")</code>. Con un <code>for</code>, cuenta cuántas palabras tienen más de 3 letras en <code>largas</code>. Imprime <code>largas</code>.`, `Create <code>frase = "${frase}"</code> and <code>palabras = frase.split(" ")</code>. With a <code>for</code>, count in <code>largas</code> how many words have more than 3 letters. Print <code>largas</code>.`),
      code: `var frase = "${frase}"\nvar palabras = frase.split(" ")\nvar largas = 0\nfor p in palabras:\n    if p.length() > 3:\n        largas += 1\nprint(largas)` };
  } },
  { id: 'bucles-38', difficulty: 'experto', title: L('Bucle que construye un diccionario', 'Loop that builds a dictionary'), build: () => {
    const n = randInt(3, 5);
    const nums = Array.from({ length: n }, (_, i) => i + 1);
    return { prompt: L(`Crea <code>cuadrados = {}</code>. Usa un <code>for</code> con <code>range(1, ${n + 1})</code> para asignar <code>cuadrados[i] = i * i</code>. Imprime <code>cuadrados</code>.`, `Create <code>cuadrados = {}</code>. Use a <code>for</code> with <code>range(1, ${n + 1})</code> to assign <code>cuadrados[i] = i * i</code>. Print <code>cuadrados</code>.`),
      code: `var cuadrados = {}\nfor i in range(1, ${n + 1}):\n    cuadrados[i] = i * i\nprint(cuadrados)` };
  } },
  { id: 'bucles-39', difficulty: 'experto', title: L('Bucle con condición de parada temprana', 'Loop with an early stop condition'), build: () => {
    const n = randInt(5, 8);
    const arr = Array.from({ length: n }, () => randInt(1, 15));
    const umbral = randInt(5, 12);
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code>. Recorre con <code>for</code> y usa <code>break</code> en el primer valor mayor a ${umbral}, imprimiéndolo antes de salir. Si ninguno cumple, el programa simplemente no imprime nada (no necesitas manejarlo).`, `Create <code>numeros = [${arr.join(', ')}]</code>. Loop with <code>for</code> and use <code>break</code> on the first value greater than ${umbral}, printing it before exiting. If none qualifies, the program simply prints nothing (you don't need to handle it).`),
      code: `var numeros = [${arr.join(', ')}]\nfor n in numeros:\n    if n > ${umbral}:\n        print(n)\n        break` };
  } },
  { id: 'bucles-40', difficulty: 'experto', title: L('Duplicar valores de un array con bucle', 'Doubling array values with a loop'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>dobles = []</code>. Recorre <code>numeros</code> con <code>for</code> y agrega el doble de cada valor a <code>dobles</code> con <code>.append()</code>. Imprime <code>dobles</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>dobles = []</code>. Loop over <code>numeros</code> with <code>for</code> and add double each value to <code>dobles</code> with <code>.append()</code>. Print <code>dobles</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar dobles = []\nfor n in numeros:\n    dobles.append(n * 2)\nprint(dobles)` };
  } },

  // ---- new maestro (10) ----
  { id: 'bucles-41', difficulty: 'maestro', title: L('Números primos en un rango', 'Prime numbers in a range'), build: () => {
    const tope = randInt(15, 30);
    return { prompt: L(`Usa un <code>for n in range(2, ${tope + 1}):</code>. Para cada <code>n</code>, crea <code>es_primo = true</code> y con otro <code>for</code> anidado (<code>d in range(2, n)</code>) marca <code>es_primo = false</code> si <code>n % d == 0</code>. Si <code>es_primo</code> sigue siendo <code>true</code> al terminar el bucle interno, imprime <code>n</code>.`, `Use a <code>for n in range(2, ${tope + 1}):</code>. For each <code>n</code>, create <code>es_primo = true</code> and, with another nested <code>for</code> (<code>d in range(2, n)</code>), set <code>es_primo = false</code> if <code>n % d == 0</code>. If <code>es_primo</code> is still <code>true</code> after the inner loop ends, print <code>n</code>.`),
      code: `for n in range(2, ${tope + 1}):\n    var es_primo = true\n    for d in range(2, n):\n        if n % d == 0:\n            es_primo = false\n    if es_primo:\n        print(n)` };
  } },
  { id: 'bucles-42', difficulty: 'maestro', title: L('Matriz recorrida con bucles anidados', 'Matrix traversed with nested loops'), build: () => {
    const filas = randInt(2, 3);
    const cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea <code>matriz = ${matrizStr}</code> y <code>suma = 0</code>. Usa dos <code>for</code> anidados (<code>fila in matriz</code>, luego <code>valor in fila</code>) para sumar todos los valores en <code>suma</code>. Imprime <code>suma</code>.`, `Create <code>matriz = ${matrizStr}</code> and <code>suma = 0</code>. Use two nested <code>for</code> loops (<code>fila in matriz</code>, then <code>valor in fila</code>) to add all the values into <code>suma</code>. Print <code>suma</code>.`),
      code: `var matriz = ${matrizStr}\nvar suma = 0\nfor fila in matriz:\n    for valor in fila:\n        suma += valor\nprint(suma)` };
  } },
  { id: 'bucles-43', difficulty: 'maestro', title: L('Bucle con función y acumulador de objetos', 'Loop with a function and an object accumulator'), build: () => {
    const n = randInt(3, 5);
    const nombres = ['Ana', 'Kai', 'Sol', 'Leo', 'Mia'].slice(0, n);
    return { prompt: L(`Crea <code>nombres = [${nombres.map(n => `"${n}"`).join(', ')}]</code> y <code>jugadores = []</code>. Crea una función <code>crear_jugador(nombre):</code> que retorne <code>{"nombre": nombre, "vida": 100}</code>. Recorre <code>nombres</code> con <code>for</code> y agrega <code>crear_jugador(n)</code> a <code>jugadores</code>. Imprime <code>jugadores.size()</code>.`, `Create <code>nombres = [${nombres.map(n => `"${n}"`).join(', ')}]</code> and <code>jugadores = []</code>. Create a function <code>crear_jugador(nombre):</code> that returns <code>{"nombre": nombre, "vida": 100}</code>. Loop over <code>nombres</code> with <code>for</code> and add <code>crear_jugador(n)</code> to <code>jugadores</code>. Print <code>jugadores.size()</code>.`),
      code: `var nombres = [${nombres.map(n => `"${n}"`).join(', ')}]\nvar jugadores = []\nfunc crear_jugador(nombre):\n    return {"nombre": nombre, "vida": 100}\nfor n in nombres:\n    jugadores.append(crear_jugador(n))\nprint(jugadores.size())` };
  } },
  { id: 'bucles-44', difficulty: 'maestro', title: L('Simulación de turnos con while y match', 'Turn simulation with while and match'), build: () => {
    const turnos = randInt(3, 5);
    return { prompt: L(`Crea <code>turno = 1</code>. Usa <code>while turno <= ${turnos}:</code> y dentro un <code>match turno % 2:</code> con casos <code>0:</code> imprimiendo <code>"Turno par: " + str(turno)</code> y <code>1:</code> imprimiendo <code>"Turno impar: " + str(turno)</code>. Incrementa <code>turno</code> en 1 en cada vuelta.`, `Create <code>turno = 1</code>. Use <code>while turno <= ${turnos}:</code> and inside it a <code>match turno % 2:</code> with cases <code>0:</code> printing <code>"Turno par: " + str(turno)</code> and <code>1:</code> printing <code>"Turno impar: " + str(turno)</code>. Increment <code>turno</code> by 1 on each pass.`),
      code: `var turno = 1\nwhile turno <= ${turnos}:\n    match turno % 2:\n        0:\n            print("Turno par: " + str(turno))\n        1:\n            print("Turno impar: " + str(turno))\n    turno += 1` };
  } },
  { id: 'bucles-45', difficulty: 'maestro', title: L('Filtrar y transformar en un solo bucle', 'Filter and transform in a single loop'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>resultado = []</code>. Recorre con <code>for</code>; si el valor es positivo, agrega su cuadrado a <code>resultado</code> con <code>.append()</code> (ignora los negativos y el cero). Imprime <code>resultado</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>resultado = []</code>. Loop with <code>for</code>; if the value is positive, add its square to <code>resultado</code> with <code>.append()</code> (ignore negatives and zero). Print <code>resultado</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar resultado = []\nfor n in numeros:\n    if n > 0:\n        resultado.append(n * n)\nprint(resultado)` };
  } },
  { id: 'bucles-46', difficulty: 'maestro', title: L('Bucle con clase e instancias acumuladas', 'Loop with a class and accumulated instances'), build: () => {
    const n = randInt(2, 4);
    return { prompt: L(`Crea <code>class Contador:</code> con <code>var valor = 0</code> y método <code>sumar():</code> que haga <code>self.valor += 1</code>. Crea <code>c = Contador.new()</code>. Usa un <code>for</code> con <code>range(${n})</code> para llamar <code>c.sumar()</code> en cada vuelta. Imprime <code>c.valor</code>.`, `Create <code>class Contador:</code> with <code>var valor = 0</code> and a method <code>sumar():</code> that does <code>self.valor += 1</code>. Create <code>c = Contador.new()</code>. Use a <code>for</code> with <code>range(${n})</code> to call <code>c.sumar()</code> on each pass. Print <code>c.valor</code>.`),
      code: `class Contador:\n    var valor = 0\n    func sumar():\n        self.valor += 1\nvar c = Contador.new()\nfor i in range(${n}):\n    c.sumar()\nprint(c.valor)` };
  } },
  { id: 'bucles-47', difficulty: 'maestro', title: L('Bucle con dos condiciones de salida', 'Loop with two exit conditions'), build: () => {
    const limite = randInt(20, 40);
    return { prompt: L(`Crea <code>i = 1</code>, <code>suma = 0</code>. Usa <code>while true:</code> para sumar <code>i</code> a <code>suma</code>, incrementar <code>i</code> en 1, y salir con <code>break</code> si <code>suma > ${limite}</code> <b>o</b> si <code>i > 50</code>. Imprime <code>suma</code> al final.`, `Create <code>i = 1</code>, <code>suma = 0</code>. Use <code>while true:</code> to add <code>i</code> to <code>suma</code>, increment <code>i</code> by 1, and exit with <code>break</code> if <code>suma > ${limite}</code> <b>or</b> if <code>i > 50</code>. Print <code>suma</code> at the end.`),
      code: `var i = 1\nvar suma = 0\nwhile true:\n    suma += i\n    i += 1\n    if suma > ${limite} or i > 50:\n        break\nprint(suma)` };
  } },
  { id: 'bucles-48', difficulty: 'maestro', title: L('Bucle que agrupa por paridad en un diccionario', 'Loop that groups by parity in a dictionary'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>grupos = {"pares": [], "impares": []}</code>. Recorre con <code>for</code>: si es par, agrégalo a <code>grupos["pares"]</code>, si no a <code>grupos["impares"]</code>. Imprime <code>grupos</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>grupos = {"pares": [], "impares": []}</code>. Loop with <code>for</code>: if it is even, add it to <code>grupos["pares"]</code>, otherwise to <code>grupos["impares"]</code>. Print <code>grupos</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar grupos = {"pares": [], "impares": []}\nfor n in numeros:\n    if n % 2 == 0:\n        grupos["pares"].append(n)\n    else:\n        grupos["impares"].append(n)\nprint(grupos)` };
  } },
  { id: 'bucles-49', difficulty: 'maestro', title: L('Recursión simulada con while (potencia)', 'Simulated recursion with while (power)'), build: () => {
    const base = randInt(2, 4), exp = randInt(2, 5);
    return { prompt: L(`Crea <code>base = ${base}</code>, <code>exp = ${exp}</code>, <code>resultado = 1</code> y <code>contador = 0</code>. Usa <code>while contador < exp:</code> para multiplicar <code>resultado</code> por <code>base</code> en cada vuelta e incrementar <code>contador</code>. Imprime <code>resultado</code> (equivalente a <code>base</code> elevado a <code>exp</code>).`, `Create <code>base = ${base}</code>, <code>exp = ${exp}</code>, <code>resultado = 1</code> and <code>contador = 0</code>. Use <code>while contador < exp:</code> to multiply <code>resultado</code> by <code>base</code> on each pass and increment <code>contador</code>. Print <code>resultado</code> (equivalent to <code>base</code> raised to <code>exp</code>).`),
      code: `var base = ${base}\nvar exp = ${exp}\nvar resultado = 1\nvar contador = 0\nwhile contador < exp:\n    resultado *= base\n    contador += 1\nprint(resultado)` };
  } },
  { id: 'bucles-50', difficulty: 'maestro', title: L('Bucle combinando señal, condición y acumulador', 'Loop combining signal, condition and accumulator'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    const umbral = randInt(30, 60);
    return { prompt: L(`Crea <code>signal limite_alcanzado</code> y <code>func on_limite():</code> que imprima <code>"¡Límite alcanzado!"</code>, conectada a la señal. Crea <code>numeros = [${arr.join(', ')}]</code> y <code>suma = 0</code>. Recorre con <code>for</code>, sumando cada valor a <code>suma</code>; si en algún momento <code>suma > ${umbral}</code>, emite <code>limite_alcanzado</code> y usa <code>break</code>.`, `Create <code>signal limite_alcanzado</code> and <code>func on_limite():</code> that prints <code>"¡Límite alcanzado!"</code>, connected to the signal. Create <code>numeros = [${arr.join(', ')}]</code> and <code>suma = 0</code>. Loop with <code>for</code>, adding each value to <code>suma</code>; if at any point <code>suma > ${umbral}</code>, emit <code>limite_alcanzado</code> and use <code>break</code>.`),
      code: `signal limite_alcanzado\nfunc on_limite():\n    print("¡Límite alcanzado!")\nlimite_alcanzado.connect(on_limite)\nvar numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\n    if suma > ${umbral}:\n        limite_alcanzado.emit()\n        break` };
  } },
];

const funcionesGenerators = [
  // ---- migrated originals ----
  { id: 'funciones-1', difficulty: 'facil', title: L('Función simple', 'Simple function'), build: () => ({
    prompt: L('Crea una función <code>saludar(nombre)</code> que retorne <code>"Hola, " + nombre + "!"</code>. Llama <code>saludar("Mundo")</code> e imprime el resultado.', 'Create a function <code>saludar(nombre)</code> that returns <code>"Hola, " + nombre + "!"</code>. Call <code>saludar("Mundo")</code> and print the result.'),
    code: 'func saludar(nombre):\n    return "Hola, " + nombre + "!"\nprint(saludar("Mundo"))' }) },
  { id: 'funciones-2', difficulty: 'facil', title: L('Suma de dos números', 'Sum of two numbers'), build: () => ({
    prompt: L('Crea una función <code>sumar(a, b)</code> que retorne <code>a + b</code>. Imprime <code>sumar(4, 9)</code>.', 'Create a function <code>sumar(a, b)</code> that returns <code>a + b</code>. Print <code>sumar(4, 9)</code>.'),
    code: 'func sumar(a, b):\n    return a + b\nprint(sumar(4, 9))' }) },
  { id: 'funciones-6', difficulty: 'facil', title: L('Función sin retorno', 'Function without a return value'), build: () => ({
    prompt: L('Crea <code>despedir(nombre)</code> que imprima directamente <code>"Chau, " + nombre + "!"</code> (sin usar <code>return</code>). Llama <code>despedir("Tom")</code>.', 'Create <code>despedir(nombre)</code> that directly prints <code>"Chau, " + nombre + "!"</code> (without using <code>return</code>). Call <code>despedir("Tom")</code>.'),
    code: 'func despedir(nombre):\n    print("Chau, " + nombre + "!")\ndespedir("Tom")' }) },
  { id: 'funciones-3', difficulty: 'medio', title: L('Es par', 'Is even'), build: () => ({
    prompt: L('Crea <code>es_par(n)</code> que retorne <code>true</code> si <code>n</code> es par y <code>false</code> si no. Imprime <code>es_par(10)</code> y luego <code>es_par(7)</code>, cada uno en su propia línea.', 'Create <code>es_par(n)</code> that returns <code>true</code> if <code>n</code> is even and <code>false</code> otherwise. Print <code>es_par(10)</code> and then <code>es_par(7)</code>, each on its own line.'),
    code: 'func es_par(n):\n    return n % 2 == 0\nprint(es_par(10))\nprint(es_par(7))' }) },
  { id: 'funciones-5', difficulty: 'medio', title: L('Máximo de dos', 'Maximum of two'), build: () => ({
    prompt: L('Crea <code>mayor(a, b)</code> que retorne el mayor de los dos con <code>if/else</code>. Imprime <code>mayor(15, 9)</code>.', 'Create <code>mayor(a, b)</code> that returns the larger of the two using <code>if/else</code>. Print <code>mayor(15, 9)</code>.'),
    code: 'func mayor(a, b):\n    if a > b:\n        return a\n    else:\n        return b\nprint(mayor(15, 9))' }) },
  { id: 'funciones-7', difficulty: 'medio', title: L('Promedio de tres', 'Average of three'), build: () => ({
    prompt: L('Crea <code>promedio(a, b, c)</code> que retorne <code>(a + b + c) / 3</code>. Imprime <code>promedio(4, 5, 9)</code>.', 'Create <code>promedio(a, b, c)</code> that returns <code>(a + b + c) / 3</code>. Print <code>promedio(4, 5, 9)</code>.'),
    code: 'func promedio(a, b, c):\n    return (a + b + c) / 3\nprint(promedio(4, 5, 9))' }) },
  { id: 'funciones-9', difficulty: 'medio', title: L('Función con array', 'Function with an array'), build: () => ({
    prompt: L('Crea <code>contiene_par(lista)</code> que recorra la lista y retorne <code>true</code> si encuentra algún número par, o <code>false</code> si no. Imprime <code>contiene_par([1, 3, 5, 4])</code>.', 'Create <code>contiene_par(lista)</code> that loops through the list and returns <code>true</code> if it finds any even number, or <code>false</code> if not. Print <code>contiene_par([1, 3, 5, 4])</code>.'),
    code: 'func contiene_par(lista):\n    for v in lista:\n        if v % 2 == 0:\n            return true\n    return false\nprint(contiene_par([1, 3, 5, 4]))' }) },
  { id: 'funciones-10', difficulty: 'medio', title: L('Función que llama a otra', 'Function that calls another'), build: () => ({
    prompt: L('Crea <code>cuadrado(n)</code> que retorne <code>n * n</code>, y <code>suma_cuadrados(a, b)</code> que retorne <code>cuadrado(a) + cuadrado(b)</code>. Imprime <code>suma_cuadrados(3, 4)</code>.', 'Create <code>cuadrado(n)</code> that returns <code>n * n</code>, and <code>suma_cuadrados(a, b)</code> that returns <code>cuadrado(a) + cuadrado(b)</code>. Print <code>suma_cuadrados(3, 4)</code>.'),
    code: 'func cuadrado(n):\n    return n * n\nfunc suma_cuadrados(a, b):\n    return cuadrado(a) + cuadrado(b)\nprint(suma_cuadrados(3, 4))' }) },
  { id: 'funciones-4', difficulty: 'dificil', title: L('Factorial recursivo', 'Recursive factorial'), build: () => ({
    prompt: L('Crea una función recursiva <code>factorial(n)</code> (caso base: <code>n <= 1</code> retorna 1). Imprime <code>factorial(6)</code>.', 'Create a recursive function <code>factorial(n)</code> (base case: <code>n <= 1</code> returns 1). Print <code>factorial(6)</code>.'),
    code: 'func factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\nprint(factorial(6))' }) },
  { id: 'funciones-8', difficulty: 'dificil', title: L('Fibonacci recursivo', 'Recursive Fibonacci'), build: () => ({
    prompt: L('Crea <code>fib(n)</code> recursiva (caso base <code>n <= 1</code> retorna <code>n</code>). Imprime <code>fib(7)</code>.', 'Create a recursive <code>fib(n)</code> (base case <code>n <= 1</code> returns <code>n</code>). Print <code>fib(7)</code>.'),
    code: 'func fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\nprint(fib(7))' }) },

  // ---- new facil (7) ----
  { id: 'funciones-11', difficulty: 'facil', title: L('Resta de dos números', 'Subtracting two numbers'), build: () => {
    const a = randInt(10, 50), b = randInt(1, 9);
    return { prompt: L(`Crea <code>restar(a, b)</code> que retorne <code>a - b</code>. Imprime <code>restar(${a}, ${b})</code>.`, `Create <code>restar(a, b)</code> that returns <code>a - b</code>. Print <code>restar(${a}, ${b})</code>.`),
      code: `func restar(a, b):\n    return a - b\nprint(restar(${a}, ${b}))` };
  } },
  { id: 'funciones-12', difficulty: 'facil', title: L('Duplicar un número', 'Doubling a number'), build: () => {
    const n = randInt(1, 50);
    return { prompt: L(`Crea <code>doblar(n)</code> que retorne <code>n * 2</code>. Imprime <code>doblar(${n})</code>.`, `Create <code>doblar(n)</code> that returns <code>n * 2</code>. Print <code>doblar(${n})</code>.`),
      code: `func doblar(n):\n    return n * 2\nprint(doblar(${n}))` };
  } },
  { id: 'funciones-13', difficulty: 'facil', title: L('Función que imprime un saludo con edad', 'Function that prints a greeting with age'), build: () => {
    const nombre = pickRandom(['Ana', 'Kai', 'Sol']); const edad = randInt(5, 80);
    return { prompt: L(`Crea <code>presentar(nombre, edad)</code> que imprima <code>print(nombre, " tiene ", edad, " años")</code> (sin usar <code>return</code>). Llama <code>presentar("${nombre}", ${edad})</code>.`, `Create <code>presentar(nombre, edad)</code> that prints <code>print(nombre, " tiene ", edad, " años")</code> (without using <code>return</code>). Call <code>presentar("${nombre}", ${edad})</code>.`),
      code: `func presentar(nombre, edad):\n    print(nombre, " tiene ", edad, " años")\npresentar("${nombre}", ${edad})` };
  } },
  { id: 'funciones-14', difficulty: 'facil', title: L('Función sin parámetros', 'Function without parameters'), build: () => {
    const msg = pickRandom(['¡Bienvenido!', '¡Buena suerte!', '¡A jugar!']);
    return { prompt: L(`Crea <code>mensaje()</code> (sin parámetros) que retorne <code>"${msg}"</code>. Imprime <code>mensaje()</code>.`, `Create <code>mensaje()</code> (no parameters) that returns <code>"${msg}"</code>. Print <code>mensaje()</code>.`),
      code: `func mensaje():\n    return "${msg}"\nprint(mensaje())` };
  } },
  { id: 'funciones-15', difficulty: 'facil', title: L('Es negativo', 'Is negative'), build: () => {
    const n = randInt(-20, 20);
    return { prompt: L(`Crea <code>es_negativo(n)</code> que retorne <code>n < 0</code>. Imprime <code>es_negativo(${n})</code>.`, `Create <code>es_negativo(n)</code> that returns <code>n < 0</code>. Print <code>es_negativo(${n})</code>.`),
      code: `func es_negativo(n):\n    return n < 0\nprint(es_negativo(${n}))` };
  } },
  { id: 'funciones-16', difficulty: 'facil', title: L('Parámetro con valor por defecto', 'Parameter with a default value'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea <code>incrementar(n, cantidad = 1)</code> que retorne <code>n + cantidad</code>. Imprime <code>incrementar(${n})</code> (sin pasar el segundo argumento, para usar el valor por defecto).`, `Create <code>incrementar(n, cantidad = 1)</code> that returns <code>n + cantidad</code>. Print <code>incrementar(${n})</code> (without passing the second argument, so the default value is used).`),
      code: `func incrementar(n, cantidad = 1):\n    return n + cantidad\nprint(incrementar(${n}))` };
  } },
  { id: 'funciones-17', difficulty: 'facil', title: L('Concatenar dos textos', 'Concatenating two strings'), build: () => {
    const a = pickRandom(['Hola', 'Buenas', 'Saludos']); const b = pickRandom(['mundo', 'amigo', 'gente']);
    return { prompt: L(`Crea <code>unir(a, b)</code> que retorne <code>a + " " + b</code>. Imprime <code>unir("${a}", "${b}")</code>.`, `Create <code>unir(a, b)</code> that returns <code>a + " " + b</code>. Print <code>unir("${a}", "${b}")</code>.`),
      code: `func unir(a, b):\n    return a + " " + b\nprint(unir("${a}", "${b}"))` };
  } },

  // ---- new medio (5) ----
  { id: 'funciones-18', difficulty: 'medio', title: L('Contar elementos que cumplen condición', 'Counting elements that meet a condition'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    const umbral = randInt(5, 25);
    return { prompt: L(`Crea <code>contar_mayores(lista, umbral)</code> que recorra <code>lista</code> con <code>for</code> y retorne cuántos valores son mayores que <code>umbral</code>. Imprime <code>contar_mayores([${arr.join(', ')}], ${umbral})</code>.`, `Create <code>contar_mayores(lista, umbral)</code> that loops over <code>lista</code> with <code>for</code> and returns how many values are greater than <code>umbral</code>. Print <code>contar_mayores([${arr.join(', ')}], ${umbral})</code>.`),
      code: `func contar_mayores(lista, umbral):\n    var total = 0\n    for v in lista:\n        if v > umbral:\n            total += 1\n    return total\nprint(contar_mayores([${arr.join(', ')}], ${umbral}))` };
  } },
  { id: 'funciones-19', difficulty: 'medio', title: L('Función con tipo de retorno', 'Function with a return type'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea <code>func triplicar(n: int) -> int:</code> que retorne <code>n * 3</code>. Imprime <code>triplicar(${n})</code>.`, `Create <code>func triplicar(n: int) -> int:</code> that returns <code>n * 3</code>. Print <code>triplicar(${n})</code>.`),
      code: `func triplicar(n: int) -> int:\n    return n * 3\nprint(triplicar(${n}))` };
  } },
  { id: 'funciones-20', difficulty: 'medio', title: L('Función que retorna un array', 'Function that returns an array'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Crea <code>rango_cuadrados(n)</code> que use un <code>for</code> con <code>range(1, n + 1)</code> para construir y retornar un array con los cuadrados de 1 a <code>n</code>. Imprime <code>rango_cuadrados(${n})</code>.`, `Create <code>rango_cuadrados(n)</code> that uses a <code>for</code> with <code>range(1, n + 1)</code> to build and return an array with the squares from 1 to <code>n</code>. Print <code>rango_cuadrados(${n})</code>.`),
      code: `func rango_cuadrados(n):\n    var resultado = []\n    for i in range(1, n + 1):\n        resultado.append(i * i)\n    return resultado\nprint(rango_cuadrados(${n}))` };
  } },
  { id: 'funciones-21', difficulty: 'medio', title: L('Función booleana con and', 'Boolean function with and'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Crea <code>es_multiplo_ambos(n)</code> que retorne <code>true</code> si <code>n</code> es múltiplo de 2 y de 3 a la vez. Imprime <code>es_multiplo_ambos(${n})</code>.`, `Create <code>es_multiplo_ambos(n)</code> that returns <code>true</code> if <code>n</code> is a multiple of both 2 and 3 at the same time. Print <code>es_multiplo_ambos(${n})</code>.`),
      code: `func es_multiplo_ambos(n):\n    return n % 2 == 0 and n % 3 == 0\nprint(es_multiplo_ambos(${n}))` };
  } },
  { id: 'funciones-22', difficulty: 'medio', title: L('Función con múltiples returns', 'Function with multiple returns'), build: () => {
    const n = randInt(-10, 100);
    return { prompt: L(`Crea <code>clasificar(n)</code> que retorne <code>"negativo"</code> si <code>n < 0</code>, <code>"cero"</code> si <code>n == 0</code>, o <code>"positivo"</code> si no (usando varios <code>if/elif/else</code> con <code>return</code>). Imprime <code>clasificar(${n})</code>.`, `Create <code>clasificar(n)</code> that returns <code>"negativo"</code> if <code>n < 0</code>, <code>"cero"</code> if <code>n == 0</code>, or <code>"positivo"</code> otherwise (using several <code>if/elif/else</code> with <code>return</code>). Print <code>clasificar(${n})</code>.`),
      code: `func clasificar(n):\n    if n < 0:\n        return "negativo"\n    elif n == 0:\n        return "cero"\n    else:\n        return "positivo"\nprint(clasificar(${n}))` };
  } },

  // ---- new dificil (8) ----
  { id: 'funciones-23', difficulty: 'dificil', title: L('Suma de dígitos recursiva', 'Recursive sum of digits'), build: () => {
    const n = randInt(10, 999);
    return { prompt: L(`Crea <code>suma_digitos(n)</code> recursiva: caso base <code>n < 10</code> retorna <code>n</code>; si no, retorna <code>n % 10 + suma_digitos(n / 10)</code> (recuerda que <code>/</code> entre enteros trunca). Imprime <code>suma_digitos(${n})</code>.`, `Create a recursive <code>suma_digitos(n)</code>: base case <code>n < 10</code> returns <code>n</code>; otherwise, return <code>n % 10 + suma_digitos(n / 10)</code> (remember that <code>/</code> between integers truncates). Print <code>suma_digitos(${n})</code>.`),
      code: `func suma_digitos(n):\n    if n < 10:\n        return n\n    return n % 10 + suma_digitos(n / 10)\nprint(suma_digitos(${n}))` };
  } },
  { id: 'funciones-24', difficulty: 'dificil', title: L('Potencia recursiva', 'Recursive power'), build: () => {
    const base = randInt(2, 5), exp = randInt(2, 6);
    return { prompt: L(`Crea <code>potencia(base, exp)</code> recursiva: caso base <code>exp == 0</code> retorna 1; si no, retorna <code>base * potencia(base, exp - 1)</code>. Imprime <code>potencia(${base}, ${exp})</code>.`, `Create a recursive <code>potencia(base, exp)</code>: base case <code>exp == 0</code> returns 1; otherwise, return <code>base * potencia(base, exp - 1)</code>. Print <code>potencia(${base}, ${exp})</code>.`),
      code: `func potencia(base, exp):\n    if exp == 0:\n        return 1\n    return base * potencia(base, exp - 1)\nprint(potencia(${base}, ${exp}))` };
  } },
  { id: 'funciones-25', difficulty: 'dificil', title: L('Función que modifica un array recibido', 'Function that modifies a received array'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Crea <code>agregar_bonus(lista)</code> que use <code>.append(100)</code> sobre <code>lista</code> (sin retornar nada). Crea <code>numeros = [${arr.join(', ')}]</code>, llama <code>agregar_bonus(numeros)</code>, e imprime <code>numeros</code> (los arrays se pasan por referencia).`, `Create <code>agregar_bonus(lista)</code> that uses <code>.append(100)</code> on <code>lista</code> (returning nothing). Create <code>numeros = [${arr.join(', ')}]</code>, call <code>agregar_bonus(numeros)</code>, and print <code>numeros</code> (arrays are passed by reference).`),
      code: `func agregar_bonus(lista):\n    lista.append(100)\nvar numeros = [${arr.join(', ')}]\nagregar_bonus(numeros)\nprint(numeros)` };
  } },
  { id: 'funciones-26', difficulty: 'dificil', title: L('Máximo común divisor recursivo', 'Recursive greatest common divisor'), build: () => {
    const a = randInt(12, 60), b = randInt(4, 30);
    return { prompt: L(`Crea <code>mcd(a, b)</code> recursiva: caso base <code>b == 0</code> retorna <code>a</code>; si no, retorna <code>mcd(b, a % b)</code>. Imprime <code>mcd(${a}, ${b})</code>.`, `Create a recursive <code>mcd(a, b)</code>: base case <code>b == 0</code> returns <code>a</code>; otherwise, return <code>mcd(b, a % b)</code>. Print <code>mcd(${a}, ${b})</code>.`),
      code: `func mcd(a, b):\n    if b == 0:\n        return a\n    return mcd(b, a % b)\nprint(mcd(${a}, ${b}))` };
  } },
  { id: 'funciones-27', difficulty: 'dificil', title: L('Función con parámetros por defecto combinados', 'Function with combined default parameters'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea <code>calcular(n, multiplicador = 2, extra = 0)</code> que retorne <code>n * multiplicador + extra</code>. Imprime <code>calcular(${n})</code>, luego <code>calcular(${n}, 3)</code>, cada uno en su propia línea.`, `Create <code>calcular(n, multiplicador = 2, extra = 0)</code> that returns <code>n * multiplicador + extra</code>. Print <code>calcular(${n})</code>, then <code>calcular(${n}, 3)</code>, each on its own line.`),
      code: `func calcular(n, multiplicador = 2, extra = 0):\n    return n * multiplicador + extra\nprint(calcular(${n}))\nprint(calcular(${n}, 3))` };
  } },
  { id: 'funciones-28', difficulty: 'dificil', title: L('Función que usa map', 'Function that uses map'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 10));
    return { prompt: L(`Crea <code>cuadrado(n)</code> que retorne <code>n * n</code>. Crea <code>numeros = [${arr.join(', ')}]</code> e imprime <code>numeros.map(cuadrado)</code>.`, `Create <code>cuadrado(n)</code> that returns <code>n * n</code>. Create <code>numeros = [${arr.join(', ')}]</code> and print <code>numeros.map(cuadrado)</code>.`),
      code: `func cuadrado(n):\n    return n * n\nvar numeros = [${arr.join(', ')}]\nprint(numeros.map(cuadrado))` };
  } },
  { id: 'funciones-29', difficulty: 'dificil', title: L('Función con match interno', 'Function with an inner match'), build: () => {
    const n = randInt(1, 4);
    return { prompt: L(`Crea <code>nombre_dia(n)</code> que use <code>match n:</code> con casos <code>1:</code>, <code>2:</code>, <code>3:</code> retornando <code>"Lunes"</code>, <code>"Martes"</code>, <code>"Miércoles"</code>, y <code>_:</code> retornando <code>"Otro día"</code>. Imprime <code>nombre_dia(${n})</code>.`, `Create <code>nombre_dia(n)</code> that uses <code>match n:</code> with cases <code>1:</code>, <code>2:</code>, <code>3:</code> returning <code>"Lunes"</code>, <code>"Martes"</code>, <code>"Miércoles"</code>, and <code>_:</code> returning <code>"Otro día"</code>. Print <code>nombre_dia(${n})</code>.`),
      code: `func nombre_dia(n):\n    match n:\n        1:\n            return "Lunes"\n        2:\n            return "Martes"\n        3:\n            return "Miércoles"\n        _:\n            return "Otro día"\nprint(nombre_dia(${n}))` };
  } },
  { id: 'funciones-30', difficulty: 'dificil', title: L('Filtrar con una función auxiliar', 'Filtering with a helper function'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Crea <code>es_positivo(n)</code> que retorne <code>n > 0</code>. Crea <code>numeros = [${arr.join(', ')}]</code> e imprime <code>numeros.filter(es_positivo)</code>.`, `Create <code>es_positivo(n)</code> that returns <code>n > 0</code>. Create <code>numeros = [${arr.join(', ')}]</code> and print <code>numeros.filter(es_positivo)</code>.`),
      code: `func es_positivo(n):\n    return n > 0\nvar numeros = [${arr.join(', ')}]\nprint(numeros.filter(es_positivo))` };
  } },

  // ---- new experto (10) ----
  { id: 'funciones-31', difficulty: 'experto', title: L('Reduce con función personalizada', 'Reduce with a custom function'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 10));
    return { prompt: L(`Crea <code>multiplicar(a, b)</code> que retorne <code>a * b</code>. Crea <code>numeros = [${arr.join(', ')}]</code> e imprime <code>numeros.reduce(multiplicar)</code> (el producto de todos).`, `Create <code>multiplicar(a, b)</code> that returns <code>a * b</code>. Create <code>numeros = [${arr.join(', ')}]</code> and print <code>numeros.reduce(multiplicar)</code> (the product of all of them).`),
      code: `func multiplicar(a, b):\n    return a * b\nvar numeros = [${arr.join(', ')}]\nprint(numeros.reduce(multiplicar))` };
  } },
  { id: 'funciones-32', difficulty: 'experto', title: L('Función recursiva que cuenta ocurrencias', 'Recursive function that counts occurrences'), build: () => {
    const n = randInt(8, 20);
    return { prompt: L(`Crea <code>contar_pares(n)</code> recursiva: caso base <code>n <= 0</code> retorna 0; si no, retorna <code>(1 if n % 2 == 0 else 0) + contar_pares(n - 1)</code>. Imprime <code>contar_pares(${n})</code> (cuenta pares entre 1 y n).`, `Create a recursive <code>contar_pares(n)</code>: base case <code>n <= 0</code> returns 0; otherwise, return <code>(1 if n % 2 == 0 else 0) + contar_pares(n - 1)</code>. Print <code>contar_pares(${n})</code> (counts the even numbers between 1 and n).`),
      code: `func contar_pares(n):\n    if n <= 0:\n        return 0\n    return (1 if n % 2 == 0 else 0) + contar_pares(n - 1)\nprint(contar_pares(${n}))` };
  } },
  { id: 'funciones-33', difficulty: 'experto', title: L('Función que retorna un diccionario', 'Function that returns a dictionary'), build: () => {
    const nombre = pickRandom(['Kai', 'Ana', 'Sol']); const vida = randInt(50, 100);
    return { prompt: L(`Crea <code>crear_jugador(nombre, vida)</code> que retorne <code>{"nombre": nombre, "vida": vida}</code>. Crea <code>j = crear_jugador("${nombre}", ${vida})</code>. Imprime <code>j["nombre"]</code>.`, `Create <code>crear_jugador(nombre, vida)</code> that returns <code>{"nombre": nombre, "vida": vida}</code>. Create <code>j = crear_jugador("${nombre}", ${vida})</code>. Print <code>j["nombre"]</code>.`),
      code: `func crear_jugador(nombre, vida):\n    return {"nombre": nombre, "vida": vida}\nvar j = crear_jugador("${nombre}", ${vida})\nprint(j["nombre"])` };
  } },
  { id: 'funciones-34', difficulty: 'experto', title: L('Función con enum como parámetro', 'Function with an enum as a parameter'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea <code>enum Color { ROJO, VERDE, AZUL }</code>. Crea <code>nombre_color(c)</code> que use <code>match c:</code> con casos <code>Color.ROJO:</code>, <code>Color.VERDE:</code>, <code>Color.AZUL:</code> retornando <code>"Rojo"</code>, <code>"Verde"</code>, <code>"Azul"</code>. Imprime <code>nombre_color(${idx})</code>.`, `Create <code>enum Color { ROJO, VERDE, AZUL }</code>. Create <code>nombre_color(c)</code> that uses <code>match c:</code> with cases <code>Color.ROJO:</code>, <code>Color.VERDE:</code>, <code>Color.AZUL:</code> returning <code>"Rojo"</code>, <code>"Verde"</code>, <code>"Azul"</code>. Print <code>nombre_color(${idx})</code>.`),
      code: `enum Color { ROJO, VERDE, AZUL }\nfunc nombre_color(c):\n    match c:\n        Color.ROJO:\n            return "Rojo"\n        Color.VERDE:\n            return "Verde"\n        Color.AZUL:\n            return "Azul"\nprint(nombre_color(${idx}))` };
  } },
  { id: 'funciones-35', difficulty: 'experto', title: L('Dos funciones recursivas mutuas simuladas', 'Two simulated mutually recursive functions'), build: () => {
    const n = randInt(1, 15);
    return { prompt: L(`Crea <code>es_par(n)</code> que retorne <code>true</code> si <code>n == 0</code>, o si no <code>es_impar(n - 1)</code>; y <code>es_impar(n)</code> que retorne <code>false</code> si <code>n == 0</code>, o si no <code>es_par(n - 1)</code>. Imprime <code>es_par(${n})</code>.`, `Create <code>es_par(n)</code> that returns <code>true</code> if <code>n == 0</code>, otherwise <code>es_impar(n - 1)</code>; and <code>es_impar(n)</code> that returns <code>false</code> if <code>n == 0</code>, otherwise <code>es_par(n - 1)</code>. Print <code>es_par(${n})</code>.`),
      code: `func es_par(n):\n    if n == 0:\n        return true\n    return es_impar(n - 1)\nfunc es_impar(n):\n    if n == 0:\n        return false\n    return es_par(n - 1)\nprint(es_par(${n}))` };
  } },
  { id: 'funciones-36', difficulty: 'experto', title: L('Aplicar una función dos veces con map', 'Applying a function twice with map'), build: () => {
    const n = randInt(2, 12);
    return { prompt: L(`Crea <code>doblar(n)</code> que retorne <code>n * 2</code>. Crea <code>numeros = [${n}]</code> e imprime <code>numeros.map(doblar).map(doblar)</code> (aplica <code>doblar</code> dos veces seguidas sobre el array).`, `Create <code>doblar(n)</code> that returns <code>n * 2</code>. Create <code>numeros = [${n}]</code> and print <code>numeros.map(doblar).map(doblar)</code> (applies <code>doblar</code> twice in a row on the array).`),
      code: `func doblar(n):\n    return n * 2\nvar numeros = [${n}]\nprint(numeros.map(doblar).map(doblar))` };
  } },
  { id: 'funciones-37', difficulty: 'experto', title: L('Función con array de arrays', 'Function with an array of arrays'), build: () => {
    const filas = randInt(2, 3), cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea <code>sumar_matriz(matriz)</code> que recorra con dos <code>for</code> anidados (fila, luego valor) y retorne la suma total. Imprime <code>sumar_matriz(${matrizStr})</code>.`, `Create <code>sumar_matriz(matriz)</code> that loops with two nested <code>for</code> loops (row, then value) and returns the total sum. Print <code>sumar_matriz(${matrizStr})</code>.`),
      code: `func sumar_matriz(matriz):\n    var total = 0\n    for fila in matriz:\n        for valor in fila:\n            total += valor\n    return total\nprint(sumar_matriz(${matrizStr}))` };
  } },
  { id: 'funciones-38', difficulty: 'experto', title: L('Función validadora con múltiples condiciones', 'Validator function with multiple conditions'), build: () => {
    const edad = randInt(1, 90); const tieneCarnet = pickRandom([true, false]);
    return { prompt: L(`Crea <code>puede_conducir(edad, tiene_carnet)</code> que retorne <code>edad >= 18 and tiene_carnet</code>. Imprime <code>puede_conducir(${edad}, ${tieneCarnet})</code>.`, `Create <code>puede_conducir(edad, tiene_carnet)</code> that returns <code>edad >= 18 and tiene_carnet</code>. Print <code>puede_conducir(${edad}, ${tieneCarnet})</code>.`),
      code: `func puede_conducir(edad, tiene_carnet):\n    return edad >= 18 and tiene_carnet\nprint(puede_conducir(${edad}, ${tieneCarnet}))` };
  } },
  { id: 'funciones-39', difficulty: 'experto', title: L('Función que cuenta con acumulador y condición doble', 'Function that counts with an accumulator and a double condition'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-20, 20));
    return { prompt: L(`Crea <code>contar_en_rango(lista, min, max)</code> que retorne cuántos elementos de <code>lista</code> están entre <code>min</code> y <code>max</code> (inclusive). Imprime <code>contar_en_rango([${arr.join(', ')}], -5, 5)</code>.`, `Create <code>contar_en_rango(lista, min, max)</code> that returns how many elements of <code>lista</code> are between <code>min</code> and <code>max</code> (inclusive). Print <code>contar_en_rango([${arr.join(', ')}], -5, 5)</code>.`),
      code: `func contar_en_rango(lista, min, max):\n    var total = 0\n    for v in lista:\n        if v >= min and v <= max:\n            total += 1\n    return total\nprint(contar_en_rango([${arr.join(', ')}], -5, 5))` };
  } },
  { id: 'funciones-40', difficulty: 'experto', title: L('Función con señal interna', 'Function with an internal signal'), build: () => {
    const vida = randInt(1, 15); const dano = randInt(10, 30);
    return { prompt: L(`Crea <code>signal murio</code>, <code>func on_murio():</code> que imprima <code>"Fin del juego"</code> (conéctala a <code>murio</code>), y <code>recibir_dano(vida, cantidad)</code> que retorne <code>vida - cantidad</code>. Crea <code>vida = ${vida}</code>, calcula <code>vida = recibir_dano(vida, ${dano})</code>, y si <code>vida <= 0</code>, emite <code>murio</code>.`, `Create <code>signal murio</code>, <code>func on_murio():</code> that prints <code>"Fin del juego"</code> (connect it to <code>murio</code>), and <code>recibir_dano(vida, cantidad)</code> that returns <code>vida - cantidad</code>. Create <code>vida = ${vida}</code>, compute <code>vida = recibir_dano(vida, ${dano})</code>, and if <code>vida <= 0</code>, emit <code>murio</code>.`),
      code: `signal murio\nfunc on_murio():\n    print("Fin del juego")\nmurio.connect(on_murio)\nfunc recibir_dano(vida, cantidad):\n    return vida - cantidad\nvar vida = ${vida}\nvida = recibir_dano(vida, ${dano})\nif vida <= 0:\n    murio.emit()` };
  } },

  // ---- new maestro (10) ----
  { id: 'funciones-41', difficulty: 'maestro', title: L('Memoización simulada con diccionario', 'Simulated memoization with a dictionary'), build: () => {
    const n = randInt(5, 10);
    return { prompt: L(`Crea <code>cache = {}</code> y <code>fib(n)</code> recursiva que primero revise si <code>cache.has(n)</code> (retornando <code>cache[n]</code> si existe); si no, calcule el resultado con la recursión clásica de Fibonacci (caso base <code>n <= 1</code> retorna <code>n</code>), lo guarde en <code>cache[n]</code>, y lo retorne. Imprime <code>fib(${n})</code>.`, `Create <code>cache = {}</code> and a recursive <code>fib(n)</code> that first checks whether <code>cache.has(n)</code> (returning <code>cache[n]</code> if it exists); otherwise, it computes the result with the classic Fibonacci recursion (base case <code>n <= 1</code> returns <code>n</code>), stores it in <code>cache[n]</code>, and returns it. Print <code>fib(${n})</code>.`),
      code: `var cache = {}\nfunc fib(n):\n    if cache.has(n):\n        return cache[n]\n    if n <= 1:\n        return n\n    var resultado = fib(n - 1) + fib(n - 2)\n    cache[n] = resultado\n    return resultado\nprint(fib(${n}))` };
  } },
  { id: 'funciones-42', difficulty: 'maestro', title: L('Función que retorna una función (Callable)', 'Function that returns a function (Callable)'), build: () => {
    const n = randInt(1, 10);
    return { prompt: L(`Crea <code>doblar(n)</code> que retorne <code>n * 2</code>, y <code>obtener_operacion()</code> que retorne <code>doblar</code> (el nombre de la función, sin paréntesis). Crea <code>op = obtener_operacion()</code> y un array <code>numeros = [${n}]</code>. Imprime <code>numeros.map(op)</code>.`, `Create <code>doblar(n)</code> that returns <code>n * 2</code>, and <code>obtener_operacion()</code> that returns <code>doblar</code> (the function name, without parentheses). Create <code>op = obtener_operacion()</code> and an array <code>numeros = [${n}]</code>. Print <code>numeros.map(op)</code>.`),
      code: `func doblar(n):\n    return n * 2\nfunc obtener_operacion():\n    return doblar\nvar op = obtener_operacion()\nvar numeros = [${n}]\nprint(numeros.map(op))` };
  } },
  { id: 'funciones-43', difficulty: 'maestro', title: L('Ordenar manualmente con función auxiliar', 'Sorting manually with a helper function'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 50));
    return { prompt: L(`Crea <code>encontrar_min(lista)</code> que recorra <code>lista</code> con <code>for</code> y retorne el valor mínimo (sin usar <code>min()</code> ni <code>.sort()</code>, hazlo manualmente comparando). Imprime <code>encontrar_min([${arr.join(', ')}])</code>.`, `Create <code>encontrar_min(lista)</code> that loops over <code>lista</code> with <code>for</code> and returns the minimum value (without using <code>min()</code> or <code>.sort()</code>, do it manually by comparing). Print <code>encontrar_min([${arr.join(', ')}])</code>.`),
      code: `func encontrar_min(lista):\n    var minimo = lista[0]\n    for v in lista:\n        if v < minimo:\n            minimo = v\n    return minimo\nprint(encontrar_min([${arr.join(', ')}]))` };
  } },
  { id: 'funciones-44', difficulty: 'maestro', title: L('Función con clase y método combinados', 'Function with a class and method combined'), build: () => {
    const ancho = randInt(2, 10), alto = randInt(2, 10);
    return { prompt: L(`Crea <code>class Rectangulo:</code> con <code>var ancho</code> y <code>var alto</code> definidos en <code>_init(a, h)</code>, y un método <code>area():</code> que retorne <code>self.ancho * self.alto</code>. Crea una función <code>describir(r)</code> que retorne <code>"Área: " + str(r.area())</code>. Instancia <code>rect = Rectangulo.new(${ancho}, ${alto})</code> e imprime <code>describir(rect)</code>.`, `Create <code>class Rectangulo:</code> with <code>var ancho</code> and <code>var alto</code> defined in <code>_init(a, h)</code>, and a method <code>area():</code> that returns <code>self.ancho * self.alto</code>. Create a function <code>describir(r)</code> that returns <code>"Área: " + str(r.area())</code>. Instantiate <code>rect = Rectangulo.new(${ancho}, ${alto})</code> and print <code>describir(rect)</code>.`),
      code: `class Rectangulo:\n    var ancho\n    var alto\n    func _init(a, h):\n        self.ancho = a\n        self.alto = h\n    func area():\n        return self.ancho * self.alto\nfunc describir(r):\n    return "Área: " + str(r.area())\nvar rect = Rectangulo.new(${ancho}, ${alto})\nprint(describir(rect))` };
  } },
  { id: 'funciones-45', difficulty: 'maestro', title: L('Recursión con dos parámetros acumuladores', 'Recursion with two accumulator parameters'), build: () => {
    const n = randInt(3, 8);
    return { prompt: L(`Crea <code>suma_hasta(n, acumulado = 0)</code> recursiva: caso base <code>n == 0</code> retorna <code>acumulado</code>; si no, retorna <code>suma_hasta(n - 1, acumulado + n)</code>. Imprime <code>suma_hasta(${n})</code>.`, `Create a recursive <code>suma_hasta(n, acumulado = 0)</code>: base case <code>n == 0</code> returns <code>acumulado</code>; otherwise, return <code>suma_hasta(n - 1, acumulado + n)</code>. Print <code>suma_hasta(${n})</code>.`),
      code: `func suma_hasta(n, acumulado = 0):\n    if n == 0:\n        return acumulado\n    return suma_hasta(n - 1, acumulado + n)\nprint(suma_hasta(${n}))` };
  } },
  { id: 'funciones-46', difficulty: 'maestro', title: L('Pipeline de funciones con map y filter', 'Function pipeline with map and filter'), build: () => {
    const n = randInt(5, 7);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Crea <code>es_positivo(n)</code> que retorne <code>n > 0</code>, y <code>cuadrado(n)</code> que retorne <code>n * n</code>. Crea <code>numeros = [${arr.join(', ')}]</code>. Imprime <code>numeros.filter(es_positivo).map(cuadrado)</code>.`, `Create <code>es_positivo(n)</code> that returns <code>n > 0</code>, and <code>cuadrado(n)</code> that returns <code>n * n</code>. Create <code>numeros = [${arr.join(', ')}]</code>. Print <code>numeros.filter(es_positivo).map(cuadrado)</code>.`),
      code: `func es_positivo(n):\n    return n > 0\nfunc cuadrado(n):\n    return n * n\nvar numeros = [${arr.join(', ')}]\nprint(numeros.filter(es_positivo).map(cuadrado))` };
  } },
  { id: 'funciones-47', difficulty: 'maestro', title: L('Torres de Hanoi (contar movimientos)', 'Towers of Hanoi (counting moves)'), build: () => {
    const n = randInt(3, 6);
    return { prompt: L(`Crea <code>hanoi(n)</code> recursiva que retorne el número mínimo de movimientos para resolver la Torre de Hanoi con <code>n</code> discos: caso base <code>n == 0</code> retorna 0; si no, retorna <code>2 * hanoi(n - 1) + 1</code>. Imprime <code>hanoi(${n})</code>.`, `Create a recursive <code>hanoi(n)</code> that returns the minimum number of moves to solve the Tower of Hanoi with <code>n</code> disks: base case <code>n == 0</code> returns 0; otherwise, return <code>2 * hanoi(n - 1) + 1</code>. Print <code>hanoi(${n})</code>.`),
      code: `func hanoi(n):\n    if n == 0:\n        return 0\n    return 2 * hanoi(n - 1) + 1\nprint(hanoi(${n}))` };
  } },
  { id: 'funciones-48', difficulty: 'maestro', title: L('Validación en cadena con early return', 'Chained validation with early return'), build: () => {
    const nombre = pickRandom(['', 'Ana', 'Kai']); const edad = randInt(-5, 90);
    return { prompt: L(`Crea <code>validar(nombre, edad)</code> que retorne <code>"Nombre vacío"</code> si <code>not nombre</code>, <code>"Edad inválida"</code> si <code>edad < 0 or edad > 120</code>, o <code>"Válido"</code> si ambos pasan (usando <code>return</code> temprano en cada caso). Imprime <code>validar("${nombre}", ${edad})</code>.`, `Create <code>validar(nombre, edad)</code> that returns <code>"Nombre vacío"</code> if <code>not nombre</code>, <code>"Edad inválida"</code> if <code>edad < 0 or edad > 120</code>, or <code>"Válido"</code> if both pass (using an early <code>return</code> in each case). Print <code>validar("${nombre}", ${edad})</code>.`),
      code: `func validar(nombre, edad):\n    if not nombre:\n        return "Nombre vacío"\n    if edad < 0 or edad > 120:\n        return "Edad inválida"\n    return "Válido"\nprint(validar("${nombre}", ${edad}))` };
  } },
  { id: 'funciones-49', difficulty: 'maestro', title: L('Función que construye y usa una clase', 'Function that builds and uses a class'), build: () => {
    const n = randInt(3, 5);
    const nombres = ['Ana', 'Kai', 'Sol', 'Leo', 'Mia'].slice(0, n);
    return { prompt: L(`Crea <code>class Jugador:</code> con <code>var nombre = ""</code> definido en <code>_init(n):</code> como <code>self.nombre = n</code>. Crea <code>crear_equipo(nombres)</code> que recorra <code>nombres</code> con <code>for</code> y retorne un array de instancias <code>Jugador.new(n)</code>. Crea <code>equipo = crear_equipo([${nombres.map(n => `"${n}"`).join(', ')}])</code>. Imprime <code>equipo.size()</code>.`, `Create <code>class Jugador:</code> with <code>var nombre = ""</code> set in <code>_init(n):</code> as <code>self.nombre = n</code>. Create <code>crear_equipo(nombres)</code> that loops over <code>nombres</code> with <code>for</code> and returns an array of <code>Jugador.new(n)</code> instances. Create <code>equipo = crear_equipo([${nombres.map(n => `"${n}"`).join(', ')}])</code>. Print <code>equipo.size()</code>.`),
      code: `class Jugador:\n    var nombre = ""\n    func _init(n):\n        self.nombre = n\nfunc crear_equipo(nombres):\n    var equipo = []\n    for n in nombres:\n        equipo.append(Jugador.new(n))\n    return equipo\nvar equipo = crear_equipo([${nombres.map(n => `"${n}"`).join(', ')}])\nprint(equipo.size())` };
  } },
  { id: 'funciones-50', difficulty: 'maestro', title: L('Combinación de recursión, match y acumulador', 'Combining recursion, match and an accumulator'), build: () => {
    const n = randInt(4, 8);
    return { prompt: L(`Crea <code>clasificar_todos(n)</code> recursiva: caso base <code>n == 0</code> retorna <code>""</code>; si no, usa <code>match n % 3:</code> con casos <code>0:</code> retornando <code>"Fizz " + clasificar_todos(n - 1)</code> y <code>_:</code> retornando <code>str(n) + " " + clasificar_todos(n - 1)</code>. Imprime <code>clasificar_todos(${n})</code>.`, `Create a recursive <code>clasificar_todos(n)</code>: base case <code>n == 0</code> returns <code>""</code>; otherwise, use <code>match n % 3:</code> with cases <code>0:</code> returning <code>"Fizz " + clasificar_todos(n - 1)</code> and <code>_:</code> returning <code>str(n) + " " + clasificar_todos(n - 1)</code>. Print <code>clasificar_todos(${n})</code>.`),
      code: `func clasificar_todos(n):\n    if n == 0:\n        return ""\n    match n % 3:\n        0:\n            return "Fizz " + clasificar_todos(n - 1)\n        _:\n            return str(n) + " " + clasificar_todos(n - 1)\nprint(clasificar_todos(${n}))` };
  } },
];

const arraysGenerators = [
  // ---- migrated originals ----
  { id: 'arrays-1', difficulty: 'facil', title: L('Crear e imprimir un array', 'Creating and printing an array'), build: () => ({
    prompt: L('Crea <code>frutas = ["manzana", "pera", "uva"]</code> e imprímelo directamente con <code>print(frutas)</code>.', 'Create <code>frutas = ["manzana", "pera", "uva"]</code> and print it directly with <code>print(frutas)</code>.'),
    code: 'var frutas = ["manzana", "pera", "uva"]\nprint(frutas)' }) },
  { id: 'arrays-2', difficulty: 'facil', title: L('Acceder por índice', 'Accessing by index'), build: () => ({
    prompt: L('Crea <code>numeros = [10, 20, 30, 40]</code>. Imprime el elemento en la posición 2 con <code>print(numeros[2])</code>.', 'Create <code>numeros = [10, 20, 30, 40]</code>. Print the element at position 2 with <code>print(numeros[2])</code>.'),
    code: 'var numeros = [10, 20, 30, 40]\nprint(numeros[2])' }) },
  { id: 'arrays-3', difficulty: 'facil', title: L('Agregar un elemento', 'Adding an element'), build: () => ({
    prompt: L('Crea <code>lista = [1, 2, 3]</code>. Agrégale el número 4 con <code>.append(4)</code> e imprime la lista.', 'Create <code>lista = [1, 2, 3]</code>. Add the number 4 to it with <code>.append(4)</code> and print the list.'),
    code: 'var lista = [1, 2, 3]\nlista.append(4)\nprint(lista)' }) },
  { id: 'arrays-5', difficulty: 'facil', title: L('Tamaño de un array', 'Size of an array'), build: () => ({
    prompt: L('Crea <code>colores = ["rojo", "verde", "azul", "amarillo"]</code>. Imprime <code>colores.size()</code>.', 'Create <code>colores = ["rojo", "verde", "azul", "amarillo"]</code>. Print <code>colores.size()</code>.'),
    code: 'var colores = ["rojo", "verde", "azul", "amarillo"]\nprint(colores.size())' }) },
  { id: 'arrays-6', difficulty: 'facil', title: L('Verificar si contiene un valor', 'Checking whether it contains a value'), build: () => ({
    prompt: L('Crea <code>numeros = [5, 10, 15]</code>. Imprime <code>numeros.has(10)</code>.', 'Create <code>numeros = [5, 10, 15]</code>. Print <code>numeros.has(10)</code>.'),
    code: 'var numeros = [5, 10, 15]\nprint(numeros.has(10))' }) },
  { id: 'arrays-7', difficulty: 'facil', title: L('Eliminar un elemento', 'Removing an element'), build: () => ({
    prompt: L('Crea <code>lista = [1, 2, 3, 4]</code>. Elimina el valor 3 con <code>.erase(3)</code> e imprime la lista.', 'Create <code>lista = [1, 2, 3, 4]</code>. Remove the value 3 with <code>.erase(3)</code> and print the list.'),
    code: 'var lista = [1, 2, 3, 4]\nlista.erase(3)\nprint(lista)' }) },
  { id: 'arrays-4', difficulty: 'medio', title: L('Sumar todos los elementos', 'Summing all the elements'), build: () => ({
    prompt: L('Crea <code>numeros = [4, 8, 15, 16, 23]</code> y <code>suma = 0</code>. Con un <code>for</code>, suma todos los elementos e imprime <code>suma</code>.', 'Create <code>numeros = [4, 8, 15, 16, 23]</code> and <code>suma = 0</code>. With a <code>for</code>, add up all the elements and print <code>suma</code>.'),
    code: 'var numeros = [4, 8, 15, 16, 23]\nvar suma = 0\nfor n in numeros:\n    suma += n\nprint(suma)' }) },
  { id: 'arrays-8', difficulty: 'medio', title: L('Invertir un array', 'Reversing an array'), build: () => ({
    prompt: L('Crea <code>lista = [1, 2, 3, 4, 5]</code>. Usa <code>.reverse()</code> para invertirla e imprímela.', 'Create <code>lista = [1, 2, 3, 4, 5]</code>. Use <code>.reverse()</code> to reverse it and print it.'),
    code: 'var lista = [1, 2, 3, 4, 5]\nlista.reverse()\nprint(lista)' }) },
  { id: 'arrays-9', difficulty: 'medio', title: L('Ordenar un array', 'Sorting an array'), build: () => ({
    prompt: L('Crea <code>numeros = [5, 2, 8, 1, 9]</code>. Usa <code>.sort()</code> para ordenarlo de menor a mayor e imprímelo.', 'Create <code>numeros = [5, 2, 8, 1, 9]</code>. Use <code>.sort()</code> to sort it from smallest to largest and print it.'),
    code: 'var numeros = [5, 2, 8, 1, 9]\nnumeros.sort()\nprint(numeros)' }) },
  { id: 'arrays-10', difficulty: 'dificil', title: L('Filtrar y transformar', 'Filter and transform'), build: () => ({
    prompt: L('Crea <code>numeros = [1, 2, 3, 4, 5, 6]</code>, una función <code>es_par(n)</code> que retorne <code>n % 2 == 0</code>, y una función <code>cuadrado(n)</code> que retorne <code>n * n</code>. Imprime <code>numeros.filter(es_par).map(cuadrado)</code>.', 'Create <code>numeros = [1, 2, 3, 4, 5, 6]</code>, a function <code>es_par(n)</code> that returns <code>n % 2 == 0</code>, and a function <code>cuadrado(n)</code> that returns <code>n * n</code>. Print <code>numeros.filter(es_par).map(cuadrado)</code>.'),
    code: 'var numeros = [1, 2, 3, 4, 5, 6]\nfunc es_par(n):\n    return n % 2 == 0\nfunc cuadrado(n):\n    return n * n\nprint(numeros.filter(es_par).map(cuadrado))' }) },

  // ---- new facil (4) ----
  { id: 'arrays-11', difficulty: 'facil', title: L('Primer elemento', 'First element'), build: () => {
    const arr = [pickRandom(['rojo', 'sol', 'gato']), pickRandom(['verde', 'luna', 'perro']), pickRandom(['azul', 'mar', 'pez'])];
    return { prompt: L(`Crea <code>lista = ["${arr[0]}", "${arr[1]}", "${arr[2]}"]</code>. Imprime el primer elemento con <code>print(lista[0])</code>.`, `Create <code>lista = ["${arr[0]}", "${arr[1]}", "${arr[2]}"]</code>. Print the first element with <code>print(lista[0])</code>.`),
      code: `var lista = ["${arr[0]}", "${arr[1]}", "${arr[2]}"]\nprint(lista[0])` };
  } },
  { id: 'arrays-12', difficulty: 'facil', title: L('Último elemento', 'Last element'), build: () => {
    const n = randInt(3, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 50));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code>. Imprime el último elemento con <code>print(numeros[numeros.size() - 1])</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code>. Print the last element with <code>print(numeros[numeros.size() - 1])</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nprint(numeros[numeros.size() - 1])` };
  } },
  { id: 'arrays-13', difficulty: 'facil', title: L('Array vacío y luego con elementos', 'Empty array, then with elements'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea <code>lista = []</code>. Agrega ${a} y luego ${b} con dos llamadas a <code>.append()</code>. Imprime <code>lista</code>.`, `Create <code>lista = []</code>. Add ${a} and then ${b} with two calls to <code>.append()</code>. Print <code>lista</code>.`),
      code: `var lista = []\nlista.append(${a})\nlista.append(${b})\nprint(lista)` };
  } },
  { id: 'arrays-14', difficulty: 'facil', title: L('Array vacío', 'Empty array'), build: () => {
    return { prompt: L(`Crea <code>lista = []</code>. Imprime <code>lista.size() == 0</code>.`, `Create <code>lista = []</code>. Print <code>lista.size() == 0</code>.`),
      code: `var lista = []\nprint(lista.size() == 0)` };
  } },

  // ---- new medio (7) ----
  { id: 'arrays-15', difficulty: 'medio', title: L('Promedio de un array', 'Average of an array'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code>. Usa un <code>for</code> para sumar todos los valores y luego imprime <code>suma / numeros.size()</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code>. Use a <code>for</code> to add up all the values and then print <code>suma / numeros.size()</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\nprint(suma / numeros.size())` };
  } },
  { id: 'arrays-16', difficulty: 'medio', title: L('Concatenar dos arrays', 'Concatenating two arrays'), build: () => {
    const a = [randInt(1, 20), randInt(1, 20)];
    const b = [randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Crea <code>a = [${a.join(', ')}]</code> y <code>b = [${b.join(', ')}]</code>. Imprime <code>a + b</code>.`, `Create <code>a = [${a.join(', ')}]</code> and <code>b = [${b.join(', ')}]</code>. Print <code>a + b</code>.`),
      code: `var a = [${a.join(', ')}]\nvar b = [${b.join(', ')}]\nprint(a + b)` };
  } },
  { id: 'arrays-17', difficulty: 'medio', title: L('Insertar en una posición', 'Inserting at a position'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const valor = randInt(1, 20);
    return { prompt: L(`Crea <code>lista = [${arr.join(', ')}]</code>. Usa <code>.insert(1, ${valor})</code> para insertar ${valor} en la posición 1 e imprime <code>lista</code>.`, `Create <code>lista = [${arr.join(', ')}]</code>. Use <code>.insert(1, ${valor})</code> to insert ${valor} at position 1 and print <code>lista</code>.`),
      code: `var lista = [${arr.join(', ')}]\nlista.insert(1, ${valor})\nprint(lista)` };
  } },
  { id: 'arrays-18', difficulty: 'medio', title: L('Duplicar un array', 'Duplicating an array'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Crea <code>original = [${arr.join(', ')}]</code>. Usa <code>.duplicate()</code> para crear <code>copia</code>, agrégale un 99 a <code>copia</code> con <code>.append(99)</code>, e imprime <code>original</code> (debe quedar intacto).`, `Create <code>original = [${arr.join(', ')}]</code>. Use <code>.duplicate()</code> to create <code>copia</code>, add a 99 to <code>copia</code> with <code>.append(99)</code>, and print <code>original</code> (it must stay intact).`),
      code: `var original = [${arr.join(', ')}]\nvar copia = original.duplicate()\ncopia.append(99)\nprint(original)` };
  } },
  { id: 'arrays-19', difficulty: 'medio', title: L('Encontrar el índice de un valor', 'Finding the index of a value'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const buscado = pickRandom(arr);
    return { prompt: L(`Crea <code>lista = [${arr.join(', ')}]</code>. Imprime <code>lista.find(${buscado})</code> (la posición del valor ${buscado}).`, `Create <code>lista = [${arr.join(', ')}]</code>. Print <code>lista.find(${buscado})</code> (the position of the value ${buscado}).`),
      code: `var lista = [${arr.join(', ')}]\nprint(lista.find(${buscado}))` };
  } },
  { id: 'arrays-20', difficulty: 'medio', title: L('Rebanar un array (slice)', 'Slicing an array'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 50));
    return { prompt: L(`Crea <code>lista = [${arr.join(', ')}]</code>. Imprime <code>lista.slice(1, 4)</code> (del índice 1 al 3, sin incluir el 4).`, `Create <code>lista = [${arr.join(', ')}]</code>. Print <code>lista.slice(1, 4)</code> (from index 1 to 3, not including 4).`),
      code: `var lista = [${arr.join(', ')}]\nprint(lista.slice(1, 4))` };
  } },
  { id: 'arrays-21', difficulty: 'medio', title: L('Contar apariciones simuladas', 'Simulated counting of occurrences'), build: () => {
    const objetivo = randInt(1, 5);
    const arr = Array.from({ length: 6 }, () => randInt(1, 5));
    return { prompt: L(`Crea <code>lista = [${arr.join(', ')}]</code> y <code>contador = 0</code>. Recorre con <code>for</code> y suma 1 a <code>contador</code> cada vez que encuentres el valor ${objetivo}. Imprime <code>contador</code>.`, `Create <code>lista = [${arr.join(', ')}]</code> and <code>contador = 0</code>. Loop with <code>for</code> and add 1 to <code>contador</code> each time you find the value ${objetivo}. Print <code>contador</code>.`),
      code: `var lista = [${arr.join(', ')}]\nvar contador = 0\nfor v in lista:\n    if v == ${objetivo}:\n        contador += 1\nprint(contador)` };
  } },

  // ---- new dificil (9) ----
  { id: 'arrays-22', difficulty: 'dificil', title: L('Array bidimensional', 'Two-dimensional array'), build: () => {
    const filas = randInt(2, 3), cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    const fi = randInt(0, filas - 1), ci = randInt(0, cols - 1);
    return { prompt: L(`Crea <code>matriz = ${matrizStr}</code>. Imprime <code>matriz[${fi}][${ci}]</code>.`, `Create <code>matriz = ${matrizStr}</code>. Print <code>matriz[${fi}][${ci}]</code>.`),
      code: `var matriz = ${matrizStr}\nprint(matriz[${fi}][${ci}])` };
  } },
  { id: 'arrays-23', difficulty: 'dificil', title: L('Map con una función auxiliar', 'Map with a helper function'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 10));
    return { prompt: L(`Crea una función <code>al_cubo(n)</code> que retorne <code>n * n * n</code>. Crea <code>numeros = [${arr.join(', ')}]</code> e imprime <code>numeros.map(al_cubo)</code>.`, `Create a function <code>al_cubo(n)</code> that returns <code>n * n * n</code>. Create <code>numeros = [${arr.join(', ')}]</code> and print <code>numeros.map(al_cubo)</code>.`),
      code: `func al_cubo(n):\n    return n * n * n\nvar numeros = [${arr.join(', ')}]\nprint(numeros.map(al_cubo))` };
  } },
  { id: 'arrays-24', difficulty: 'dificil', title: L('Reduce para el máximo simulado', 'Reduce for a simulated maximum'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: L(`Crea una función <code>mayor(a, b)</code> que retorne el mayor de los dos con <code>if/else</code>. Crea <code>numeros = [${arr.join(', ')}]</code> e imprime <code>numeros.reduce(mayor)</code>.`, `Create a function <code>mayor(a, b)</code> that returns the larger of the two using <code>if/else</code>. Create <code>numeros = [${arr.join(', ')}]</code> and print <code>numeros.reduce(mayor)</code>.`),
      code: `func mayor(a, b):\n    if a > b:\n        return a\n    else:\n        return b\nvar numeros = [${arr.join(', ')}]\nprint(numeros.reduce(mayor))` };
  } },
  { id: 'arrays-25', difficulty: 'dificil', title: L('Quitar el primer elemento', 'Removing the first element'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: L(`Crea <code>lista = [${arr.join(', ')}]</code>. Usa <code>.pop_front()</code> para quitar y obtener el primer elemento, guárdalo en <code>eliminado</code>, e imprime <code>eliminado</code> y luego <code>lista</code> (cada uno en su propia línea).`, `Create <code>lista = [${arr.join(', ')}]</code>. Use <code>.pop_front()</code> to remove and get the first element, store it in <code>eliminado</code>, and print <code>eliminado</code> and then <code>lista</code> (each on its own line).`),
      code: `var lista = [${arr.join(', ')}]\nvar eliminado = lista.pop_front()\nprint(eliminado)\nprint(lista)` };
  } },
  { id: 'arrays-26', difficulty: 'dificil', title: L('Array de diccionarios', 'Array of dictionaries'), build: () => {
    const jugadores = [
      { nombre: pickRandom(['Ana', 'Kai']), vida: randInt(50, 100) },
      { nombre: pickRandom(['Sol', 'Leo']), vida: randInt(50, 100) },
    ];
    const arrStr = '[' + jugadores.map(j => `{"nombre": "${j.nombre}", "vida": ${j.vida}}`).join(', ') + ']';
    return { prompt: L(`Crea <code>jugadores = ${arrStr}</code>. Con un <code>for</code>, imprime el nombre de cada jugador con <code>print(j["nombre"])</code>.`, `Create <code>jugadores = ${arrStr}</code>. With a <code>for</code>, print each player's name with <code>print(j["nombre"])</code>.`),
      code: `var jugadores = ${arrStr}\nfor j in jugadores:\n    print(j["nombre"])` };
  } },
  { id: 'arrays-27', difficulty: 'dificil', title: L('Construir un array con bucle y condición', 'Building an array with a loop and a condition'), build: () => {
    const n = randInt(10, 20);
    return { prompt: L(`Crea <code>multiplos = []</code>. Usa un <code>for</code> con <code>range(1, ${n + 1})</code> para agregar a <code>multiplos</code> (con <code>.append()</code>) solo los números que sean múltiplos de 3. Imprime <code>multiplos</code>.`, `Create <code>multiplos = []</code>. Use a <code>for</code> with <code>range(1, ${n + 1})</code> to add to <code>multiplos</code> (with <code>.append()</code>) only the numbers that are multiples of 3. Print <code>multiplos</code>.`),
      code: `var multiplos = []\nfor i in range(1, ${n + 1}):\n    if i % 3 == 0:\n        multiplos.append(i)\nprint(multiplos)` };
  } },
  { id: 'arrays-28', difficulty: 'dificil', title: L('Comparar dos arrays elemento a elemento', 'Comparing two arrays element by element'), build: () => {
    const n = randInt(3, 4);
    const a = Array.from({ length: n }, () => randInt(1, 10));
    const b = a.map((v, i) => i === 0 ? v + 1 : v);
    return { prompt: L(`Crea <code>a = [${a.join(', ')}]</code> y <code>b = [${b.join(', ')}]</code>, y <code>diferencias = 0</code>. Usa un <code>for</code> con <code>range(a.size())</code> para comparar <code>a[i]</code> con <code>b[i]</code>, sumando 1 a <code>diferencias</code> si son distintos. Imprime <code>diferencias</code>.`, `Create <code>a = [${a.join(', ')}]</code> and <code>b = [${b.join(', ')}]</code>, and <code>diferencias = 0</code>. Use a <code>for</code> with <code>range(a.size())</code> to compare <code>a[i]</code> with <code>b[i]</code>, adding 1 to <code>diferencias</code> if they differ. Print <code>diferencias</code>.`),
      code: `var a = [${a.join(', ')}]\nvar b = [${b.join(', ')}]\nvar diferencias = 0\nfor i in range(a.size()):\n    if a[i] != b[i]:\n        diferencias += 1\nprint(diferencias)` };
  } },
  { id: 'arrays-29', difficulty: 'dificil', title: L('Unir un array de textos', 'Joining an array of strings'), build: () => {
    const palabras = ['sol', 'luna', 'mar', 'cielo', 'viento'].sort(() => Math.random() - 0.5).slice(0, 3);
    return { prompt: L(`Crea <code>palabras = [${palabras.map(p => `"${p}"`).join(', ')}]</code>. Imprime <code>palabras.join(", ")</code>.`, `Create <code>palabras = [${palabras.map(p => `"${p}"`).join(', ')}]</code>. Print <code>palabras.join(", ")</code>.`),
      code: `var palabras = [${palabras.map(p => `"${p}"`).join(', ')}]\nprint(palabras.join(", "))` };
  } },
  { id: 'arrays-30', difficulty: 'dificil', title: L('Verificar si todos cumplen una condición', 'Checking whether all meet a condition'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>todos_positivos = true</code>. Recorre con <code>for</code> y, si encuentras un valor <code>&lt;= 0</code>, cambia <code>todos_positivos</code> a <code>false</code>. Imprime <code>todos_positivos</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>todos_positivos = true</code>. Loop with <code>for</code> and, if you find a value <code>&lt;= 0</code>, change <code>todos_positivos</code> to <code>false</code>. Print <code>todos_positivos</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar todos_positivos = true\nfor n in numeros:\n    if n <= 0:\n        todos_positivos = false\nprint(todos_positivos)` };
  } },

  // ---- new experto (10) ----
  { id: 'arrays-31', difficulty: 'experto', title: L('Pipeline filter + map + reduce', 'Filter + map + reduce pipeline'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(-10, 10));
    arr[randInt(0, 5)] = randInt(1, 10);   // al menos un positivo: si el filter queda vacío, reduce() falla
    return { prompt: L(`Crea <code>es_positivo(n)</code> que retorne <code>n > 0</code>, <code>cuadrado(n)</code> que retorne <code>n * n</code>, y <code>sumar(a, b)</code> que retorne <code>a + b</code>. Crea <code>numeros = [${arr.join(', ')}]</code>. Imprime <code>numeros.filter(es_positivo).map(cuadrado).reduce(sumar)</code>.`, `Create <code>es_positivo(n)</code> that returns <code>n > 0</code>, <code>cuadrado(n)</code> that returns <code>n * n</code>, and <code>sumar(a, b)</code> that returns <code>a + b</code>. Create <code>numeros = [${arr.join(', ')}]</code>. Print <code>numeros.filter(es_positivo).map(cuadrado).reduce(sumar)</code>.`),
      code: `func es_positivo(n):\n    return n > 0\nfunc cuadrado(n):\n    return n * n\nfunc sumar(a, b):\n    return a + b\nvar numeros = [${arr.join(', ')}]\nprint(numeros.filter(es_positivo).map(cuadrado).reduce(sumar))` };
  } },
  { id: 'arrays-32', difficulty: 'experto', title: L('Array de arrays con acumulación', 'Array of arrays with accumulation'), build: () => {
    const grupos = [
      Array.from({ length: 2 }, () => randInt(1, 10)),
      Array.from({ length: 2 }, () => randInt(1, 10)),
      Array.from({ length: 2 }, () => randInt(1, 10)),
    ];
    const grupoStr = '[' + grupos.map(g => '[' + g.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea <code>grupos = ${grupoStr}</code> y <code>total = 0</code>. Recorre con dos <code>for</code> anidados (grupo, luego valor) sumando todo a <code>total</code>. Imprime <code>total</code>.`, `Create <code>grupos = ${grupoStr}</code> and <code>total = 0</code>. Loop with two nested <code>for</code> loops (group, then value), adding everything to <code>total</code>. Print <code>total</code>.`),
      code: `var grupos = ${grupoStr}\nvar total = 0\nfor grupo in grupos:\n    for valor in grupo:\n        total += valor\nprint(total)` };
  } },
  { id: 'arrays-33', difficulty: 'experto', title: L('Buscar el segundo mayor', 'Finding the second largest'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 99));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code>. Usa <code>.sort()</code> y luego <code>.reverse()</code> para ordenarlo de mayor a menor. Imprime <code>numeros[1]</code> (el segundo mayor).`, `Create <code>numeros = [${arr.join(', ')}]</code>. Use <code>.sort()</code> and then <code>.reverse()</code> to sort it from largest to smallest. Print <code>numeros[1]</code> (the second largest).`),
      code: `var numeros = [${arr.join(', ')}]\nnumeros.sort()\nnumeros.reverse()\nprint(numeros[1])` };
  } },
  { id: 'arrays-34', difficulty: 'experto', title: L('Construir diccionario de frecuencias', 'Building a frequency dictionary'), build: () => {
    const arr = Array.from({ length: 6 }, () => pickRandom(['a', 'b', 'c']));
    return { prompt: L(`Crea <code>letras = [${arr.map(l => `"${l}"`).join(', ')}]</code> y <code>frecuencia = {}</code>. Recorre con <code>for</code>: si <code>frecuencia.has(letra)</code>, incrementa su valor en 1; si no, asígnale 1. Imprime <code>frecuencia</code>.`, `Create <code>letras = [${arr.map(l => `"${l}"`).join(', ')}]</code> and <code>frecuencia = {}</code>. Loop with <code>for</code>: if <code>frecuencia.has(letra)</code>, increment its value by 1; otherwise, set it to 1. Print <code>frecuencia</code>.`),
      code: `var letras = [${arr.map(l => `"${l}"`).join(', ')}]\nvar frecuencia = {}\nfor letra in letras:\n    if frecuencia.has(letra):\n        frecuencia[letra] += 1\n    else:\n        frecuencia[letra] = 1\nprint(frecuencia)` };
  } },
  { id: 'arrays-35', difficulty: 'experto', title: L('Array con objetos y método de clase', 'Array with objects and a class method'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea <code>class Enemigo:</code> con <code>var vida</code> definida en <code>_init(v): self.vida = v</code>, y un método <code>esta_vivo(): return self.vida > 0</code>. Crea <code>enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]})]</code> y <code>vivos = 0</code>. Recorre con <code>for</code> sumando 1 a <code>vivos</code> por cada uno vivo. Imprime <code>vivos</code>.`, `Create <code>class Enemigo:</code> with <code>var vida</code> set in <code>_init(v): self.vida = v</code>, and a method <code>esta_vivo(): return self.vida > 0</code>. Create <code>enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]})]</code> and <code>vivos = 0</code>. Loop with <code>for</code>, adding 1 to <code>vivos</code> for each one that is alive. Print <code>vivos</code>.`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\n    func esta_vivo():\n        return self.vida > 0\nvar enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]})]\nvar vivos = 0\nfor e in enemigos:\n    if e.esta_vivo():\n        vivos += 1\nprint(vivos)` };
  } },
  { id: 'arrays-36', difficulty: 'experto', title: L('Dividir un array en dos según condición', 'Splitting an array in two by a condition'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 30));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code>, <code>menores = []</code> y <code>mayores = []</code>. Recorre con <code>for</code>: si el valor es menor a 15 agrégalo a <code>menores</code>, si no a <code>mayores</code>. Imprime primero <code>menores</code> y luego <code>mayores</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code>, <code>menores = []</code> and <code>mayores = []</code>. Loop with <code>for</code>: if the value is less than 15 add it to <code>menores</code>, otherwise to <code>mayores</code>. Print <code>menores</code> first and then <code>mayores</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar menores = []\nvar mayores = []\nfor n in numeros:\n    if n < 15:\n        menores.append(n)\n    else:\n        mayores.append(n)\nprint(menores)\nprint(mayores)` };
  } },
  { id: 'arrays-37', difficulty: 'experto', title: L('Aplanar un array de arrays', 'Flattening an array of arrays'), build: () => {
    const grupos = [Array.from({ length: 2 }, () => randInt(1, 9)), Array.from({ length: 2 }, () => randInt(1, 9))];
    const grupoStr = '[' + grupos.map(g => '[' + g.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea <code>grupos = ${grupoStr}</code> y <code>plano = []</code>. Recorre con dos <code>for</code> anidados y agrega cada valor individual a <code>plano</code> con <code>.append()</code>. Imprime <code>plano</code>.`, `Create <code>grupos = ${grupoStr}</code> and <code>plano = []</code>. Loop with two nested <code>for</code> loops and add each individual value to <code>plano</code> with <code>.append()</code>. Print <code>plano</code>.`),
      code: `var grupos = ${grupoStr}\nvar plano = []\nfor grupo in grupos:\n    for valor in grupo:\n        plano.append(valor)\nprint(plano)` };
  } },
  { id: 'arrays-38', difficulty: 'experto', title: L('Encontrar posiciones que cumplen condición', 'Finding positions that meet a condition'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 20));
    const umbral = randInt(5, 15);
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>posiciones = []</code>. Usa un <code>for</code> con <code>range(numeros.size())</code> para agregar el índice <code>i</code> a <code>posiciones</code> cuando <code>numeros[i] > ${umbral}</code>. Imprime <code>posiciones</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>posiciones = []</code>. Use a <code>for</code> with <code>range(numeros.size())</code> to add the index <code>i</code> to <code>posiciones</code> when <code>numeros[i] > ${umbral}</code>. Print <code>posiciones</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar posiciones = []\nfor i in range(numeros.size()):\n    if numeros[i] > ${umbral}:\n        posiciones.append(i)\nprint(posiciones)` };
  } },
  { id: 'arrays-39', difficulty: 'experto', title: L('Array con señal al superar un límite', 'Array with a signal when a limit is exceeded'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 30));
    const limite = randInt(50, 90);
    return { prompt: L(`Crea <code>signal limite_superado</code> y <code>func on_limite(): print("¡Alerta!")</code> (conéctala a la señal). Crea <code>numeros = [${arr.join(', ')}]</code> y <code>suma = 0</code>. Recorre con <code>for</code> sumando cada valor; si en algún momento <code>suma > ${limite}</code>, emite <code>limite_superado</code> con <code>.emit()</code>.`, `Create <code>signal limite_superado</code> and <code>func on_limite(): print("¡Alerta!")</code> (connect it to the signal). Create <code>numeros = [${arr.join(', ')}]</code> and <code>suma = 0</code>. Loop with <code>for</code>, adding each value; if at any point <code>suma > ${limite}</code>, emit <code>limite_superado</code> with <code>.emit()</code>.`),
      code: `signal limite_superado\nfunc on_limite():\n    print("¡Alerta!")\nlimite_superado.connect(on_limite)\nvar numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\n    if suma > ${limite}:\n        limite_superado.emit()` };
  } },
  { id: 'arrays-40', difficulty: 'experto', title: L('Array tipado', 'Typed array'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Crea <code>var numeros: Array[int] = [${arr.join(', ')}]</code> (array tipado). Con un <code>for</code>, imprime la suma de todos los valores.`, `Create <code>var numeros: Array[int] = [${arr.join(', ')}]</code> (typed array). With a <code>for</code>, print the sum of all the values.`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\nprint(suma)` };
  } },

  // ---- new maestro (10) ----
  { id: 'arrays-41', difficulty: 'maestro', title: L('Ordenamiento burbuja manual', 'Manual bubble sort'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code>. Implementa un ordenamiento burbuja manual: usa un <code>for i in range(numeros.size()):</code> y adentro <code>for j in range(0, numeros.size() - 1):</code>; si <code>numeros[j] > numeros[j + 1]</code>, intercambia ambos usando una variable temporal. Imprime <code>numeros</code> al final.`, `Create <code>numeros = [${arr.join(', ')}]</code>. Implement a manual bubble sort: use a <code>for i in range(numeros.size()):</code> and inside it <code>for j in range(0, numeros.size() - 1):</code>; if <code>numeros[j] > numeros[j + 1]</code>, swap the two using a temporary variable. Print <code>numeros</code> at the end.`),
      code: `var numeros = [${arr.join(', ')}]\nfor i in range(numeros.size()):\n    for j in range(0, numeros.size() - 1):\n        if numeros[j] > numeros[j + 1]:\n            var temp = numeros[j]\n            numeros[j] = numeros[j + 1]\n            numeros[j + 1] = temp\nprint(numeros)` };
  } },
  { id: 'arrays-42', difficulty: 'maestro', title: L('Búsqueda binaria manual', 'Manual binary search'), build: () => {
    const size = 7;
    const arr = Array.from({ length: size }, (_, i) => i * 2 + randInt(0, 1)).sort((a, b) => a - b);
    const objetivo = pickRandom(arr);
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> (ya ordenado) y <code>objetivo = ${objetivo}</code>. Implementa búsqueda binaria: <code>izq = 0</code>, <code>der = numeros.size() - 1</code>, <code>encontrado = -1</code>. Con <code>while izq <= der:</code>, calcula <code>medio = (izq + der) / 2</code>; si <code>numeros[medio] == objetivo</code>, guarda <code>encontrado = medio</code> y usa <code>break</code>; si <code>numeros[medio] < objetivo</code>, mueve <code>izq = medio + 1</code>, si no <code>der = medio - 1</code>. Imprime <code>encontrado</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> (already sorted) and <code>objetivo = ${objetivo}</code>. Implement binary search: <code>izq = 0</code>, <code>der = numeros.size() - 1</code>, <code>encontrado = -1</code>. With <code>while izq <= der:</code>, compute <code>medio = (izq + der) / 2</code>; if <code>numeros[medio] == objetivo</code>, store <code>encontrado = medio</code> and use <code>break</code>; if <code>numeros[medio] < objetivo</code>, move <code>izq = medio + 1</code>, otherwise <code>der = medio - 1</code>. Print <code>encontrado</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar objetivo = ${objetivo}\nvar izq = 0\nvar der = numeros.size() - 1\nvar encontrado = -1\nwhile izq <= der:\n    var medio = (izq + der) / 2\n    if numeros[medio] == objetivo:\n        encontrado = medio\n        break\n    elif numeros[medio] < objetivo:\n        izq = medio + 1\n    else:\n        der = medio - 1\nprint(encontrado)` };
  } },
  { id: 'arrays-43', difficulty: 'maestro', title: L('Agrupar objetos por categoría', 'Grouping objects by category'), build: () => {
    const items = [
      { nombre: pickRandom(['espada', 'arco']), tipo: 'arma' },
      { nombre: pickRandom(['poción', 'elixir']), tipo: 'consumible' },
      { nombre: pickRandom(['escudo', 'casco']), tipo: 'armadura' },
    ];
    const itemsStr = '[' + items.map(i => `{"nombre": "${i.nombre}", "tipo": "${i.tipo}"}`).join(', ') + ']';
    return { prompt: L(`Crea <code>items = ${itemsStr}</code> y <code>grupos = {}</code>. Recorre con <code>for</code>: si <code>grupos.has(item["tipo"])</code>, usa <code>.append()</code> sobre esa lista para agregar <code>item["nombre"]</code>; si no, crea <code>grupos[item["tipo"]] = [item["nombre"]]</code>. Imprime <code>grupos</code>.`, `Create <code>items = ${itemsStr}</code> and <code>grupos = {}</code>. Loop with <code>for</code>: if <code>grupos.has(item["tipo"])</code>, use <code>.append()</code> on that list to add <code>item["nombre"]</code>; otherwise, create <code>grupos[item["tipo"]] = [item["nombre"]]</code>. Print <code>grupos</code>.`),
      code: `var items = ${itemsStr}\nvar grupos = {}\nfor item in items:\n    if grupos.has(item["tipo"]):\n        grupos[item["tipo"]].append(item["nombre"])\n    else:\n        grupos[item["tipo"]] = [item["nombre"]]\nprint(grupos)` };
  } },
  { id: 'arrays-44', difficulty: 'maestro', title: L('Eliminar duplicados manualmente', 'Removing duplicates manually'), build: () => {
    const base = Array.from({ length: 4 }, () => randInt(1, 5));
    const arr = [...base, ...base];
    return { prompt: L(`Crea <code>numeros = [${arr.join(', ')}]</code> y <code>unicos = []</code>. Recorre con <code>for</code> y agrega cada valor a <code>unicos</code> solo si <code>not unicos.has(valor)</code>. Imprime <code>unicos</code>.`, `Create <code>numeros = [${arr.join(', ')}]</code> and <code>unicos = []</code>. Loop with <code>for</code> and add each value to <code>unicos</code> only if <code>not unicos.has(valor)</code>. Print <code>unicos</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar unicos = []\nfor valor in numeros:\n    if not unicos.has(valor):\n        unicos.append(valor)\nprint(unicos)` };
  } },
  { id: 'arrays-45', difficulty: 'maestro', title: L('Pipeline completo con clase, filter y reduce', 'Full pipeline with a class, filter and reduce'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea <code>class Personaje:</code> con <code>var vida</code> en <code>_init(v): self.vida = v</code>. Crea las funciones <code>esta_vivo(p)</code> (retorna <code>p.vida > 0</code>), <code>obtener_vida(p)</code> (retorna <code>p.vida</code>) y <code>sumar(a, b)</code> (retorna <code>a + b</code>). Crea <code>personajes = [Personaje.new(${vidas[0]}), Personaje.new(${vidas[1]}), Personaje.new(${vidas[2]}), Personaje.new(${vidas[3]})]</code>. Imprime <code>personajes.filter(esta_vivo).map(obtener_vida).reduce(sumar)</code>.`, `Create <code>class Personaje:</code> with <code>var vida</code> set in <code>_init(v): self.vida = v</code>. Create the functions <code>esta_vivo(p)</code> (returns <code>p.vida > 0</code>), <code>obtener_vida(p)</code> (returns <code>p.vida</code>) and <code>sumar(a, b)</code> (returns <code>a + b</code>). Create <code>personajes = [Personaje.new(${vidas[0]}), Personaje.new(${vidas[1]}), Personaje.new(${vidas[2]}), Personaje.new(${vidas[3]})]</code>. Print <code>personajes.filter(esta_vivo).map(obtener_vida).reduce(sumar)</code>.`),
      code: `class Personaje:\n    var vida\n    func _init(v):\n        self.vida = v\nfunc esta_vivo(p):\n    return p.vida > 0\nfunc obtener_vida(p):\n    return p.vida\nfunc sumar(a, b):\n    return a + b\nvar personajes = [Personaje.new(${vidas[0]}), Personaje.new(${vidas[1]}), Personaje.new(${vidas[2]}), Personaje.new(${vidas[3]})]\nprint(personajes.filter(esta_vivo).map(obtener_vida).reduce(sumar))` };
  } },
  { id: 'arrays-46', difficulty: 'maestro', title: L('Matriz transpuesta manual', 'Manual transposed matrix'), build: () => {
    const matriz = [[randInt(1, 9), randInt(1, 9)], [randInt(1, 9), randInt(1, 9)]];
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea <code>matriz = ${matrizStr}</code> (2x2) y <code>transpuesta = [[0, 0], [0, 0]]</code>. Usa dos <code>for</code> anidados con <code>range(2)</code> (<code>i</code>, luego <code>j</code>) para asignar <code>transpuesta[j][i] = matriz[i][j]</code>. Imprime <code>transpuesta</code>.`, `Create <code>matriz = ${matrizStr}</code> (2x2) and <code>transpuesta = [[0, 0], [0, 0]]</code>. Use two nested <code>for</code> loops with <code>range(2)</code> (<code>i</code>, then <code>j</code>) to assign <code>transpuesta[j][i] = matriz[i][j]</code>. Print <code>transpuesta</code>.`),
      code: `var matriz = ${matrizStr}\nvar transpuesta = [[0, 0], [0, 0]]\nfor i in range(2):\n    for j in range(2):\n        transpuesta[j][i] = matriz[i][j]\nprint(transpuesta)` };
  } },
  { id: 'arrays-47', difficulty: 'maestro', title: L('Simulación de cola con arrays', 'Queue simulation with arrays'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Crea <code>cola = [${arr.join(', ')}]</code>. Simula atender la cola: mientras <code>cola.size() > 0</code>, imprime <code>"Atendiendo: " + str(cola[0])</code> y elimina ese primer elemento con <code>.pop_front()</code>.`, `Create <code>cola = [${arr.join(', ')}]</code>. Simulate serving the queue: while <code>cola.size() > 0</code>, print <code>"Atendiendo: " + str(cola[0])</code> and remove that first element with <code>.pop_front()</code>.`),
      code: `var cola = [${arr.join(', ')}]\nwhile cola.size() > 0:\n    print("Atendiendo: " + str(cola[0]))\n    cola.pop_front()` };
  } },
  { id: 'arrays-48', difficulty: 'maestro', title: L('Contar frecuencia y encontrar el más repetido', 'Counting frequency and finding the most repeated'), build: () => {
    const opciones = ['espada', 'escudo', 'poción'];
    const arr = Array.from({ length: 6 }, () => pickRandom(opciones));
    return { prompt: L(`Crea <code>objetos = [${arr.map(o => `"${o}"`).join(', ')}]</code> y <code>frecuencia = {}</code>. Recorre con <code>for</code> contando ocurrencias (igual que un diccionario de frecuencias). Luego recorre <code>frecuencia.keys()</code> para encontrar la clave con el valor más alto, guardándola en <code>mas_comun</code>. Imprime <code>mas_comun</code>.`, `Create <code>objetos = [${arr.map(o => `"${o}"`).join(', ')}]</code> and <code>frecuencia = {}</code>. Loop with <code>for</code> counting occurrences (just like a frequency dictionary). Then loop over <code>frecuencia.keys()</code> to find the key with the highest value, storing it in <code>mas_comun</code>. Print <code>mas_comun</code>.`),
      code: `var objetos = [${arr.map(o => `"${o}"`).join(', ')}]\nvar frecuencia = {}\nfor o in objetos:\n    if frecuencia.has(o):\n        frecuencia[o] += 1\n    else:\n        frecuencia[o] = 1\nvar mas_comun = ""\nvar maximo = 0\nfor clave in frecuencia.keys():\n    if frecuencia[clave] > maximo:\n        maximo = frecuencia[clave]\n        mas_comun = clave\nprint(mas_comun)` };
  } },
  { id: 'arrays-49', difficulty: 'maestro', title: L('Sistema de inventario con clases y arrays', 'Inventory system with classes and arrays'), build: () => {
    const items = [
      { nombre: pickRandom(['espada', 'poción']), peso: randInt(1, 10) },
      { nombre: pickRandom(['escudo', 'mapa']), peso: randInt(1, 10) },
    ];
    return { prompt: L(`Crea <code>class Item:</code> con <code>var nombre</code> y <code>var peso</code> en <code>_init(n, p)</code>. Crea <code>inventario = [Item.new("${items[0].nombre}", ${items[0].peso}), Item.new("${items[1].nombre}", ${items[1].peso})]</code>. Crea una función <code>peso_total(inv)</code> que recorra el array con <code>for</code> sumando <code>item.peso</code>. Imprime <code>peso_total(inventario)</code>.`, `Create <code>class Item:</code> with <code>var nombre</code> and <code>var peso</code> set in <code>_init(n, p)</code>. Create <code>inventario = [Item.new("${items[0].nombre}", ${items[0].peso}), Item.new("${items[1].nombre}", ${items[1].peso})]</code>. Create a function <code>peso_total(inv)</code> that loops over the array with <code>for</code>, adding up <code>item.peso</code>. Print <code>peso_total(inventario)</code>.`),
      code: `class Item:\n    var nombre\n    var peso\n    func _init(n, p):\n        self.nombre = n\n        self.peso = p\nvar inventario = [Item.new("${items[0].nombre}", ${items[0].peso}), Item.new("${items[1].nombre}", ${items[1].peso})]\nfunc peso_total(inv):\n    var total = 0\n    for item in inv:\n        total += item.peso\n    return total\nprint(peso_total(inventario))` };
  } },
  { id: 'arrays-50', difficulty: 'maestro', title: L('Generar y filtrar una tabla de multiplicar', 'Generating and filtering a multiplication table'), build: () => {
    const tabla = randInt(2, 9);
    const umbral = randInt(20, 60);
    return { prompt: L(`Crea <code>resultados = []</code>. Usa un <code>for</code> con <code>range(1, 11)</code> para calcular <code>${tabla} * i</code> y agregarlo a <code>resultados</code> solo si el valor es mayor a ${umbral}. Imprime <code>resultados</code>.`, `Create <code>resultados = []</code>. Use a <code>for</code> with <code>range(1, 11)</code> to compute <code>${tabla} * i</code> and add it to <code>resultados</code> only if the value is greater than ${umbral}. Print <code>resultados</code>.`),
      code: `var resultados = []\nfor i in range(1, 11):\n    var v = ${tabla} * i\n    if v > ${umbral}:\n        resultados.append(v)\nprint(resultados)` };
  } },
];

const diccionariosGenerators = [
  // ---- migrated originals ----
  { id: 'diccionarios-1', difficulty: 'facil', title: L('Crear e imprimir un diccionario', 'Creating and printing a dictionary'), build: () => ({
    prompt: L('Crea <code>persona = {"nombre": "Ana", "edad": 25}</code> e imprímelo directamente con <code>print(persona)</code>.', 'Create <code>persona = {"nombre": "Ana", "edad": 25}</code> and print it directly with <code>print(persona)</code>.'),
    code: 'var persona = {"nombre": "Ana", "edad": 25}\nprint(persona)' }) },
  { id: 'diccionarios-3', difficulty: 'facil', title: L('Acceder a una clave', 'Accessing a key'), build: () => ({
    prompt: L('Crea <code>persona = {"nombre": "Leo", "edad": 30}</code>. Imprime <code>persona["nombre"]</code>.', 'Create <code>persona = {"nombre": "Leo", "edad": 30}</code>. Print <code>persona["nombre"]</code>.'),
    code: 'var persona = {"nombre": "Leo", "edad": 30}\nprint(persona["nombre"])' }) },
  { id: 'diccionarios-5', difficulty: 'facil', title: L('Verificar si existe una clave', 'Checking whether a key exists'), build: () => ({
    prompt: L('Crea <code>stock = {"manzana": 5, "pera": 3}</code>. Imprime <code>stock.has("manzana")</code>.', 'Create <code>stock = {"manzana": 5, "pera": 3}</code>. Print <code>stock.has("manzana")</code>.'),
    code: 'var stock = {"manzana": 5, "pera": 3}\nprint(stock.has("manzana"))' }) },
  { id: 'diccionarios-6', difficulty: 'facil', title: L('Tamaño de un diccionario', 'Size of a dictionary'), build: () => ({
    prompt: L('Crea <code>colores = {"rojo": 1, "verde": 2, "azul": 3}</code>. Imprime <code>colores.size()</code>.', 'Create <code>colores = {"rojo": 1, "verde": 2, "azul": 3}</code>. Print <code>colores.size()</code>.'),
    code: 'var colores = {"rojo": 1, "verde": 2, "azul": 3}\nprint(colores.size())' }) },
  { id: 'diccionarios-2', difficulty: 'medio', title: L('Modificar un valor', 'Changing a value'), build: () => ({
    prompt: L('Crea <code>puntajes = {"jugador1": 100, "jugador2": 80}</code>. Cambia el valor de <code>"jugador1"</code> a 150 e imprime el diccionario.', 'Create <code>puntajes = {"jugador1": 100, "jugador2": 80}</code>. Change the value of <code>"jugador1"</code> to 150 and print the dictionary.'),
    code: 'var puntajes = {"jugador1": 100, "jugador2": 80}\npuntajes["jugador1"] = 150\nprint(puntajes)' }) },
  { id: 'diccionarios-4', difficulty: 'medio', title: L('Agregar una nueva clave', 'Adding a new key'), build: () => ({
    prompt: L('Crea <code>persona = {"nombre": "Sol"}</code>. Agrega la clave <code>"edad"</code> con valor 22, e imprime el diccionario.', 'Create <code>persona = {"nombre": "Sol"}</code>. Add the key <code>"edad"</code> with value 22, and print the dictionary.'),
    code: 'var persona = {"nombre": "Sol"}\npersona["edad"] = 22\nprint(persona)' }) },
  { id: 'diccionarios-7', difficulty: 'medio', title: L('Recorrer claves', 'Looping over keys'), build: () => ({
    prompt: L('Crea <code>precios = {"pan": 2, "leche": 3, "huevo": 4}</code>. Con un <code>for</code> sobre <code>precios.keys()</code>, imprime cada clave.', 'Create <code>precios = {"pan": 2, "leche": 3, "huevo": 4}</code>. With a <code>for</code> over <code>precios.keys()</code>, print each key.'),
    code: 'var precios = {"pan": 2, "leche": 3, "huevo": 4}\nfor clave in precios.keys():\n    print(clave)' }) },
  { id: 'diccionarios-8', difficulty: 'medio', title: L('Recorrer valores', 'Looping over values'), build: () => ({
    prompt: L('Crea <code>notas = {"mate": 8, "lengua": 9, "arte": 7}</code> y <code>suma = 0</code>. Con un <code>for</code> sobre <code>notas.values()</code>, suma todo e imprime <code>suma</code>.', 'Create <code>notas = {"mate": 8, "lengua": 9, "arte": 7}</code> and <code>suma = 0</code>. With a <code>for</code> over <code>notas.values()</code>, add everything up and print <code>suma</code>.'),
    code: 'var notas = {"mate": 8, "lengua": 9, "arte": 7}\nvar suma = 0\nfor v in notas.values():\n    suma += v\nprint(suma)' }) },
  { id: 'diccionarios-10', difficulty: 'medio', title: L('Diccionario anidado', 'Nested dictionary'), build: () => ({
    prompt: L('Crea <code>jugador = {"nombre": "Kai", "stats": {"vida": 100, "nivel": 5}}</code>. Imprime <code>jugador["stats"]["nivel"]</code>.', 'Create <code>jugador = {"nombre": "Kai", "stats": {"vida": 100, "nivel": 5}}</code>. Print <code>jugador["stats"]["nivel"]</code>.'),
    code: 'var jugador = {"nombre": "Kai", "stats": {"vida": 100, "nivel": 5}}\nprint(jugador["stats"]["nivel"])' }) },
  { id: 'diccionarios-9', difficulty: 'dificil', title: L('Eliminar una clave', 'Removing a key'), build: () => ({
    prompt: L('Crea <code>inventario = {"espada": 1, "poción": 3, "mapa": 1}</code>. Elimina la clave <code>"mapa"</code> con <code>.erase("mapa")</code> e imprime el diccionario.', 'Create <code>inventario = {"espada": 1, "poción": 3, "mapa": 1}</code>. Remove the key <code>"mapa"</code> with <code>.erase("mapa")</code> and print the dictionary.'),
    code: 'var inventario = {"espada": 1, "poción": 3, "mapa": 1}\ninventario.erase("mapa")\nprint(inventario)' }) },

  // ---- new facil (6) ----
  { id: 'diccionarios-11', difficulty: 'facil', title: L('Diccionario numérico', 'Numeric dictionary'), build: () => {
    const a = randInt(1, 100), b = randInt(1, 100);
    return { prompt: L(`Crea <code>puntos = {"jugador1": ${a}, "jugador2": ${b}}</code>. Imprime <code>puntos["jugador2"]</code>.`, `Create <code>puntos = {"jugador1": ${a}, "jugador2": ${b}}</code>. Print <code>puntos["jugador2"]</code>.`),
      code: `var puntos = {"jugador1": ${a}, "jugador2": ${b}}\nprint(puntos["jugador2"])` };
  } },
  { id: 'diccionarios-12', difficulty: 'facil', title: L('Diccionario con clave numérica', 'Dictionary with a numeric key'), build: () => {
    const nombre = pickRandom(['Espada', 'Escudo', 'Poción']);
    return { prompt: L(`Crea <code>objetos = {1: "${nombre}", 2: "Mapa"}</code>. Imprime <code>objetos[1]</code>.`, `Create <code>objetos = {1: "${nombre}", 2: "Mapa"}</code>. Print <code>objetos[1]</code>.`),
      code: `var objetos = {1: "${nombre}", 2: "Mapa"}\nprint(objetos[1])` };
  } },
  { id: 'diccionarios-13', difficulty: 'facil', title: L('Diccionario vacío', 'Empty dictionary'), build: () => {
    const clave = pickRandom(['nombre', 'vida', 'nivel']);
    const valor = randInt(1, 20);
    return { prompt: L(`Crea <code>datos = {}</code>. Agrega la clave <code>"${clave}"</code> con valor <code>${valor}</code> e imprime <code>datos</code>.`, `Create <code>datos = {}</code>. Add the key <code>"${clave}"</code> with value <code>${valor}</code> and print <code>datos</code>.`),
      code: `var datos = {}\ndatos["${clave}"] = ${valor}\nprint(datos)` };
  } },
  { id: 'diccionarios-14', difficulty: 'facil', title: L('Verificar clave inexistente', 'Checking a nonexistent key'), build: () => {
    return { prompt: L(`Crea <code>stock = {"pan": 2, "leche": 5}</code>. Imprime <code>stock.has("huevo")</code>.`, `Create <code>stock = {"pan": 2, "leche": 5}</code>. Print <code>stock.has("huevo")</code>.`),
      code: `var stock = {"pan": 2, "leche": 5}\nprint(stock.has("huevo"))` };
  } },
  { id: 'diccionarios-15', difficulty: 'facil', title: L('Diccionario con booleanos', 'Dictionary with booleans'), build: () => {
    const activo = pickRandom([true, false]);
    return { prompt: L(`Crea <code>config = {"sonido": true, "musica": ${activo}}</code>. Imprime <code>config["musica"]</code>.`, `Create <code>config = {"sonido": true, "musica": ${activo}}</code>. Print <code>config["musica"]</code>.`),
      code: `var config = {"sonido": true, "musica": ${activo}}\nprint(config["musica"])` };
  } },
  { id: 'diccionarios-16', difficulty: 'facil', title: L('Tamaño de un diccionario pequeño', 'Size of a small dictionary'), build: () => {
    const n = randInt(1, 4);
    const claves = ['a', 'b', 'c', 'd'].slice(0, n);
    const dictStr = '{' + claves.map(c => `"${c}": ${randInt(1, 20)}`).join(', ') + '}';
    return { prompt: L(`Crea <code>datos = ${dictStr}</code>. Imprime <code>datos.size()</code>.`, `Create <code>datos = ${dictStr}</code>. Print <code>datos.size()</code>.`),
      code: `var datos = ${dictStr}\nprint(datos.size())` };
  } },

  // ---- new medio (5) ----
  { id: 'diccionarios-17', difficulty: 'medio', title: L('Sumar valores de un diccionario', 'Summing dictionary values'), build: () => {
    const precios = { manzana: randInt(1, 10), pera: randInt(1, 10), uva: randInt(1, 10) };
    return { prompt: L(`Crea <code>precios = {"manzana": ${precios.manzana}, "pera": ${precios.pera}, "uva": ${precios.uva}}</code> y <code>total = 0</code>. Con un <code>for</code> sobre <code>precios.values()</code>, suma todo e imprime <code>total</code>.`, `Create <code>precios = {"manzana": ${precios.manzana}, "pera": ${precios.pera}, "uva": ${precios.uva}}</code> and <code>total = 0</code>. With a <code>for</code> over <code>precios.values()</code>, add everything up and print <code>total</code>.`),
      code: `var precios = {"manzana": ${precios.manzana}, "pera": ${precios.pera}, "uva": ${precios.uva}}\nvar total = 0\nfor v in precios.values():\n    total += v\nprint(total)` };
  } },
  { id: 'diccionarios-18', difficulty: 'medio', title: L('Incrementar un valor existente', 'Incrementing an existing value'), build: () => {
    const inicio = randInt(1, 20); const suma = randInt(1, 10);
    return { prompt: L(`Crea <code>inventario = {"oro": ${inicio}}</code>. Increméntalo en ${suma} con <code>inventario["oro"] += ${suma}</code>. Imprime <code>inventario</code>.`, `Create <code>inventario = {"oro": ${inicio}}</code>. Increase it by ${suma} with <code>inventario["oro"] += ${suma}</code>. Print <code>inventario</code>.`),
      code: `var inventario = {"oro": ${inicio}}\ninventario["oro"] += ${suma}\nprint(inventario)` };
  } },
  { id: 'diccionarios-19', difficulty: 'medio', title: L('Duplicar un diccionario', 'Duplicating a dictionary'), build: () => {
    const a = randInt(1, 20);
    return { prompt: L(`Crea <code>original = {"vida": ${a}}</code>. Usa <code>.duplicate()</code> para crear <code>copia</code>, modifica <code>copia["vida"] = 0</code>, e imprime <code>original</code> (debe quedar intacto).`, `Create <code>original = {"vida": ${a}}</code>. Use <code>.duplicate()</code> to create <code>copia</code>, change <code>copia["vida"] = 0</code>, and print <code>original</code> (it must stay intact).`),
      code: `var original = {"vida": ${a}}\nvar copia = original.duplicate()\ncopia["vida"] = 0\nprint(original)` };
  } },
  { id: 'diccionarios-20', difficulty: 'medio', title: L('Recorrer clave y valor juntos', 'Looping over keys and values together'), build: () => {
    const precios = { pan: randInt(1, 5), leche: randInt(1, 5) };
    return { prompt: L(`Crea <code>precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}</code>. Con un <code>for</code> sobre <code>precios.keys()</code>, imprime <code>print(clave, ": $", precios[clave])</code> para cada uno.`, `Create <code>precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}</code>. With a <code>for</code> over <code>precios.keys()</code>, print <code>print(clave, ": $", precios[clave])</code> for each one.`),
      code: `var precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}\nfor clave in precios.keys():\n    print(clave, ": $", precios[clave])` };
  } },
  { id: 'diccionarios-21', difficulty: 'medio', title: L('Diccionario con arrays como valores', 'Dictionary with arrays as values'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea <code>equipo = {"jugadores": ["Ana", "Kai"], "puntos": [${a}, ${b}]}</code>. Imprime <code>equipo["puntos"][1]</code>.`, `Create <code>equipo = {"jugadores": ["Ana", "Kai"], "puntos": [${a}, ${b}]}</code>. Print <code>equipo["puntos"][1]</code>.`),
      code: `var equipo = {"jugadores": ["Ana", "Kai"], "puntos": [${a}, ${b}]}\nprint(equipo["puntos"][1])` };
  } },

  // ---- new dificil (9) ----
  { id: 'diccionarios-22', difficulty: 'dificil', title: L('Contador de frecuencia con diccionario', 'Frequency counter with a dictionary'), build: () => {
    const arr = Array.from({ length: 6 }, () => pickRandom(['rojo', 'azul', 'verde']));
    return { prompt: L(`Crea <code>colores = [${arr.map(c => `"${c}"`).join(', ')}]</code> y <code>frecuencia = {}</code>. Recorre con <code>for</code>: si <code>frecuencia.has(color)</code>, incrementa su valor, si no asígnale 1. Imprime <code>frecuencia</code>.`, `Create <code>colores = [${arr.map(c => `"${c}"`).join(', ')}]</code> and <code>frecuencia = {}</code>. Loop with <code>for</code>: if <code>frecuencia.has(color)</code>, increment its value, otherwise set it to 1. Print <code>frecuencia</code>.`),
      code: `var colores = [${arr.map(c => `"${c}"`).join(', ')}]\nvar frecuencia = {}\nfor color in colores:\n    if frecuencia.has(color):\n        frecuencia[color] += 1\n    else:\n        frecuencia[color] = 1\nprint(frecuencia)` };
  } },
  { id: 'diccionarios-23', difficulty: 'dificil', title: L('Buscar la clave de un valor máximo', 'Finding the key of the maximum value'), build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10) };
    return { prompt: L(`Crea <code>notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}</code>, <code>mejor = ""</code> y <code>maximo = -1</code>. Recorre <code>notas.keys()</code> con <code>for</code> y actualiza <code>mejor</code> y <code>maximo</code> cuando encuentres un valor mayor. Imprime <code>mejor</code>.`, `Create <code>notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}</code>, <code>mejor = ""</code> and <code>maximo = -1</code>. Loop over <code>notas.keys()</code> with <code>for</code> and update <code>mejor</code> and <code>maximo</code> whenever you find a greater value. Print <code>mejor</code>.`),
      code: `var notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}\nvar mejor = ""\nvar maximo = -1\nfor clave in notas.keys():\n    if notas[clave] > maximo:\n        maximo = notas[clave]\n        mejor = clave\nprint(mejor)` };
  } },
  { id: 'diccionarios-24', difficulty: 'dificil', title: L('Diccionario con función de acceso seguro', 'Dictionary with a safe access function'), build: () => {
    const stock = { manzana: randInt(1, 10) };
    const buscado = pickRandom(['manzana', 'pera']);
    return { prompt: L(`Crea <code>func obtener(dic, clave):</code> que retorne <code>dic[clave]</code> si <code>dic.has(clave)</code>, o <code>0</code> si no. Crea <code>stock = {"manzana": ${stock.manzana}}</code>. Imprime <code>obtener(stock, "${buscado}")</code>.`, `Create <code>func obtener(dic, clave):</code> that returns <code>dic[clave]</code> if <code>dic.has(clave)</code>, or <code>0</code> otherwise. Create <code>stock = {"manzana": ${stock.manzana}}</code>. Print <code>obtener(stock, "${buscado}")</code>.`),
      code: `func obtener(dic, clave):\n    if dic.has(clave):\n        return dic[clave]\n    return 0\nvar stock = {"manzana": ${stock.manzana}}\nprint(obtener(stock, "${buscado}"))` };
  } },
  { id: 'diccionarios-25', difficulty: 'dificil', title: L('Fusionar dos diccionarios', 'Merging two dictionaries'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea <code>base = {"vida": ${a}}</code> y <code>extra = {"mana": ${b}}</code>. Con un <code>for</code> sobre <code>extra.keys()</code>, agrega cada clave de <code>extra</code> a <code>base</code>. Imprime <code>base</code>.`, `Create <code>base = {"vida": ${a}}</code> and <code>extra = {"mana": ${b}}</code>. With a <code>for</code> over <code>extra.keys()</code>, add each key of <code>extra</code> to <code>base</code>. Print <code>base</code>.`),
      code: `var base = {"vida": ${a}}\nvar extra = {"mana": ${b}}\nfor clave in extra.keys():\n    base[clave] = extra[clave]\nprint(base)` };
  } },
  { id: 'diccionarios-26', difficulty: 'dificil', title: L('Diccionario de listas acumuladas', 'Dictionary of accumulated lists'), build: () => {
    const alumnos = [
      { nombre: pickRandom(['Ana', 'Kai']), curso: 'A' },
      { nombre: pickRandom(['Sol', 'Leo']), curso: 'B' },
      { nombre: pickRandom(['Mia', 'Tom']), curso: 'A' },
    ];
    const arrStr = '[' + alumnos.map(a => `{"nombre": "${a.nombre}", "curso": "${a.curso}"}`).join(', ') + ']';
    return { prompt: L(`Crea <code>alumnos = ${arrStr}</code> y <code>por_curso = {}</code>. Recorre con <code>for</code>: si <code>por_curso.has(a["curso"])</code>, agrega el nombre a esa lista con <code>.append()</code>; si no, crea la lista con ese nombre. Imprime <code>por_curso</code>.`, `Create <code>alumnos = ${arrStr}</code> and <code>por_curso = {}</code>. Loop with <code>for</code>: if <code>por_curso.has(a["curso"])</code>, add the name to that list with <code>.append()</code>; otherwise, create the list with that name. Print <code>por_curso</code>.`),
      code: `var alumnos = ${arrStr}\nvar por_curso = {}\nfor a in alumnos:\n    if por_curso.has(a["curso"]):\n        por_curso[a["curso"]].append(a["nombre"])\n    else:\n        por_curso[a["curso"]] = [a["nombre"]]\nprint(por_curso)` };
  } },
  { id: 'diccionarios-27', difficulty: 'dificil', title: L('Diccionario con valores calculados', 'Dictionary with computed values'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Crea <code>cuadrados = {}</code>. Usa un <code>for</code> con <code>range(1, ${n + 1})</code> para asignar <code>cuadrados[i] = i * i</code>. Imprime <code>cuadrados</code>.`, `Create <code>cuadrados = {}</code>. Use a <code>for</code> with <code>range(1, ${n + 1})</code> to assign <code>cuadrados[i] = i * i</code>. Print <code>cuadrados</code>.`),
      code: `var cuadrados = {}\nfor i in range(1, ${n + 1}):\n    cuadrados[i] = i * i\nprint(cuadrados)` };
  } },
  { id: 'diccionarios-28', difficulty: 'dificil', title: L('Verificar todas las claves requeridas', 'Checking all required keys'), build: () => {
    const config = { volumen: randInt(0, 100), dificultad: pickRandom(['facil', 'dificil']) };
    return { prompt: L(`Crea <code>config = {"volumen": ${config.volumen}, "dificultad": "${config.dificultad}"}</code> y <code>requeridas = ["volumen", "dificultad", "idioma"]</code>. Recorre <code>requeridas</code> con <code>for</code> y usa <code>if not config.has(clave): print("Falta: " + clave)</code> para cada una que falte.`, `Create <code>config = {"volumen": ${config.volumen}, "dificultad": "${config.dificultad}"}</code> and <code>requeridas = ["volumen", "dificultad", "idioma"]</code>. Loop over <code>requeridas</code> with <code>for</code> and use <code>if not config.has(clave): print("Falta: " + clave)</code> for each missing one.`),
      code: `var config = {"volumen": ${config.volumen}, "dificultad": "${config.dificultad}"}\nvar requeridas = ["volumen", "dificultad", "idioma"]\nfor clave in requeridas:\n    if not config.has(clave):\n        print("Falta: " + clave)` };
  } },
  { id: 'diccionarios-29', difficulty: 'dificil', title: L('Diccionario dentro de un array, buscando por clave', 'Dictionary inside an array, searching by key'), build: () => {
    const items = [
      { nombre: pickRandom(['espada', 'arco']), precio: randInt(10, 100) },
      { nombre: pickRandom(['escudo', 'poción']), precio: randInt(10, 100) },
    ];
    const buscado = items[0].nombre;
    return { prompt: L(`Crea <code>items = [{"nombre": "${items[0].nombre}", "precio": ${items[0].precio}}, {"nombre": "${items[1].nombre}", "precio": ${items[1].precio}}]</code>. Recorre con <code>for</code> e imprime el precio del ítem cuyo nombre sea <code>"${buscado}"</code>.`, `Create <code>items = [{"nombre": "${items[0].nombre}", "precio": ${items[0].precio}}, {"nombre": "${items[1].nombre}", "precio": ${items[1].precio}}]</code>. Loop with <code>for</code> and print the price of the item whose name is <code>"${buscado}"</code>.`),
      code: `var items = [{"nombre": "${items[0].nombre}", "precio": ${items[0].precio}}, {"nombre": "${items[1].nombre}", "precio": ${items[1].precio}}]\nfor item in items:\n    if item["nombre"] == "${buscado}":\n        print(item["precio"])` };
  } },
  { id: 'diccionarios-30', difficulty: 'dificil', title: L('Diccionario con clase como valor', 'Dictionary with a class as a value'), build: () => {
    const vida = randInt(50, 100);
    return { prompt: L(`Crea <code>class Jugador:</code> con <code>var vida</code> en <code>_init(v): self.vida = v</code>. Crea <code>equipo = {"principal": Jugador.new(${vida})}</code>. Imprime <code>equipo["principal"].vida</code>.`, `Create <code>class Jugador:</code> with <code>var vida</code> in <code>_init(v): self.vida = v</code>. Create <code>equipo = {"principal": Jugador.new(${vida})}</code>. Print <code>equipo["principal"].vida</code>.`),
      code: `class Jugador:\n    var vida\n    func _init(v):\n        self.vida = v\nvar equipo = {"principal": Jugador.new(${vida})}\nprint(equipo["principal"].vida)` };
  } },

  // ---- new experto (10) ----
  { id: 'diccionarios-31', difficulty: 'experto', title: L('Diccionario con match sobre sus valores', 'Dictionary with match on its values'), build: () => {
    const nivel = randInt(1, 3);
    return { prompt: L(`Crea <code>jugador = {"nivel": ${nivel}}</code>. Usa <code>match jugador["nivel"]:</code> con casos <code>1:</code>, <code>2:</code>, <code>3:</code> imprimiendo <code>"Novato"</code>, <code>"Intermedio"</code>, <code>"Experto"</code> respectivamente.`, `Create <code>jugador = {"nivel": ${nivel}}</code>. Use <code>match jugador["nivel"]:</code> with cases <code>1:</code>, <code>2:</code>, <code>3:</code> printing <code>"Novato"</code>, <code>"Intermedio"</code>, <code>"Experto"</code> respectively.`),
      code: `var jugador = {"nivel": ${nivel}}\nmatch jugador["nivel"]:\n    1:\n        print("Novato")\n    2:\n        print("Intermedio")\n    3:\n        print("Experto")` };
  } },
  { id: 'diccionarios-32', difficulty: 'experto', title: L('Diccionario anidado con modificación', 'Nested dictionary with modification'), build: () => {
    const vida = randInt(50, 100); const dano = randInt(1, 40);
    return { prompt: L(`Crea <code>jugador = {"nombre": "Kai", "stats": {"vida": ${vida}}}</code>. Resta ${dano} a <code>jugador["stats"]["vida"]</code> con <code>-=</code>. Imprime <code>jugador["stats"]["vida"]</code>.`, `Create <code>jugador = {"nombre": "Kai", "stats": {"vida": ${vida}}}</code>. Subtract ${dano} from <code>jugador["stats"]["vida"]</code> with <code>-=</code>. Print <code>jugador["stats"]["vida"]</code>.`),
      code: `var jugador = {"nombre": "Kai", "stats": {"vida": ${vida}}}\njugador["stats"]["vida"] -= ${dano}\nprint(jugador["stats"]["vida"])` };
  } },
  { id: 'diccionarios-33', difficulty: 'experto', title: L('Convertir diccionario a array de pares', 'Converting a dictionary to an array of pairs'), build: () => {
    const precios = { pan: randInt(1, 10), leche: randInt(1, 10) };
    return { prompt: L(`Crea <code>precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}</code> y <code>pares = []</code>. Recorre <code>precios.keys()</code> con <code>for</code> y agrega <code>[clave, precios[clave]]</code> a <code>pares</code> con <code>.append()</code>. Imprime <code>pares</code>.`, `Create <code>precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}</code> and <code>pares = []</code>. Loop over <code>precios.keys()</code> with <code>for</code> and add <code>[clave, precios[clave]]</code> to <code>pares</code> with <code>.append()</code>. Print <code>pares</code>.`),
      code: `var precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}\nvar pares = []\nfor clave in precios.keys():\n    pares.append([clave, precios[clave]])\nprint(pares)` };
  } },
  { id: 'diccionarios-34', difficulty: 'experto', title: L('Función que retorna un diccionario resumen', 'Function that returns a summary dictionary'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 30));
    return { prompt: L(`Crea <code>resumen(lista)</code> que retorne un diccionario con las claves <code>"suma"</code> (total con <code>for</code>) y <code>"cantidad"</code> (con <code>.size()</code>). Crea <code>numeros = [${arr.join(', ')}]</code>. Imprime <code>resumen(numeros)</code>.`, `Create <code>resumen(lista)</code> that returns a dictionary with the keys <code>"suma"</code> (total, using <code>for</code>) and <code>"cantidad"</code> (using <code>.size()</code>). Create <code>numeros = [${arr.join(', ')}]</code>. Print <code>resumen(numeros)</code>.`),
      code: `func resumen(lista):\n    var suma = 0\n    for v in lista:\n        suma += v\n    return {"suma": suma, "cantidad": lista.size()}\nvar numeros = [${arr.join(', ')}]\nprint(resumen(numeros))` };
  } },
  { id: 'diccionarios-35', difficulty: 'experto', title: L('Diccionario con claves dinámicas en bucle', 'Dictionary with dynamic keys in a loop'), build: () => {
    const nombres = ['Ana', 'Kai', 'Sol'];
    const edades = nombres.map(() => randInt(5, 80));
    return { prompt: L(`Crea <code>nombres = [${nombres.map(n => `"${n}"`).join(', ')}]</code> y <code>edades = [${edades.join(', ')}]</code>, y <code>personas = {}</code>. Usa un <code>for</code> con <code>range(nombres.size())</code> para asignar <code>personas[nombres[i]] = edades[i]</code>. Imprime <code>personas</code>.`, `Create <code>nombres = [${nombres.map(n => `"${n}"`).join(', ')}]</code> and <code>edades = [${edades.join(', ')}]</code>, and <code>personas = {}</code>. Use a <code>for</code> with <code>range(nombres.size())</code> to assign <code>personas[nombres[i]] = edades[i]</code>. Print <code>personas</code>.`),
      code: `var nombres = [${nombres.map(n => `"${n}"`).join(', ')}]\nvar edades = [${edades.join(', ')}]\nvar personas = {}\nfor i in range(nombres.size()):\n    personas[nombres[i]] = edades[i]\nprint(personas)` };
  } },
  { id: 'diccionarios-36', difficulty: 'experto', title: L('Contar claves que cumplen una condición', 'Counting keys that meet a condition'), build: () => {
    const stock = { manzana: randInt(0, 20), pera: randInt(0, 20), uva: randInt(0, 20) };
    return { prompt: L(`Crea <code>stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}, "uva": ${stock.uva}}</code> y <code>agotados = 0</code>. Recorre <code>stock.values()</code> con <code>for</code> y suma 1 a <code>agotados</code> por cada valor igual a 0. Imprime <code>agotados</code>.`, `Create <code>stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}, "uva": ${stock.uva}}</code> and <code>agotados = 0</code>. Loop over <code>stock.values()</code> with <code>for</code> and add 1 to <code>agotados</code> for each value equal to 0. Print <code>agotados</code>.`),
      code: `var stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}, "uva": ${stock.uva}}\nvar agotados = 0\nfor v in stock.values():\n    if v == 0:\n        agotados += 1\nprint(agotados)` };
  } },
  { id: 'diccionarios-37', difficulty: 'experto', title: L('Diccionario tipado', 'Typed dictionary'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea <code>var puntos: Dictionary = {"jugador1": ${a}, "jugador2": ${b}}</code> (diccionario tipado). Imprime la suma de sus valores con un <code>for</code>.`, `Create <code>var puntos: Dictionary = {"jugador1": ${a}, "jugador2": ${b}}</code> (typed dictionary). Print the sum of its values using a <code>for</code>.`),
      code: `var puntos: Dictionary = {"jugador1": ${a}, "jugador2": ${b}}\nvar suma = 0\nfor v in puntos.values():\n    suma += v\nprint(suma)` };
  } },
  { id: 'diccionarios-38', difficulty: 'experto', title: L('Diccionario con señal al vaciarse', 'Dictionary with a signal when it runs out'), build: () => {
    const stock = { pociones: randInt(1, 5) };
    return { prompt: L(`Crea <code>signal agotado</code> y <code>func on_agotado(): print("¡Sin pociones!")</code> (conéctala). Crea <code>stock = {"pociones": ${stock.pociones}}</code>. Usa <code>stock["pociones"] -= ${stock.pociones}</code> y luego, si <code>stock["pociones"] <= 0</code>, emite <code>agotado</code>.`, `Create <code>signal agotado</code> and <code>func on_agotado(): print("¡Sin pociones!")</code> (connect it). Create <code>stock = {"pociones": ${stock.pociones}}</code>. Use <code>stock["pociones"] -= ${stock.pociones}</code> and then, if <code>stock["pociones"] <= 0</code>, emit <code>agotado</code>.`),
      code: `signal agotado\nfunc on_agotado():\n    print("¡Sin pociones!")\nagotado.connect(on_agotado)\nvar stock = {"pociones": ${stock.pociones}}\nstock["pociones"] -= ${stock.pociones}\nif stock["pociones"] <= 0:\n    agotado.emit()` };
  } },
  { id: 'diccionarios-39', difficulty: 'experto', title: L('Diccionario con enum como clave de acceso', 'Dictionary with an enum as the access key'), build: () => {
    const idx = randInt(0, 1);
    return { prompt: L(`Crea <code>enum Dificultad { FACIL, DIFICIL }</code> y <code>tiempos = {0: 60, 1: 30}</code>. Crea <code>actual = ${idx}</code>. Imprime <code>tiempos[actual]</code>.`, `Create <code>enum Dificultad { FACIL, DIFICIL }</code> and <code>tiempos = {0: 60, 1: 30}</code>. Create <code>actual = ${idx}</code>. Print <code>tiempos[actual]</code>.`),
      code: `enum Dificultad { FACIL, DIFICIL }\nvar tiempos = {0: 60, 1: 30}\nvar actual = ${idx}\nprint(tiempos[actual])` };
  } },
  { id: 'diccionarios-40', difficulty: 'experto', title: L('Actualizar diccionario dentro de una función', 'Updating a dictionary inside a function'), build: () => {
    const vida = randInt(1, 50);
    return { prompt: L(`Crea <code>curar(personaje, cantidad)</code> que haga <code>personaje["vida"] += cantidad</code> (sin retornar nada, los diccionarios se pasan por referencia). Crea <code>p = {"vida": ${vida}}</code>, llama <code>curar(p, 20)</code>, e imprime <code>p["vida"]</code>.`, `Create <code>curar(personaje, cantidad)</code> that does <code>personaje["vida"] += cantidad</code> (without returning anything; dictionaries are passed by reference). Create <code>p = {"vida": ${vida}}</code>, call <code>curar(p, 20)</code>, and print <code>p["vida"]</code>.`),
      code: `func curar(personaje, cantidad):\n    personaje["vida"] += cantidad\nvar p = {"vida": ${vida}}\ncurar(p, 20)\nprint(p["vida"])` };
  } },

  // ---- new maestro (10) ----
  { id: 'diccionarios-41', difficulty: 'maestro', title: L('Sistema de inventario completo', 'Complete inventory system'), build: () => {
    const objetos = { espada: randInt(1, 5), pocion: randInt(1, 10), escudo: randInt(1, 3) };
    return { prompt: L(`Crea <code>inventario = {"espada": ${objetos.espada}, "pocion": ${objetos.pocion}, "escudo": ${objetos.escudo}}</code>. Crea <code>usar(inventario, item)</code> que retorne <code>false</code> si <code>not inventario.has(item) or inventario[item] <= 0</code>, o si no reste 1 a <code>inventario[item]</code> y retorne <code>true</code>. Imprime <code>usar(inventario, "pocion")</code> y luego <code>inventario["pocion"]</code>.`, `Create <code>inventario = {"espada": ${objetos.espada}, "pocion": ${objetos.pocion}, "escudo": ${objetos.escudo}}</code>. Create <code>usar(inventario, item)</code> that returns <code>false</code> if <code>not inventario.has(item) or inventario[item] <= 0</code>, otherwise subtracts 1 from <code>inventario[item]</code> and returns <code>true</code>. Print <code>usar(inventario, "pocion")</code> and then <code>inventario["pocion"]</code>.`),
      code: `var inventario = {"espada": ${objetos.espada}, "pocion": ${objetos.pocion}, "escudo": ${objetos.escudo}}\nfunc usar(inventario, item):\n    if not inventario.has(item) or inventario[item] <= 0:\n        return false\n    inventario[item] -= 1\n    return true\nprint(usar(inventario, "pocion"))\nprint(inventario["pocion"])` };
  } },
  { id: 'diccionarios-42', difficulty: 'maestro', title: L('Ordenar claves manualmente por valor', 'Manually sorting keys by value'), build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10) };
    return { prompt: L(`Crea <code>notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}</code> y <code>orden = notas.keys()</code>. Ordena <code>orden</code> manualmente de mayor a menor nota usando burbuja: dos <code>for</code> anidados comparando <code>notas[orden[j]]</code> con <code>notas[orden[j+1]]</code> e intercambiando posiciones si el segundo es mayor. Imprime <code>orden</code>.`, `Create <code>notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}</code> and <code>orden = notas.keys()</code>. Sort <code>orden</code> manually from highest to lowest grade using bubble sort: two nested <code>for</code> loops comparing <code>notas[orden[j]]</code> with <code>notas[orden[j+1]]</code> and swapping positions if the second is greater. Print <code>orden</code>.`),
      code: `var notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}\nvar orden = notas.keys()\nfor i in range(orden.size()):\n    for j in range(0, orden.size() - 1):\n        if notas[orden[j]] < notas[orden[j + 1]]:\n            var temp = orden[j]\n            orden[j] = orden[j + 1]\n            orden[j + 1] = temp\nprint(orden)` };
  } },
  { id: 'diccionarios-43', difficulty: 'maestro', title: L('Diccionario de diccionarios (base de datos simple)', 'Dictionary of dictionaries (simple database)'), build: () => {
    const p1 = { nombre: pickRandom(['Ana', 'Kai']), vida: randInt(50, 100) };
    const p2 = { nombre: pickRandom(['Sol', 'Leo']), vida: randInt(50, 100) };
    return { prompt: L(`Crea <code>jugadores = {"p1": {"nombre": "${p1.nombre}", "vida": ${p1.vida}}, "p2": {"nombre": "${p2.nombre}", "vida": ${p2.vida}}}</code> y <code>total = 0</code>. Recorre <code>jugadores.keys()</code> con <code>for</code> sumando <code>jugadores[clave]["vida"]</code> a <code>total</code>. Imprime <code>total</code>.`, `Create <code>jugadores = {"p1": {"nombre": "${p1.nombre}", "vida": ${p1.vida}}, "p2": {"nombre": "${p2.nombre}", "vida": ${p2.vida}}}</code> and <code>total = 0</code>. Loop over <code>jugadores.keys()</code> with <code>for</code>, adding <code>jugadores[clave]["vida"]</code> to <code>total</code>. Print <code>total</code>.`),
      code: `var jugadores = {"p1": {"nombre": "${p1.nombre}", "vida": ${p1.vida}}, "p2": {"nombre": "${p2.nombre}", "vida": ${p2.vida}}}\nvar total = 0\nfor clave in jugadores.keys():\n    total += jugadores[clave]["vida"]\nprint(total)` };
  } },
  { id: 'diccionarios-44', difficulty: 'maestro', title: L('Sistema de votación con diccionario', 'Voting system with a dictionary'), build: () => {
    const votos = Array.from({ length: 6 }, () => pickRandom(['A', 'B', 'C']));
    return { prompt: L(`Crea <code>votos = [${votos.map(v => `"${v}"`).join(', ')}]</code> y <code>conteo = {}</code>. Cuenta los votos con <code>for</code> (igual que un diccionario de frecuencias). Luego recorre <code>conteo.keys()</code> para encontrar la opción con más votos, guardándola en <code>ganador</code>. Imprime <code>ganador</code>.`, `Create <code>votos = [${votos.map(v => `"${v}"`).join(', ')}]</code> and <code>conteo = {}</code>. Count the votes with <code>for</code> (just like a frequency dictionary). Then loop over <code>conteo.keys()</code> to find the option with the most votes, storing it in <code>ganador</code>. Print <code>ganador</code>.`),
      code: `var votos = [${votos.map(v => `"${v}"`).join(', ')}]\nvar conteo = {}\nfor v in votos:\n    if conteo.has(v):\n        conteo[v] += 1\n    else:\n        conteo[v] = 1\nvar ganador = ""\nvar maximo = 0\nfor clave in conteo.keys():\n    if conteo[clave] > maximo:\n        maximo = conteo[clave]\n        ganador = clave\nprint(ganador)` };
  } },
  { id: 'diccionarios-45', difficulty: 'maestro', title: L('Clase que usa un diccionario interno', 'Class that uses an internal dictionary'), build: () => {
    const items = { oro: randInt(1, 100), plata: randInt(1, 100) };
    return { prompt: L(`Crea <code>class Billetera:</code> con <code>var monedas = {"oro": ${items.oro}, "plata": ${items.plata}}</code> y un método <code>total(): var suma = 0; for v in self.monedas.values(): suma += v; return suma</code> (con la indentación correcta de GDScript). Crea <code>b = Billetera.new()</code>. Imprime <code>b.total()</code>.`, `Create <code>class Billetera:</code> with <code>var monedas = {"oro": ${items.oro}, "plata": ${items.plata}}</code> and a method <code>total(): var suma = 0; for v in self.monedas.values(): suma += v; return suma</code> (with correct GDScript indentation). Create <code>b = Billetera.new()</code>. Print <code>b.total()</code>.`),
      code: `class Billetera:\n    var monedas = {"oro": ${items.oro}, "plata": ${items.plata}}\n    func total():\n        var suma = 0\n        for v in self.monedas.values():\n            suma += v\n        return suma\nvar b = Billetera.new()\nprint(b.total())` };
  } },
  { id: 'diccionarios-46', difficulty: 'maestro', title: L('Fusionar múltiples diccionarios con prioridad', 'Merging multiple dictionaries with priority'), build: () => {
    const base = { volumen: randInt(0, 100), dificultad: 'normal' };
    const usuario = { volumen: randInt(0, 100) };
    return { prompt: L(`Crea <code>base = {"volumen": ${base.volumen}, "dificultad": "normal"}</code> y <code>usuario = {"volumen": ${usuario.volumen}}</code>. Crea <code>final = base.duplicate()</code> y, recorriendo <code>usuario.keys()</code> con <code>for</code>, sobrescribe cada clave en <code>final</code> con el valor de <code>usuario</code> (el usuario tiene prioridad). Imprime <code>final</code>.`, `Create <code>base = {"volumen": ${base.volumen}, "dificultad": "normal"}</code> and <code>usuario = {"volumen": ${usuario.volumen}}</code>. Create <code>final = base.duplicate()</code> and, looping over <code>usuario.keys()</code> with <code>for</code>, overwrite each key in <code>final</code> with the value from <code>usuario</code> (the user takes priority). Print <code>final</code>.`),
      code: `var base = {"volumen": ${base.volumen}, "dificultad": "normal"}\nvar usuario = {"volumen": ${usuario.volumen}}\nvar final = base.duplicate()\nfor clave in usuario.keys():\n    final[clave] = usuario[clave]\nprint(final)` };
  } },
  { id: 'diccionarios-47', difficulty: 'maestro', title: L('Validación de esquema con match', 'Schema validation with match'), build: () => {
    const tipo = pickRandom(['espada', 'pocion', 'mapa']);
    return { prompt: L(`Crea <code>func validar_tipo(tipo): match tipo: "espada": return "arma"; "pocion": return "consumible"; _: return "desconocido"</code> (usa la sintaxis correcta con indentación de GDScript, con dos puntos y bloques). Crea <code>item = "${tipo}"</code>. Imprime <code>validar_tipo(item)</code>.`, `Create <code>func validar_tipo(tipo): match tipo: "espada": return "arma"; "pocion": return "consumible"; _: return "desconocido"</code> (use the correct GDScript syntax with indentation, colons and blocks). Create <code>item = "${tipo}"</code>. Print <code>validar_tipo(item)</code>.`),
      code: `func validar_tipo(tipo):\n    match tipo:\n        "espada":\n            return "arma"\n        "pocion":\n            return "consumible"\n        _:\n            return "desconocido"\nvar item = "${tipo}"\nprint(validar_tipo(item))` };
  } },
  { id: 'diccionarios-48', difficulty: 'maestro', title: L('Diccionario con array de instancias', 'Dictionary with an array of instances'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea <code>class Enemigo:</code> con <code>var vida</code> en <code>_init(v): self.vida = v</code>. Crea <code>sala = {"enemigos": [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]}</code> y <code>vivos = 0</code>. Recorre <code>sala["enemigos"]</code> con <code>for</code> sumando 1 a <code>vivos</code> por cada <code>e.vida > 0</code>. Imprime <code>vivos</code>.`, `Create <code>class Enemigo:</code> with <code>var vida</code> in <code>_init(v): self.vida = v</code>. Create <code>sala = {"enemigos": [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]}</code> and <code>vivos = 0</code>. Loop over <code>sala["enemigos"]</code> with <code>for</code>, adding 1 to <code>vivos</code> for each <code>e.vida > 0</code>. Print <code>vivos</code>.`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\nvar sala = {"enemigos": [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]}\nvar vivos = 0\nfor e in sala["enemigos"]:\n    if e.vida > 0:\n        vivos += 1\nprint(vivos)` };
  } },
  { id: 'diccionarios-49', difficulty: 'maestro', title: L('Estadísticas completas desde un diccionario', 'Complete statistics from a dictionary'), build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10), Leo: randInt(1, 10) };
    return { prompt: L(`Crea <code>notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}, "Leo": ${notas.Leo}}</code>. Crea una función <code>estadisticas(dic)</code> que retorne <code>{"promedio": suma/dic.size(), "cantidad": dic.size()}</code> (calculando <code>suma</code> con un <code>for</code> sobre <code>dic.values()</code>). Imprime <code>estadisticas(notas)</code>.`, `Create <code>notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}, "Leo": ${notas.Leo}}</code>. Create a function <code>estadisticas(dic)</code> that returns <code>{"promedio": suma/dic.size(), "cantidad": dic.size()}</code> (computing <code>suma</code> with a <code>for</code> over <code>dic.values()</code>). Print <code>estadisticas(notas)</code>.`),
      code: `var notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}, "Leo": ${notas.Leo}}\nfunc estadisticas(dic):\n    var suma = 0\n    for v in dic.values():\n        suma += v\n    return {"promedio": suma / dic.size(), "cantidad": dic.size()}\nprint(estadisticas(notas))` };
  } },
  { id: 'diccionarios-50', difficulty: 'maestro', title: L('Sistema de crafteo con diccionarios anidados', 'Crafting system with nested dictionaries'), build: () => {
    const madera = randInt(5, 20), piedra = randInt(1, 10);
    return { prompt: L(`Crea <code>receta = {"nombre": "Hacha", "materiales": {"madera": 3, "piedra": 1}}</code> y <code>inventario = {"madera": ${madera}, "piedra": ${piedra}}</code>. Crea <code>puede_craftear(inventario, receta)</code> que recorra <code>receta["materiales"].keys()</code> con <code>for</code>, retornando <code>false</code> si algún material falta o es insuficiente, o <code>true</code> si todos alcanzan. Imprime <code>puede_craftear(inventario, receta)</code>.`, `Create <code>receta = {"nombre": "Hacha", "materiales": {"madera": 3, "piedra": 1}}</code> and <code>inventario = {"madera": ${madera}, "piedra": ${piedra}}</code>. Create <code>puede_craftear(inventario, receta)</code> that loops over <code>receta["materiales"].keys()</code> with <code>for</code>, returning <code>false</code> if any material is missing or insufficient, or <code>true</code> if there is enough of everything. Print <code>puede_craftear(inventario, receta)</code>.`),
      code: `var receta = {"nombre": "Hacha", "materiales": {"madera": 3, "piedra": 1}}\nvar inventario = {"madera": ${madera}, "piedra": ${piedra}}\nfunc puede_craftear(inventario, receta):\n    for material in receta["materiales"].keys():\n        if not inventario.has(material) or inventario[material] < receta["materiales"][material]:\n            return false\n    return true\nprint(puede_craftear(inventario, receta))` };
  } },
];

const tipadoGenerators = [
  // ---- migrated originals ----
  { id: 'tipado-1', difficulty: 'facil', title: L('Variable tipada', 'Typed variable'), build: () => ({
    prompt: L('Declara <code>var edad: int = 12</code> e imprímela con <code>print(edad)</code>.', 'Declare <code>var edad: int = 12</code> and print it with <code>print(edad)</code>.'),
    code: 'var edad: int = 12\nprint(edad)' }) },
  { id: 'tipado-2', difficulty: 'facil', title: L('Constante simple', 'Simple constant'), build: () => ({
    prompt: L('Declara <code>const PI = 3</code> e imprímela.', 'Declare <code>const PI = 3</code> and print it.'),
    code: 'const PI = 3\nprint(PI)' }) },
  { id: 'tipado-3', difficulty: 'medio', title: L('Función con tipos', 'Function with types'), build: () => ({
    prompt: L('Crea <code>func doblar(n: int) -> int:</code> que retorne <code>n * 2</code>. Imprime <code>doblar(9)</code>.', 'Create <code>func doblar(n: int) -> int:</code> that returns <code>n * 2</code>. Print <code>doblar(9)</code>.'),
    code: 'func doblar(n: int) -> int:\n    return n * 2\nprint(doblar(9))' }) },
  { id: 'tipado-4', difficulty: 'medio', title: L('Enum con nombre', 'Named enum'), build: () => ({
    prompt: L('Crea <code>enum Color { ROJO, VERDE, AZUL }</code>. Imprime <code>Color.VERDE</code>.', 'Create <code>enum Color { ROJO, VERDE, AZUL }</code>. Print <code>Color.VERDE</code>.'),
    code: 'enum Color { ROJO, VERDE, AZUL }\nprint(Color.VERDE)' }) },
  { id: 'tipado-6', difficulty: 'medio', title: L('Constante inmutable', 'Immutable constant'), build: () => ({
    prompt: L('Crea <code>const LIMITE = 5</code> e imprímela directamente (sin intentar reasignarla, porque una constante no se puede modificar).', 'Create <code>const LIMITE = 5</code> and print it directly (without trying to reassign it, because a constant cannot be modified).'),
    code: 'const LIMITE = 5\nprint(LIMITE)' }) },
  { id: 'tipado-5', difficulty: 'dificil', title: L('Enum anónimo con valor inicial', 'Anonymous enum with an initial value'), build: () => ({
    prompt: L('Crea <code>enum { A = 10, B, C }</code> (sin nombre). Imprime <code>B</code> y luego <code>C</code>.', 'Create <code>enum { A = 10, B, C }</code> (unnamed). Print <code>B</code> and then <code>C</code>.'),
    code: 'enum { A = 10, B, C }\nprint(B)\nprint(C)' }) },

  // ---- new facil (4) ----
  { id: 'tipado-11', difficulty: 'facil', title: L('Variable de tipo float', 'Float variable'), build: () => {
    const n = randFloat1(1, 50);
    return { prompt: L(`Declara <code>var altura: float = ${n}</code> e imprímela.`, `Declare <code>var altura: float = ${n}</code> and print it.`),
      code: `var altura: float = ${n}\nprint(altura)` };
  } },
  { id: 'tipado-12', difficulty: 'facil', title: L('Variable de tipo String', 'String variable'), build: () => {
    const n = pickRandom(['Ana', 'Kai', 'Sol']);
    return { prompt: L(`Declara <code>var nombre: String = "${n}"</code> e imprímela.`, `Declare <code>var nombre: String = "${n}"</code> and print it.`),
      code: `var nombre: String = "${n}"\nprint(nombre)` };
  } },
  { id: 'tipado-13', difficulty: 'facil', title: L('Constante de texto', 'Text constant'), build: () => {
    const n = pickRandom(['GDScript', 'Godot', 'Videojuego']);
    return { prompt: L(`Declara <code>const NOMBRE_JUEGO = "${n}"</code> e imprímela.`, `Declare <code>const NOMBRE_JUEGO = "${n}"</code> and print it.`),
      code: `const NOMBRE_JUEGO = "${n}"\nprint(NOMBRE_JUEGO)` };
  } },
  { id: 'tipado-14', difficulty: 'facil', title: L('Variable de tipo bool', 'Bool variable'), build: () => {
    const v = pickRandom([true, false]);
    return { prompt: L(`Declara <code>var activo: bool = ${v}</code> e imprímela.`, `Declare <code>var activo: bool = ${v}</code> and print it.`),
      code: `var activo: bool = ${v}\nprint(activo)` };
  } },

  // ---- new medio (3) ----
  { id: 'tipado-15', difficulty: 'medio', title: L('Función con múltiples tipos', 'Function with multiple types'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea <code>func sumar(a: int, b: int) -> int:</code> que retorne <code>a + b</code>. Imprime <code>sumar(${a}, ${b})</code>.`, `Create <code>func sumar(a: int, b: int) -> int:</code> that returns <code>a + b</code>. Print <code>sumar(${a}, ${b})</code>.`),
      code: `func sumar(a: int, b: int) -> int:\n    return a + b\nprint(sumar(${a}, ${b}))` };
  } },
  { id: 'tipado-16', difficulty: 'medio', title: L('Enum con varios valores', 'Enum with several values'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea <code>enum Estado { IDLE, CORRIENDO, SALTANDO }</code>. Crea <code>actual = ${idx}</code>. Imprime <code>actual == Estado.CORRIENDO</code>.`, `Create <code>enum Estado { IDLE, CORRIENDO, SALTANDO }</code>. Create <code>actual = ${idx}</code>. Print <code>actual == Estado.CORRIENDO</code>.`),
      code: `enum Estado { IDLE, CORRIENDO, SALTANDO }\nvar actual = ${idx}\nprint(actual == Estado.CORRIENDO)` };
  } },
  { id: 'tipado-17', difficulty: 'medio', title: L('Constante usada en cálculo', 'Constant used in a calculation'), build: () => {
    const radio = randInt(1, 20);
    return { prompt: L(`Crea <code>const PI = 3</code> y <code>radio = ${radio}</code>. Imprime <code>PI * radio * radio</code> (aproximación del área de un círculo).`, `Create <code>const PI = 3</code> and <code>radio = ${radio}</code>. Print <code>PI * radio * radio</code> (an approximation of the area of a circle).`),
      code: `const PI = 3\nvar radio = ${radio}\nprint(PI * radio * radio)` };
  } },

  // ---- new dificil (5) ----
  { id: 'tipado-18', difficulty: 'dificil', title: L('Array tipado con elementos', 'Typed array with elements'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Declara <code>var numeros: Array[int] = [${arr.join(', ')}]</code>. Imprime <code>numeros.size()</code>.`, `Declare <code>var numeros: Array[int] = [${arr.join(', ')}]</code>. Print <code>numeros.size()</code>.`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nprint(numeros.size())` };
  } },
  { id: 'tipado-19', difficulty: 'dificil', title: L('Función con tipo de retorno String', 'Function with a String return type'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Crea <code>func describir(n: int) -> String:</code> que retorne <code>"El número es " + str(n)</code>. Imprime <code>describir(${n})</code>.`, `Create <code>func describir(n: int) -> String:</code> that returns <code>"El número es " + str(n)</code>. Print <code>describir(${n})</code>.`),
      code: `func describir(n: int) -> String:\n    return "El número es " + str(n)\nprint(describir(${n}))` };
  } },
  { id: 'tipado-20', difficulty: 'dificil', title: L('Enum usado en match', 'Enum used in match'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea <code>enum Color { ROJO, VERDE, AZUL }</code> y <code>actual = ${idx}</code>. Usa <code>match actual:</code> con casos <code>Color.ROJO:</code>, <code>Color.VERDE:</code>, <code>Color.AZUL:</code> que impriman <code>"Rojo"</code>, <code>"Verde"</code>, <code>"Azul"</code>.`, `Create <code>enum Color { ROJO, VERDE, AZUL }</code> and <code>actual = ${idx}</code>. Use <code>match actual:</code> with cases <code>Color.ROJO:</code>, <code>Color.VERDE:</code>, <code>Color.AZUL:</code> that print <code>"Rojo"</code>, <code>"Verde"</code>, <code>"Azul"</code>.`),
      code: `enum Color { ROJO, VERDE, AZUL }\nvar actual = ${idx}\nmatch actual:\n    Color.ROJO:\n        print("Rojo")\n    Color.VERDE:\n        print("Verde")\n    Color.AZUL:\n        print("Azul")` };
  } },
  { id: 'tipado-21', difficulty: 'dificil', title: L('Constante en un array', 'Constant in an array'), build: () => {
    const n = randInt(1, 10);
    return { prompt: L(`Crea <code>const MULTIPLICADOR = 3</code> y <code>numeros = [${n}, ${n + 1}, ${n + 2}]</code>. Usa <code>.map()</code> con una función que multiplique por <code>MULTIPLICADOR</code>, e imprime el resultado.`, `Create <code>const MULTIPLICADOR = 3</code> and <code>numeros = [${n}, ${n + 1}, ${n + 2}]</code>. Use <code>.map()</code> with a function that multiplies by <code>MULTIPLICADOR</code>, and print the result.`),
      code: `const MULTIPLICADOR = 3\nfunc escalar(n):\n    return n * MULTIPLICADOR\nvar numeros = [${n}, ${n + 1}, ${n + 2}]\nprint(numeros.map(escalar))` };
  } },
  { id: 'tipado-22', difficulty: 'dificil', title: L('Diccionario tipado con función', 'Typed dictionary with a function'), build: () => {
    const a = randInt(1, 30), b = randInt(1, 30);
    return { prompt: L(`Declara <code>var config: Dictionary = {"volumen": ${a}, "brillo": ${b}}</code>. Crea <code>func total(dic: Dictionary) -> int:</code> que sume sus valores con <code>for</code> y los retorne. Imprime <code>total(config)</code>.`, `Declare <code>var config: Dictionary = {"volumen": ${a}, "brillo": ${b}}</code>. Create <code>func total(dic: Dictionary) -> int:</code> that adds up its values with <code>for</code> and returns them. Print <code>total(config)</code>.`),
      code: `var config: Dictionary = {"volumen": ${a}, "brillo": ${b}}\nfunc total(dic: Dictionary) -> int:\n    var suma = 0\n    for v in dic.values():\n        suma += v\n    return suma\nprint(total(config))` };
  } },

  // ---- new experto (6) ----
  { id: 'tipado-23', difficulty: 'experto', title: L('Enum anónimo con aritmética', 'Anonymous enum with arithmetic'), build: () => {
    return { prompt: L(`Crea <code>enum { PRIMERO = 5, SEGUNDO, TERCERO }</code>. Imprime <code>PRIMERO + SEGUNDO + TERCERO</code> (todo en un solo <code>print()</code>).`, `Create <code>enum { PRIMERO = 5, SEGUNDO, TERCERO }</code>. Print <code>PRIMERO + SEGUNDO + TERCERO</code> (all in a single <code>print()</code>).`),
      code: `enum { PRIMERO = 5, SEGUNDO, TERCERO }\nprint(PRIMERO + SEGUNDO + TERCERO)` };
  } },
  { id: 'tipado-24', difficulty: 'experto', title: L('Función tipada dentro de una clase', 'Typed function inside a class'), build: () => {
    const a = randInt(2, 10), h = randInt(2, 10);
    return { prompt: L(`Crea <code>class Rectangulo:</code> con <code>var ancho: int</code> y <code>var alto: int</code> asignados en <code>_init(a: int, h: int):</code>, y <code>func area() -> int:</code> que retorne <code>self.ancho * self.alto</code>. Instancia con <code>${a}, ${h}</code> e imprime el área.`, `Create <code>class Rectangulo:</code> with <code>var ancho: int</code> and <code>var alto: int</code> assigned in <code>_init(a: int, h: int):</code>, and <code>func area() -> int:</code> that returns <code>self.ancho * self.alto</code>. Instantiate with <code>${a}, ${h}</code> and print the area.`),
      code: `class Rectangulo:\n    var ancho: int\n    var alto: int\n    func _init(a: int, h: int):\n        self.ancho = a\n        self.alto = h\n    func area() -> int:\n        return self.ancho * self.alto\nvar rect = Rectangulo.new(${a}, ${h})\nprint(rect.area())` };
  } },
  { id: 'tipado-25', difficulty: 'experto', title: L('Enum comparado con match múltiple', 'Enum compared with multiple match'), build: () => {
    const idx = randInt(0, 3);
    return { prompt: L(`Crea <code>enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }</code> y <code>item = ${idx}</code>. Usa <code>match item:</code> con un caso <code>Rareza.COMUN, Rareza.RARO:</code> que imprima <code>"Normal"</code>, y otro <code>Rareza.EPICO, Rareza.LEGENDARIO:</code> que imprima <code>"Especial"</code>.`, `Create <code>enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }</code> and <code>item = ${idx}</code>. Use <code>match item:</code> with one case <code>Rareza.COMUN, Rareza.RARO:</code> that prints <code>"Normal"</code>, and another <code>Rareza.EPICO, Rareza.LEGENDARIO:</code> that prints <code>"Especial"</code>.`),
      code: `enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }\nvar item = ${idx}\nmatch item:\n    Rareza.COMUN, Rareza.RARO:\n        print("Normal")\n    Rareza.EPICO, Rareza.LEGENDARIO:\n        print("Especial")` };
  } },
  { id: 'tipado-26', difficulty: 'experto', title: L('Constante compartida entre funciones', 'Constant shared between functions'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea <code>const BONUS = 10</code>, <code>func con_bonus(n): return n + BONUS</code> y <code>func sin_bonus(n): return n</code> (con la sintaxis correcta de GDScript). Imprime <code>con_bonus(${n})</code> y luego <code>sin_bonus(${n})</code>.`, `Create <code>const BONUS = 10</code>, <code>func con_bonus(n): return n + BONUS</code> and <code>func sin_bonus(n): return n</code> (with correct GDScript syntax). Print <code>con_bonus(${n})</code> and then <code>sin_bonus(${n})</code>.`),
      code: `const BONUS = 10\nfunc con_bonus(n):\n    return n + BONUS\nfunc sin_bonus(n):\n    return n\nprint(con_bonus(${n}))\nprint(sin_bonus(${n}))` };
  } },
  { id: 'tipado-27', difficulty: 'experto', title: L('Array tipado filtrado', 'Filtered typed array'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(-10, 10));
    return { prompt: L(`Declara <code>var numeros: Array[int] = [${arr.join(', ')}]</code>. Crea <code>func es_positivo(n: int) -> bool:</code> que retorne <code>n > 0</code>. Imprime <code>numeros.filter(es_positivo)</code>.`, `Declare <code>var numeros: Array[int] = [${arr.join(', ')}]</code>. Create <code>func es_positivo(n: int) -> bool:</code> that returns <code>n > 0</code>. Print <code>numeros.filter(es_positivo)</code>.`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nfunc es_positivo(n: int) -> bool:\n    return n > 0\nprint(numeros.filter(es_positivo))` };
  } },
  { id: 'tipado-28', difficulty: 'experto', title: L('Clase con enum interno usado en método', 'Class with an inner enum used in a method'), build: () => {
    const idx = randInt(0, 1);
    return { prompt: L(`Crea <code>enum Clase { GUERRERO, MAGO }</code>. Crea <code>class Personaje:</code> con <code>var clase: int</code> en <code>_init(c: int): self.clase = c</code>, y un método <code>describir(): if self.clase == Clase.GUERRERO: return "Guerrero"; else: return "Mago"</code> (con la sintaxis correcta de GDScript). Instancia <code>Personaje.new(${idx})</code> e imprime <code>.describir()</code>.`, `Create <code>enum Clase { GUERRERO, MAGO }</code>. Create <code>class Personaje:</code> with <code>var clase: int</code> in <code>_init(c: int): self.clase = c</code>, and a method <code>describir(): if self.clase == Clase.GUERRERO: return "Guerrero"; else: return "Mago"</code> (with correct GDScript syntax). Instantiate <code>Personaje.new(${idx})</code> and print <code>.describir()</code>.`),
      code: `enum Clase { GUERRERO, MAGO }\nclass Personaje:\n    var clase: int\n    func _init(c: int):\n        self.clase = c\n    func describir():\n        if self.clase == Clase.GUERRERO:\n            return "Guerrero"\n        else:\n            return "Mago"\nvar p = Personaje.new(${idx})\nprint(p.describir())` };
  } },

  // ---- new maestro (6) ----
  { id: 'tipado-29', difficulty: 'maestro', title: L('Sistema de rareza con enum, match y función tipada', 'Rarity system with enum, match and a typed function'), build: () => {
    const idx = randInt(0, 3);
    return { prompt: L(`Crea <code>enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }</code> y <code>func color_de(r: int) -> String:</code> que use <code>match r:</code> con casos para cada rareza retornando <code>"gris"</code>, <code>"azul"</code>, <code>"morado"</code>, <code>"dorado"</code> respectivamente. Crea <code>item = ${idx}</code>. Imprime <code>color_de(item)</code>.`, `Create <code>enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }</code> and <code>func color_de(r: int) -> String:</code> that uses <code>match r:</code> with a case for each rarity returning <code>"gris"</code>, <code>"azul"</code>, <code>"morado"</code>, <code>"dorado"</code> respectively. Create <code>item = ${idx}</code>. Print <code>color_de(item)</code>.`),
      code: `enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }\nfunc color_de(r: int) -> String:\n    match r:\n        Rareza.COMUN:\n            return "gris"\n        Rareza.RARO:\n            return "azul"\n        Rareza.EPICO:\n            return "morado"\n        Rareza.LEGENDARIO:\n            return "dorado"\nvar item = ${idx}\nprint(color_de(item))` };
  } },
  { id: 'tipado-30', difficulty: 'maestro', title: L('Clase con constante de clase y validación tipada', 'Class with a class constant and typed validation'), build: () => {
    const vida = randInt(1, 150);
    return { prompt: L(`Crea <code>const VIDA_MAXIMA = 100</code>. Crea <code>class Personaje:</code> con <code>var vida: int</code> en <code>_init(v: int): self.vida = min(v, VIDA_MAXIMA)</code> (usando la constante global para limitar el valor). Instancia <code>Personaje.new(${vida})</code> e imprime <code>.vida</code>.`, `Create <code>const VIDA_MAXIMA = 100</code>. Create <code>class Personaje:</code> with <code>var vida: int</code> in <code>_init(v: int): self.vida = min(v, VIDA_MAXIMA)</code> (using the global constant to cap the value). Instantiate <code>Personaje.new(${vida})</code> and print <code>.vida</code>.`),
      code: `const VIDA_MAXIMA = 100\nclass Personaje:\n    var vida: int\n    func _init(v: int):\n        self.vida = min(v, VIDA_MAXIMA)\nvar p = Personaje.new(${vida})\nprint(p.vida)` };
  } },
  { id: 'tipado-31', difficulty: 'maestro', title: L('Pipeline tipado completo', 'Complete typed pipeline'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 20));
    arr[randInt(0, 4)] = randInt(1, 10) * 2;   // al menos un par: si el filter queda vacío, reduce() falla
    return { prompt: L(`Declara <code>var numeros: Array[int] = [${arr.join(', ')}]</code>. Crea <code>func es_par(n: int) -> bool:</code> que retorne <code>n % 2 == 0</code>, <code>func cuadrado(n: int) -> int:</code> que retorne <code>n * n</code>, y <code>func sumar(a: int, b: int) -> int:</code> que retorne <code>a + b</code>. Imprime <code>numeros.filter(es_par).map(cuadrado).reduce(sumar)</code>.`, `Declare <code>var numeros: Array[int] = [${arr.join(', ')}]</code>. Create <code>func es_par(n: int) -> bool:</code> that returns <code>n % 2 == 0</code>, <code>func cuadrado(n: int) -> int:</code> that returns <code>n * n</code>, and <code>func sumar(a: int, b: int) -> int:</code> that returns <code>a + b</code>. Print <code>numeros.filter(es_par).map(cuadrado).reduce(sumar)</code>.`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nfunc es_par(n: int) -> bool:\n    return n % 2 == 0\nfunc cuadrado(n: int) -> int:\n    return n * n\nfunc sumar(a: int, b: int) -> int:\n    return a + b\nprint(numeros.filter(es_par).map(cuadrado).reduce(sumar))` };
  } },
  { id: 'tipado-32', difficulty: 'maestro', title: L('Enum anónimo usado como índice de array', 'Anonymous enum used as an array index'), build: () => {
    const nombres = ['Lunes', 'Martes', 'Miércoles'];
    return { prompt: L(`Crea <code>enum { LUN = 0, MAR, MIE }</code> y <code>dias = ["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]</code>. Imprime <code>dias[MAR]</code>.`, `Create <code>enum { LUN = 0, MAR, MIE }</code> and <code>dias = ["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]</code>. Print <code>dias[MAR]</code>.`),
      code: `enum { LUN = 0, MAR, MIE }\nvar dias = ["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]\nprint(dias[MAR])` };
  } },
  { id: 'tipado-33', difficulty: 'maestro', title: L('Señal global combinada con una clase tipada', 'Global signal combined with a typed class'), build: () => {
    const vida = randInt(1, 20); const dano = randInt(15, 30);
    return { prompt: L(`Crea <code>signal murio</code> y <code>func on_murio(): print("Personaje derrotado")</code> (conéctala a la señal). Crea <code>class Personaje:</code> con <code>var vida: int</code> en <code>_init(v: int): self.vida = v</code>, y <code>func recibir_dano(cantidad: int):</code> que reste de <code>self.vida</code> y retorne <code>self.vida</code>. Instancia <code>p = Personaje.new(${vida})</code>. Si <code>p.recibir_dano(${dano}) <= 0</code>, emite <code>murio</code>.`, `Create <code>signal murio</code> and <code>func on_murio(): print("Personaje derrotado")</code> (connect it to the signal). Create <code>class Personaje:</code> with <code>var vida: int</code> in <code>_init(v: int): self.vida = v</code>, and <code>func recibir_dano(cantidad: int):</code> that subtracts from <code>self.vida</code> and returns <code>self.vida</code>. Instantiate <code>p = Personaje.new(${vida})</code>. If <code>p.recibir_dano(${dano}) <= 0</code>, emit <code>murio</code>.`),
      code: `signal murio\nfunc on_murio():\n    print("Personaje derrotado")\nmurio.connect(on_murio)\nclass Personaje:\n    var vida: int\n    func _init(v: int):\n        self.vida = v\n    func recibir_dano(cantidad: int):\n        self.vida -= cantidad\n        return self.vida\nvar p = Personaje.new(${vida})\nif p.recibir_dano(${dano}) <= 0:\n    murio.emit()` };
  } },
  { id: 'tipado-34', difficulty: 'maestro', title: L('Función genérica con validación de tipo simulada', 'Generic function with simulated type validation'), build: () => {
    const n = randInt(-20, 20);
    return { prompt: L(`Crea <code>func clasificar_tipado(n: int) -> String:</code> que retorne <code>"cero"</code> si <code>n == 0</code>, <code>"positivo"</code> si <code>n > 0</code>, o <code>"negativo"</code> si no (con <code>if/elif/else</code> y <code>return</code>). Imprime <code>clasificar_tipado(${n})</code>.`, `Create <code>func clasificar_tipado(n: int) -> String:</code> that returns <code>"cero"</code> if <code>n == 0</code>, <code>"positivo"</code> if <code>n > 0</code>, or <code>"negativo"</code> otherwise (using <code>if/elif/else</code> and <code>return</code>). Print <code>clasificar_tipado(${n})</code>.`),
      code: `func clasificar_tipado(n: int) -> String:\n    if n == 0:\n        return "cero"\n    elif n > 0:\n        return "positivo"\n    else:\n        return "negativo"\nprint(clasificar_tipado(${n}))` };
  } },
];

const clasesGenerators = [
  // ---- migrated originals ----
  { id: 'clases-1', difficulty: 'facil', title: L('Clase con un campo', 'Class with one field'), build: () => ({
    prompt: L('Crea <code>class Punto:</code> con <code>var x = 0</code>. Instancia con <code>p = Punto.new()</code> e imprime <code>p.x</code>.', 'Create <code>class Punto:</code> with <code>var x = 0</code>. Instantiate it with <code>p = Punto.new()</code> and print <code>p.x</code>.'),
    code: 'class Punto:\n    var x = 0\nvar p = Punto.new()\nprint(p.x)' }) },
  { id: 'clases-2', difficulty: 'facil', title: L('Constructor _init', 'The _init constructor'), build: () => ({
    prompt: L('Crea <code>class Jugador:</code> con <code>var nombre = ""</code> y <code>func _init(n):</code> que asigne <code>self.nombre = n</code>. Instancia <code>Jugador.new("Ana")</code> e imprime <code>.nombre</code>.', 'Create <code>class Jugador:</code> with <code>var nombre = ""</code> and <code>func _init(n):</code> that assigns <code>self.nombre = n</code>. Instantiate <code>Jugador.new("Ana")</code> and print <code>.nombre</code>.'),
    code: 'class Jugador:\n    var nombre = ""\n    func _init(n):\n        self.nombre = n\nvar j = Jugador.new("Ana")\nprint(j.nombre)' }) },
  { id: 'clases-3', difficulty: 'medio', title: L('Método que modifica un campo', 'Method that modifies a field'), build: () => ({
    prompt: L('Crea <code>class Contador:</code> con <code>var valor = 0</code> y un método <code>func sumar():</code> que haga <code>self.valor += 1</code>. Llama a <code>sumar()</code> tres veces e imprime <code>.valor</code>.', 'Create <code>class Contador:</code> with <code>var valor = 0</code> and a method <code>func sumar():</code> that does <code>self.valor += 1</code>. Call <code>sumar()</code> three times and print <code>.valor</code>.'),
    code: 'class Contador:\n    var valor = 0\n    func sumar():\n        self.valor += 1\nvar c = Contador.new()\nc.sumar()\nc.sumar()\nc.sumar()\nprint(c.valor)' }) },
  { id: 'clases-4', difficulty: 'medio', title: L('Método con retorno', 'Method with a return value'), build: () => ({
    prompt: L('Crea <code>class Rectangulo:</code> con <code>var ancho</code> y <code>var alto</code> asignados en <code>_init(a, h)</code>, y un método <code>area()</code> que retorne <code>self.ancho * self.alto</code>. Instancia con <code>4, 5</code> e imprime el área.', 'Create <code>class Rectangulo:</code> with <code>var ancho</code> and <code>var alto</code> assigned in <code>_init(a, h)</code>, and a method <code>area()</code> that returns <code>self.ancho * self.alto</code>. Instantiate with <code>4, 5</code> and print the area.'),
    code: 'class Rectangulo:\n    var ancho\n    var alto\n    func _init(a, h):\n        self.ancho = a\n        self.alto = h\n    func area():\n        return self.ancho * self.alto\nvar r = Rectangulo.new(4, 5)\nprint(r.area())' }) },
  { id: 'clases-5', difficulty: 'dificil', title: L('Herencia con extends', 'Inheritance with extends'), build: () => ({
    prompt: L('Crea <code>class Animal:</code> con método <code>hablar()</code> que retorne <code>"..."</code>. Crea <code>class Gato:</code> con <code>extends Animal</code> que sobrescriba <code>hablar()</code> para retornar <code>"Miau"</code>. Instancia <code>Gato.new()</code> e imprime <code>.hablar()</code>.', 'Create <code>class Animal:</code> with a method <code>hablar()</code> that returns <code>"..."</code>. Create <code>class Gato:</code> with <code>extends Animal</code> that overrides <code>hablar()</code> to return <code>"Miau"</code>. Instantiate <code>Gato.new()</code> and print <code>.hablar()</code>.'),
    code: 'class Animal:\n    func hablar():\n        return "..."\nclass Gato:\n    extends Animal\n    func hablar():\n        return "Miau"\nvar g = Gato.new()\nprint(g.hablar())' }) },
  { id: 'clases-6', difficulty: 'dificil', title: L('Herencia con campo heredado', 'Inheritance with an inherited field'), build: () => ({
    prompt: L('Crea <code>class Personaje:</code> con <code>var vida = 100</code>. Crea <code>class Heroe:</code> con <code>extends Personaje</code> y un método <code>esta_vivo()</code> que retorne <code>self.vida > 0</code>. Instancia <code>Heroe.new()</code> e imprime <code>.vida</code> y luego <code>.esta_vivo()</code>.', 'Create <code>class Personaje:</code> with <code>var vida = 100</code>. Create <code>class Heroe:</code> with <code>extends Personaje</code> and a method <code>esta_vivo()</code> that returns <code>self.vida > 0</code>. Instantiate <code>Heroe.new()</code> and print <code>.vida</code> and then <code>.esta_vivo()</code>.'),
    code: 'class Personaje:\n    var vida = 100\nclass Heroe:\n    extends Personaje\n    func esta_vivo():\n        return self.vida > 0\nvar h = Heroe.new()\nprint(h.vida)\nprint(h.esta_vivo())' }) },

  // ---- new facil (4) ----
  { id: 'clases-11', difficulty: 'facil', title: L('Clase con campo numérico', 'Class with a numeric field'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Crea <code>class Nivel:</code> con <code>var valor = ${n}</code>. Instancia <code>n = Nivel.new()</code> e imprime <code>n.valor</code>.`, `Create <code>class Nivel:</code> with <code>var valor = ${n}</code>. Instantiate <code>n = Nivel.new()</code> and print <code>n.valor</code>.`),
      code: `class Nivel:\n    var valor = ${n}\nvar n = Nivel.new()\nprint(n.valor)` };
  } },
  { id: 'clases-12', difficulty: 'facil', title: L('Clase con dos campos', 'Class with two fields'), build: () => {
    const nombre = pickRandom(['Kai', 'Ana', 'Sol']); const nivel = randInt(1, 50);
    return { prompt: L(`Crea <code>class Personaje:</code> con <code>var nombre = "${nombre}"</code> y <code>var nivel = ${nivel}</code>. Instancia <code>p = Personaje.new()</code> e imprime <code>p.nombre</code> y luego <code>p.nivel</code>.`, `Create <code>class Personaje:</code> with <code>var nombre = "${nombre}"</code> and <code>var nivel = ${nivel}</code>. Instantiate <code>p = Personaje.new()</code> and print <code>p.nombre</code> and then <code>p.nivel</code>.`),
      code: `class Personaje:\n    var nombre = "${nombre}"\n    var nivel = ${nivel}\nvar p = Personaje.new()\nprint(p.nombre)\nprint(p.nivel)` };
  } },
  { id: 'clases-13', difficulty: 'facil', title: L('Modificar un campo directamente', 'Modifying a field directly'), build: () => {
    const inicio = randInt(1, 20); const nuevo = randInt(21, 50);
    return { prompt: L(`Crea <code>class Contador:</code> con <code>var valor = ${inicio}</code>. Instancia <code>c = Contador.new()</code>, asigna <code>c.valor = ${nuevo}</code> directamente, e imprime <code>c.valor</code>.`, `Create <code>class Contador:</code> with <code>var valor = ${inicio}</code>. Instantiate <code>c = Contador.new()</code>, assign <code>c.valor = ${nuevo}</code> directly, and print <code>c.valor</code>.`),
      code: `class Contador:\n    var valor = ${inicio}\nvar c = Contador.new()\nc.valor = ${nuevo}\nprint(c.valor)` };
  } },
  { id: 'clases-14', difficulty: 'facil', title: L('Método simple sin parámetros', 'Simple method without parameters'), build: () => {
    const msg = pickRandom(['¡Hola!', '¡A jugar!', '¡Buena suerte!']);
    return { prompt: L(`Crea <code>class Saludador:</code> con un método <code>saludar()</code> que retorne <code>"${msg}"</code>. Instancia <code>s = Saludador.new()</code> e imprime <code>s.saludar()</code>.`, `Create <code>class Saludador:</code> with a method <code>saludar()</code> that returns <code>"${msg}"</code>. Instantiate <code>s = Saludador.new()</code> and print <code>s.saludar()</code>.`),
      code: `class Saludador:\n    func saludar():\n        return "${msg}"\nvar s = Saludador.new()\nprint(s.saludar())` };
  } },

  // ---- new medio (4) ----
  { id: 'clases-15', difficulty: 'medio', title: L('Método con parámetro', 'Method with a parameter'), build: () => {
    const inicio = randInt(1, 20), inc = randInt(1, 10);
    return { prompt: L(`Crea <code>class Contador:</code> con <code>var valor = ${inicio}</code> y un método <code>sumar(cantidad):</code> que haga <code>self.valor += cantidad</code>. Instancia <code>c = Contador.new()</code>, llama <code>c.sumar(${inc})</code> e imprime <code>c.valor</code>.`, `Create <code>class Contador:</code> with <code>var valor = ${inicio}</code> and a method <code>sumar(cantidad):</code> that does <code>self.valor += cantidad</code>. Instantiate <code>c = Contador.new()</code>, call <code>c.sumar(${inc})</code> and print <code>c.valor</code>.`),
      code: `class Contador:\n    var valor = ${inicio}\n    func sumar(cantidad):\n        self.valor += cantidad\nvar c = Contador.new()\nc.sumar(${inc})\nprint(c.valor)` };
  } },
  { id: 'clases-16', difficulty: 'medio', title: L('Dos instancias independientes', 'Two independent instances'), build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: L(`Crea <code>class Jugador:</code> con <code>var vida = 100</code> en <code>_init(v): self.vida = v</code> (con la sintaxis correcta). Instancia <code>j1 = Jugador.new(${a})</code> y <code>j2 = Jugador.new(${b})</code>. Imprime <code>j1.vida</code> y luego <code>j2.vida</code>.`, `Create <code>class Jugador:</code> with <code>var vida = 100</code> in <code>_init(v): self.vida = v</code> (with correct syntax). Instantiate <code>j1 = Jugador.new(${a})</code> and <code>j2 = Jugador.new(${b})</code>. Print <code>j1.vida</code> and then <code>j2.vida</code>.`),
      code: `class Jugador:\n    var vida = 100\n    func _init(v):\n        self.vida = v\nvar j1 = Jugador.new(${a})\nvar j2 = Jugador.new(${b})\nprint(j1.vida)\nprint(j2.vida)` };
  } },
  { id: 'clases-17', difficulty: 'medio', title: L('Método que usa condicionales', 'Method that uses conditionals'), build: () => {
    const vida = randInt(0, 100);
    return { prompt: L(`Crea <code>class Personaje:</code> con <code>var vida</code> en <code>_init(v): self.vida = v</code>, y un método <code>estado():</code> que retorne <code>"Vivo"</code> si <code>self.vida > 0</code> o <code>"Muerto"</code> si no. Instancia <code>Personaje.new(${vida})</code> e imprime <code>.estado()</code>.`, `Create <code>class Personaje:</code> with <code>var vida</code> in <code>_init(v): self.vida = v</code>, and a method <code>estado():</code> that returns <code>"Vivo"</code> if <code>self.vida > 0</code> or <code>"Muerto"</code> otherwise. Instantiate <code>Personaje.new(${vida})</code> and print <code>.estado()</code>.`),
      code: `class Personaje:\n    var vida\n    func _init(v):\n        self.vida = v\n    func estado():\n        if self.vida > 0:\n            return "Vivo"\n        else:\n            return "Muerto"\nvar p = Personaje.new(${vida})\nprint(p.estado())` };
  } },
  { id: 'clases-18', difficulty: 'medio', title: L('Clase con campo de tipo array', 'Class with an array field'), build: () => {
    const items = ['espada', 'escudo', 'poción'];
    return { prompt: L(`Crea <code>class Mochila:</code> con <code>var objetos = ["${items[0]}", "${items[1]}"]</code>. Instancia <code>m = Mochila.new()</code>, agrega <code>"${items[2]}"</code> con <code>.append()</code> sobre <code>m.objetos</code>, e imprime <code>m.objetos</code>.`, `Create <code>class Mochila:</code> with <code>var objetos = ["${items[0]}", "${items[1]}"]</code>. Instantiate <code>m = Mochila.new()</code>, add <code>"${items[2]}"</code> with <code>.append()</code> on <code>m.objetos</code>, and print <code>m.objetos</code>.`),
      code: `class Mochila:\n    var objetos = ["${items[0]}", "${items[1]}"]\nvar m = Mochila.new()\nm.objetos.append("${items[2]}")\nprint(m.objetos)` };
  } },

  // ---- new dificil (4) ----
  { id: 'clases-19', difficulty: 'dificil', title: L('Herencia con método que llama al del padre parcialmente', 'Inheritance with a method that partially calls the parent\'s'), build: () => {
    const vida = randInt(1, 100);
    return { prompt: L(`Crea <code>class Animal:</code> con <code>var vida = ${vida}</code> y un método <code>describir(): return "Vida: " + str(self.vida)</code>. Crea <code>class Perro:</code> con <code>extends Animal</code> y un método <code>ladrar(): return "Guau"</code>. Instancia <code>p = Perro.new()</code>. Imprime <code>p.describir()</code> y luego <code>p.ladrar()</code>.`, `Create <code>class Animal:</code> with <code>var vida = ${vida}</code> and a method <code>describir(): return "Vida: " + str(self.vida)</code>. Create <code>class Perro:</code> with <code>extends Animal</code> and a method <code>ladrar(): return "Guau"</code>. Instantiate <code>p = Perro.new()</code>. Print <code>p.describir()</code> and then <code>p.ladrar()</code>.`),
      code: `class Animal:\n    var vida = ${vida}\n    func describir():\n        return "Vida: " + str(self.vida)\nclass Perro:\n    extends Animal\n    func ladrar():\n        return "Guau"\nvar p = Perro.new()\nprint(p.describir())\nprint(p.ladrar())` };
  } },
  { id: 'clases-20', difficulty: 'dificil', title: L('Clase con método que usa un bucle', 'Class with a method that uses a loop'), build: () => {
    const n = randInt(3, 8);
    return { prompt: L(`Crea <code>class Calculadora:</code> con un método <code>sumar_hasta(n):</code> que use un <code>for</code> con <code>range(1, n + 1)</code> para acumular la suma en una variable local y la retorne. Instancia <code>c = Calculadora.new()</code> e imprime <code>c.sumar_hasta(${n})</code>.`, `Create <code>class Calculadora:</code> with a method <code>sumar_hasta(n):</code> that uses a <code>for</code> with <code>range(1, n + 1)</code> to accumulate the sum in a local variable and returns it. Instantiate <code>c = Calculadora.new()</code> and print <code>c.sumar_hasta(${n})</code>.`),
      code: `class Calculadora:\n    func sumar_hasta(n):\n        var total = 0\n        for i in range(1, n + 1):\n            total += i\n        return total\nvar c = Calculadora.new()\nprint(c.sumar_hasta(${n}))` };
  } },
  { id: 'clases-21', difficulty: 'dificil', title: L('Clase con array de instancias de otra clase', 'Class with an array of instances of another class'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea <code>class Enemigo:</code> con <code>var vida</code> en <code>_init(v): self.vida = v</code>. Crea <code>enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]</code> y <code>total = 0</code>. Con un <code>for</code>, suma <code>e.vida</code> de cada uno a <code>total</code>. Imprime <code>total</code>.`, `Create <code>class Enemigo:</code> with <code>var vida</code> in <code>_init(v): self.vida = v</code>. Create <code>enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]</code> and <code>total = 0</code>. With a <code>for</code>, add the <code>e.vida</code> of each one to <code>total</code>. Print <code>total</code>.`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\nvar enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]\nvar total = 0\nfor e in enemigos:\n    total += e.vida\nprint(total)` };
  } },
  { id: 'clases-22', difficulty: 'dificil', title: L('Herencia de tres niveles', 'Three-level inheritance'), build: () => {
    const vida = randInt(1, 100);
    return { prompt: L(`Crea <code>class Ser:</code> con <code>var vida = ${vida}</code>. Crea <code>class Animal:</code> con <code>extends Ser</code> y método <code>tipo(): return "Animal"</code>. Crea <code>class Gato:</code> con <code>extends Animal</code> y método <code>sonido(): return "Miau"</code>. Instancia <code>g = Gato.new()</code>. Imprime <code>g.vida</code>, <code>g.tipo()</code> y <code>g.sonido()</code> (cada uno en su propia línea).`, `Create <code>class Ser:</code> with <code>var vida = ${vida}</code>. Create <code>class Animal:</code> with <code>extends Ser</code> and a method <code>tipo(): return "Animal"</code>. Create <code>class Gato:</code> with <code>extends Animal</code> and a method <code>sonido(): return "Miau"</code>. Instantiate <code>g = Gato.new()</code>. Print <code>g.vida</code>, <code>g.tipo()</code> and <code>g.sonido()</code> (each on its own line).`),
      code: `class Ser:\n    var vida = ${vida}\nclass Animal:\n    extends Ser\n    func tipo():\n        return "Animal"\nclass Gato:\n    extends Animal\n    func sonido():\n        return "Miau"\nvar g = Gato.new()\nprint(g.vida)\nprint(g.tipo())\nprint(g.sonido())` };
  } },

  // ---- new experto (6) ----
  { id: 'clases-23', difficulty: 'experto', title: L('Clase con método que usa otro método propio', 'Class with a method that uses another of its own methods'), build: () => {
    const ancho = randInt(2, 10), alto = randInt(2, 10);
    return { prompt: L(`Crea <code>class Rectangulo:</code> con <code>var ancho</code> y <code>var alto</code> en <code>_init(a, h)</code>, un método <code>area(): return self.ancho * self.alto</code>, y un método <code>perimetro(): return 2 * self.ancho + 2 * self.alto</code>. Instancia <code>Rectangulo.new(${ancho}, ${alto})</code>. Imprime <code>.area()</code> y luego <code>.perimetro()</code>.`, `Create <code>class Rectangulo:</code> with <code>var ancho</code> and <code>var alto</code> in <code>_init(a, h)</code>, a method <code>area(): return self.ancho * self.alto</code>, and a method <code>perimetro(): return 2 * self.ancho + 2 * self.alto</code>. Instantiate <code>Rectangulo.new(${ancho}, ${alto})</code>. Print <code>.area()</code> and then <code>.perimetro()</code>.`),
      code: `class Rectangulo:\n    var ancho\n    var alto\n    func _init(a, h):\n        self.ancho = a\n        self.alto = h\n    func area():\n        return self.ancho * self.alto\n    func perimetro():\n        return 2 * self.ancho + 2 * self.alto\nvar r = Rectangulo.new(${ancho}, ${alto})\nprint(r.area())\nprint(r.perimetro())` };
  } },
  { id: 'clases-24', difficulty: 'experto', title: L('Clase con campo diccionario', 'Class with a dictionary field'), build: () => {
    const vida = randInt(50, 100), mana = randInt(10, 50);
    return { prompt: L(`Crea <code>class Personaje:</code> con <code>var stats = {"vida": ${vida}, "mana": ${mana}}</code> y un método <code>total(): var suma = 0; for v in self.stats.values(): suma += v; return suma</code> (con la sintaxis correcta de GDScript). Instancia <code>p = Personaje.new()</code> e imprime <code>p.total()</code>.`, `Create <code>class Personaje:</code> with <code>var stats = {"vida": ${vida}, "mana": ${mana}}</code> and a method <code>total(): var suma = 0; for v in self.stats.values(): suma += v; return suma</code> (with correct GDScript syntax). Instantiate <code>p = Personaje.new()</code> and print <code>p.total()</code>.`),
      code: `class Personaje:\n    var stats = {"vida": ${vida}, "mana": ${mana}}\n    func total():\n        var suma = 0\n        for v in self.stats.values():\n            suma += v\n        return suma\nvar p = Personaje.new()\nprint(p.total())` };
  } },
  { id: 'clases-25', difficulty: 'experto', title: L('Polimorfismo simple con array de distintas clases', 'Simple polymorphism with an array of different classes'), build: () => {
    return { prompt: L(`Crea <code>class Animal:</code> con método <code>sonido(): return "..."</code>. Crea <code>class Gato:</code> con <code>extends Animal</code> que retorne <code>"Miau"</code>, y <code>class Perro:</code> con <code>extends Animal</code> que retorne <code>"Guau"</code>. Crea <code>animales = [Gato.new(), Perro.new()]</code>. Con un <code>for</code>, imprime <code>a.sonido()</code> de cada uno.`, `Create <code>class Animal:</code> with a method <code>sonido(): return "..."</code>. Create <code>class Gato:</code> with <code>extends Animal</code> that returns <code>"Miau"</code>, and <code>class Perro:</code> with <code>extends Animal</code> that returns <code>"Guau"</code>. Create <code>animales = [Gato.new(), Perro.new()]</code>. With a <code>for</code>, print <code>a.sonido()</code> for each one.`),
      code: `class Animal:\n    func sonido():\n        return "..."\nclass Gato:\n    extends Animal\n    func sonido():\n        return "Miau"\nclass Perro:\n    extends Animal\n    func sonido():\n        return "Guau"\nvar animales = [Gato.new(), Perro.new()]\nfor a in animales:\n    print(a.sonido())` };
  } },
  { id: 'clases-26', difficulty: 'experto', title: L('Clase usada dentro de una función', 'Class used inside a function'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Crea <code>class Jugador:</code> con <code>var vida = 100</code>. Crea una función <code>crear_equipo(n):</code> que use un <code>for</code> con <code>range(n)</code> para construir y retornar un array de <code>n</code> instancias <code>Jugador.new()</code>. Imprime <code>crear_equipo(${n}).size()</code>.`, `Create <code>class Jugador:</code> with <code>var vida = 100</code>. Create a function <code>crear_equipo(n):</code> that uses a <code>for</code> with <code>range(n)</code> to build and return an array of <code>n</code> <code>Jugador.new()</code> instances. Print <code>crear_equipo(${n}).size()</code>.`),
      code: `class Jugador:\n    var vida = 100\nfunc crear_equipo(n):\n    var equipo = []\n    for i in range(n):\n        equipo.append(Jugador.new())\n    return equipo\nprint(crear_equipo(${n}).size())` };
  } },
  { id: 'clases-27', difficulty: 'experto', title: L('Clase con método que retorna otra instancia', 'Class with a method that returns another instance'), build: () => {
    const x = randInt(1, 10), y = randInt(1, 10);
    return { prompt: L(`Crea <code>class Punto:</code> con <code>var x</code> y <code>var y</code> en <code>_init(px, py)</code>, y un método <code>duplicar(): return Punto.new(self.x, self.y)</code>. Instancia <code>p1 = Punto.new(${x}, ${y})</code> y <code>p2 = p1.duplicar()</code>. Imprime <code>p2.x</code> y luego <code>p2.y</code>.`, `Create <code>class Punto:</code> with <code>var x</code> and <code>var y</code> in <code>_init(px, py)</code>, and a method <code>duplicar(): return Punto.new(self.x, self.y)</code>. Instantiate <code>p1 = Punto.new(${x}, ${y})</code> and <code>p2 = p1.duplicar()</code>. Print <code>p2.x</code> and then <code>p2.y</code>.`),
      code: `class Punto:\n    var x\n    var y\n    func _init(px, py):\n        self.x = px\n        self.y = py\n    func duplicar():\n        return Punto.new(self.x, self.y)\nvar p1 = Punto.new(${x}, ${y})\nvar p2 = p1.duplicar()\nprint(p2.x)\nprint(p2.y)` };
  } },
  { id: 'clases-28', difficulty: 'experto', title: L('Clase con validación en el constructor', 'Class with validation in the constructor'), build: () => {
    const v = randInt(-20, 150);
    return { prompt: L(`Crea <code>class Personaje:</code> con <code>var vida</code> en <code>_init(v): self.vida = max(0, min(v, 100))</code> (limitando el valor entre 0 y 100). Instancia <code>Personaje.new(${v})</code> e imprime <code>.vida</code>.`, `Create <code>class Personaje:</code> with <code>var vida</code> in <code>_init(v): self.vida = max(0, min(v, 100))</code> (clamping the value between 0 and 100). Instantiate <code>Personaje.new(${v})</code> and print <code>.vida</code>.`),
      code: `class Personaje:\n    var vida\n    func _init(v):\n        self.vida = max(0, min(v, 100))\nvar p = Personaje.new(${v})\nprint(p.vida)` };
  } },

  // ---- new maestro (6) ----
  { id: 'clases-29', difficulty: 'maestro', title: L('Sistema de combate entre dos clases', 'Combat system between two classes'), build: () => {
    const vidaA = randInt(50, 100), vidaB = randInt(50, 100), dano = randInt(10, 30);
    return { prompt: L(`Crea <code>class Luchador:</code> con <code>var nombre</code> y <code>var vida</code> en <code>_init(n, v)</code>, y un método <code>atacar(objetivo, dano): objetivo.vida -= dano</code> (con la sintaxis correcta). Instancia <code>a = Luchador.new("A", ${vidaA})</code> y <code>b = Luchador.new("B", ${vidaB})</code>. Llama <code>a.atacar(b, ${dano})</code> e imprime <code>b.vida</code>.`, `Create <code>class Luchador:</code> with <code>var nombre</code> and <code>var vida</code> in <code>_init(n, v)</code>, and a method <code>atacar(objetivo, dano): objetivo.vida -= dano</code> (with correct syntax). Instantiate <code>a = Luchador.new("A", ${vidaA})</code> and <code>b = Luchador.new("B", ${vidaB})</code>. Call <code>a.atacar(b, ${dano})</code> and print <code>b.vida</code>.`),
      code: `class Luchador:\n    var nombre\n    var vida\n    func _init(n, v):\n        self.nombre = n\n        self.vida = v\n    func atacar(objetivo, dano):\n        objetivo.vida -= dano\nvar a = Luchador.new("A", ${vidaA})\nvar b = Luchador.new("B", ${vidaB})\na.atacar(b, ${dano})\nprint(b.vida)` };
  } },
  { id: 'clases-30', difficulty: 'maestro', title: L('Herencia con sobrescritura parcial y llamada condicional', 'Inheritance with partial overriding and a conditional call'), build: () => {
    const idx = randInt(0, 1);
    const clase = idx === 0 ? 'Mago' : 'Guerrero';
    return { prompt: L(`Crea <code>class Personaje:</code> con método <code>atacar(): return "Ataque básico"</code>. Crea <code>class Mago:</code> con <code>extends Personaje</code> que sobrescriba <code>atacar()</code> retornando <code>"Bola de fuego"</code>, y <code>class Guerrero:</code> con <code>extends Personaje</code> (sin sobrescribir, hereda el ataque básico). Instancia <code>p = ${clase}.new()</code>. Imprime <code>p.atacar()</code>.`, `Create <code>class Personaje:</code> with a method <code>atacar(): return "Ataque básico"</code>. Create <code>class Mago:</code> with <code>extends Personaje</code> that overrides <code>atacar()</code> returning <code>"Bola de fuego"</code>, and <code>class Guerrero:</code> with <code>extends Personaje</code> (without overriding, it inherits the basic attack). Instantiate <code>p = ${clase}.new()</code>. Print <code>p.atacar()</code>.`),
      code: `class Personaje:\n    func atacar():\n        return "Ataque básico"\nclass Mago:\n    extends Personaje\n    func atacar():\n        return "Bola de fuego"\nclass Guerrero:\n    extends Personaje\nvar p = ${clase}.new()\nprint(p.atacar())` };
  } },
  { id: 'clases-31', difficulty: 'maestro', title: L('Clase con acumulador y filtro sobre instancias', 'Class with an accumulator and a filter over instances'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea <code>class Enemigo:</code> con <code>var vida</code> en <code>_init(v): self.vida = v</code>. Crea <code>func esta_vivo(e): return e.vida > 0</code>. Crea <code>enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]}), Enemigo.new(${vidas[3]})]</code>. Imprime <code>enemigos.filter(esta_vivo).size()</code>.`, `Create <code>class Enemigo:</code> with <code>var vida</code> in <code>_init(v): self.vida = v</code>. Create <code>func esta_vivo(e): return e.vida > 0</code>. Create <code>enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]}), Enemigo.new(${vidas[3]})]</code>. Print <code>enemigos.filter(esta_vivo).size()</code>.`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\nfunc esta_vivo(e):\n    return e.vida > 0\nvar enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]}), Enemigo.new(${vidas[3]})]\nprint(enemigos.filter(esta_vivo).size())` };
  } },
  { id: 'clases-32', difficulty: 'maestro', title: L('Sistema de niveles con match dentro de un método', 'Level system with match inside a method'), build: () => {
    const exp = randInt(0, 300);
    return { prompt: L(`Crea <code>class Personaje:</code> con <code>var experiencia</code> en <code>_init(e): self.experiencia = e</code>, y un método <code>nivel():</code> que use <code>match self.experiencia / 100:</code> con casos <code>0:</code> retornando <code>1</code>, <code>1:</code> retornando <code>2</code>, y <code>_:</code> retornando <code>3</code>. Instancia <code>Personaje.new(${exp})</code> e imprime <code>.nivel()</code>.`, `Create <code>class Personaje:</code> with <code>var experiencia</code> in <code>_init(e): self.experiencia = e</code>, and a method <code>nivel():</code> that uses <code>match self.experiencia / 100:</code> with cases <code>0:</code> returning <code>1</code>, <code>1:</code> returning <code>2</code>, and <code>_:</code> returning <code>3</code>. Instantiate <code>Personaje.new(${exp})</code> and print <code>.nivel()</code>.`),
      code: `class Personaje:\n    var experiencia\n    func _init(e):\n        self.experiencia = e\n    func nivel():\n        match self.experiencia / 100:\n            0:\n                return 1\n            1:\n                return 2\n            _:\n                return 3\nvar p = Personaje.new(${exp})\nprint(p.nivel())` };
  } },
  { id: 'clases-33', difficulty: 'maestro', title: L('Composición: una clase que contiene instancias de otra', 'Composition: a class that contains instances of another'), build: () => {
    const nombres = ['Ana', 'Kai', 'Sol'];
    return { prompt: L(`Crea <code>class Jugador:</code> con <code>var nombre</code> en <code>_init(n): self.nombre = n</code>. Crea <code>class Equipo:</code> con <code>var miembros = []</code> y un método <code>agregar(j): self.miembros.append(j)</code>, y otro método <code>listar():</code> que recorra <code>self.miembros</code> con <code>for</code> imprimiendo <code>m.nombre</code> de cada uno. Instancia <code>e = Equipo.new()</code>, agrega <code>Jugador.new("${nombres[0]}")</code> y <code>Jugador.new("${nombres[1]}")</code>, y llama <code>e.listar()</code>.`, `Create <code>class Jugador:</code> with <code>var nombre</code> in <code>_init(n): self.nombre = n</code>. Create <code>class Equipo:</code> with <code>var miembros = []</code> and a method <code>agregar(j): self.miembros.append(j)</code>, and another method <code>listar():</code> that loops over <code>self.miembros</code> with <code>for</code> printing the <code>m.nombre</code> of each one. Instantiate <code>e = Equipo.new()</code>, add <code>Jugador.new("${nombres[0]}")</code> and <code>Jugador.new("${nombres[1]}")</code>, and call <code>e.listar()</code>.`),
      code: `class Jugador:\n    var nombre\n    func _init(n):\n        self.nombre = n\nclass Equipo:\n    var miembros = []\n    func agregar(j):\n        self.miembros.append(j)\n    func listar():\n        for m in self.miembros:\n            print(m.nombre)\nvar e = Equipo.new()\ne.agregar(Jugador.new("${nombres[0]}"))\ne.agregar(Jugador.new("${nombres[1]}"))\ne.listar()` };
  } },
  { id: 'clases-34', difficulty: 'maestro', title: L('Clase con método recursivo', 'Class with a recursive method'), build: () => {
    const n = randInt(3, 7);
    return { prompt: L(`Crea <code>class Matematica:</code> con un método <code>factorial(n):</code> recursivo (caso base <code>n <= 1</code> retorna 1; si no, retorna <code>n * self.factorial(n - 1)</code>). Instancia <code>m = Matematica.new()</code> e imprime <code>m.factorial(${n})</code>.`, `Create <code>class Matematica:</code> with a recursive method <code>factorial(n):</code> (base case <code>n <= 1</code> returns 1; otherwise, returns <code>n * self.factorial(n - 1)</code>). Instantiate <code>m = Matematica.new()</code> and print <code>m.factorial(${n})</code>.`),
      code: `class Matematica:\n    func factorial(n):\n        if n <= 1:\n            return 1\n        return n * self.factorial(n - 1)\nvar m = Matematica.new()\nprint(m.factorial(${n}))` };
  } },
];

const senalesGenerators = [
  // ---- migrated originals ----
  { id: 'senales-1', difficulty: 'facil', title: L('Declarar y emitir', 'Declaring and emitting'), build: () => ({
    prompt: L('Declara <code>signal saludo</code>. Crea <code>func on_saludo():</code> que imprima <code>"Hola!"</code>. Conéctala con <code>saludo.connect(on_saludo)</code> y emítela con <code>saludo.emit()</code>.', 'Declare <code>signal saludo</code>. Create <code>func on_saludo():</code> that prints <code>"Hola!"</code>. Connect it with <code>saludo.connect(on_saludo)</code> and emit it with <code>saludo.emit()</code>.'),
    code: 'signal saludo\nfunc on_saludo():\n    print("Hola!")\nsaludo.connect(on_saludo)\nsaludo.emit()' }) },
  { id: 'senales-2', difficulty: 'medio', title: L('Señal con argumento', 'Signal with an argument'), build: () => ({
    prompt: L('Declara <code>signal puntos_sumados</code>. Crea <code>func on_puntos(cantidad):</code> que imprima <code>"Sumaste ", cantidad, " puntos"</code>. Conéctala y emítela con <code>puntos_sumados.emit(50)</code>.', 'Declare <code>signal puntos_sumados</code>. Create <code>func on_puntos(cantidad):</code> that prints <code>"Sumaste ", cantidad, " puntos"</code>. Connect it and emit it with <code>puntos_sumados.emit(50)</code>.'),
    code: 'signal puntos_sumados\nfunc on_puntos(cantidad):\n    print("Sumaste ", cantidad, " puntos")\npuntos_sumados.connect(on_puntos)\npuntos_sumados.emit(50)' }) },
  { id: 'senales-3', difficulty: 'medio', title: L('Dos escuchas para la misma señal', 'Two listeners for the same signal'), build: () => ({
    prompt: L('Declara <code>signal aviso</code>. Crea dos funciones, <code>func f1():</code> que imprima <code>"Escucha 1"</code> y <code>func f2():</code> que imprima <code>"Escucha 2"</code>. Conecta ambas a <code>aviso</code> y emítela una sola vez.', 'Declare <code>signal aviso</code>. Create two functions, <code>func f1():</code> that prints <code>"Escucha 1"</code> and <code>func f2():</code> that prints <code>"Escucha 2"</code>. Connect both to <code>aviso</code> and emit it just once.'),
    code: 'signal aviso\nfunc f1():\n    print("Escucha 1")\nfunc f2():\n    print("Escucha 2")\naviso.connect(f1)\naviso.connect(f2)\naviso.emit()' }) },
  { id: 'senales-4', difficulty: 'dificil', title: L('Señal disparada condicionalmente', 'Conditionally triggered signal'), build: () => ({
    prompt: L('Declara <code>signal murio</code> y <code>var vida = 10</code>. Crea <code>func recibir_dano(cantidad):</code> que reste de <code>vida</code> y, si <code>vida <= 0</code>, emita <code>murio</code>. Conecta <code>murio</code> a una función que imprima <code>"Game Over"</code>. Llama <code>recibir_dano(15)</code>.', 'Declare <code>signal murio</code> and <code>var vida = 10</code>. Create <code>func recibir_dano(cantidad):</code> that subtracts from <code>vida</code> and, if <code>vida <= 0</code>, emits <code>murio</code>. Connect <code>murio</code> to a function that prints <code>"Game Over"</code>. Call <code>recibir_dano(15)</code>.'),
    code: 'signal murio\nvar vida = 10\nfunc on_murio():\n    print("Game Over")\nmurio.connect(on_murio)\nfunc recibir_dano(cantidad):\n    vida -= cantidad\n    if vida <= 0:\n        murio.emit()\nrecibir_dano(15)' }) },

  // ---- new facil (3) ----
  { id: 'senales-5', difficulty: 'facil', title: L('Señal sin escuchas', 'Signal with no listeners'), build: () => {
    return { prompt: L(`Declara <code>signal alerta</code>. Emítela con <code>alerta.emit()</code> sin haberla conectado a nada (no imprime nada, pero no debe dar error). Luego imprime <code>"Fin"</code>.`, `Declare <code>signal alerta</code>. Emit it with <code>alerta.emit()</code> without having connected it to anything (it prints nothing, but it must not cause an error). Then print <code>"Fin"</code>.`),
      code: `signal alerta\nalerta.emit()\nprint("Fin")` };
  } },
  { id: 'senales-6', difficulty: 'facil', title: L('Emitir una señal con texto', 'Emitting a signal with text'), build: () => {
    const msg = pickRandom(['Nivel completado', 'Nuevo récord', 'Objeto encontrado']);
    return { prompt: L(`Declara <code>signal evento</code>. Crea <code>func on_evento(): print("${msg}")</code>. Conéctala y emítela.`, `Declare <code>signal evento</code>. Create <code>func on_evento(): print("${msg}")</code>. Connect it and emit it.`),
      code: `signal evento\nfunc on_evento():\n    print("${msg}")\nevento.connect(on_evento)\nevento.emit()` };
  } },
  { id: 'senales-7', difficulty: 'facil', title: L('Señal con un número', 'Signal with a number'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Declara <code>signal numero_recibido</code>. Crea <code>func on_numero(n): print(n * 2)</code>. Conéctala y emítela con <code>numero_recibido.emit(${n})</code>.`, `Declare <code>signal numero_recibido</code>. Create <code>func on_numero(n): print(n * 2)</code>. Connect it and emit it with <code>numero_recibido.emit(${n})</code>.`),
      code: `signal numero_recibido\nfunc on_numero(n):\n    print(n * 2)\nnumero_recibido.connect(on_numero)\nnumero_recibido.emit(${n})` };
  } },

  // ---- new medio (2) ----
  { id: 'senales-8', difficulty: 'medio', title: L('Señal con dos argumentos', 'Signal with two arguments'), build: () => {
    const nombre = pickRandom(['Ana', 'Kai']); const puntos = randInt(1, 100);
    return { prompt: L(`Declara <code>signal jugador_gano</code>. Crea <code>func on_gano(nombre, puntos): print(nombre, " ganó con ", puntos, " puntos")</code>. Conéctala y emítela con <code>jugador_gano.emit("${nombre}", ${puntos})</code>.`, `Declare <code>signal jugador_gano</code>. Create <code>func on_gano(nombre, puntos): print(nombre, " ganó con ", puntos, " puntos")</code>. Connect it and emit it with <code>jugador_gano.emit("${nombre}", ${puntos})</code>.`),
      code: `signal jugador_gano\nfunc on_gano(nombre, puntos):\n    print(nombre, " ganó con ", puntos, " puntos")\njugador_gano.connect(on_gano)\njugador_gano.emit("${nombre}", ${puntos})` };
  } },
  { id: 'senales-9', difficulty: 'medio', title: L('Emitir una señal dentro de un for', 'Emitting a signal inside a for loop'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Declara <code>signal contador_actualizado</code>. Crea <code>func on_contador(valor): print("Contador: " + str(valor))</code>. Conéctala. Usa un <code>for</code> con <code>range(1, ${n + 1})</code> para emitir <code>contador_actualizado.emit(i)</code> en cada vuelta.`, `Declare <code>signal contador_actualizado</code>. Create <code>func on_contador(valor): print("Contador: " + str(valor))</code>. Connect it. Use a <code>for</code> with <code>range(1, ${n + 1})</code> to emit <code>contador_actualizado.emit(i)</code> on each iteration.`),
      code: `signal contador_actualizado\nfunc on_contador(valor):\n    print("Contador: " + str(valor))\ncontador_actualizado.connect(on_contador)\nfor i in range(1, ${n + 1}):\n    contador_actualizado.emit(i)` };
  } },

  // ---- new dificil (3) ----
  { id: 'senales-10', difficulty: 'dificil', title: L('Señal disparada según una condición compleja', 'Signal triggered by a complex condition'), build: () => {
    const hp = randInt(0, 100); const escudo = pickRandom([true, false]);
    return { prompt: L(`Declara <code>signal peligro</code> y <code>func on_peligro(): print("¡Cuidado!")</code> (conéctala). Crea <code>hp = ${hp}</code> y <code>escudo = ${escudo}</code>. Si <code>hp < 30 and not escudo</code>, emite <code>peligro</code>.`, `Declare <code>signal peligro</code> and <code>func on_peligro(): print("¡Cuidado!")</code> (connect it). Create <code>hp = ${hp}</code> and <code>escudo = ${escudo}</code>. If <code>hp < 30 and not escudo</code>, emit <code>peligro</code>.`),
      code: `signal peligro\nfunc on_peligro():\n    print("¡Cuidado!")\npeligro.connect(on_peligro)\nvar hp = ${hp}\nvar escudo = ${escudo}\nif hp < 30 and not escudo:\n    peligro.emit()` };
  } },
  { id: 'senales-11', difficulty: 'dificil', title: L('Señal que recorre un array antes de emitir', 'Signal that loops over an array before emitting'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 20));
    const umbral = randInt(30, 60);
    return { prompt: L(`Declara <code>signal limite_alcanzado</code> y <code>func on_limite(total): print("Total alcanzado: " + str(total))</code> (conéctala). Crea <code>numeros = [${arr.join(', ')}]</code> y <code>suma = 0</code>. Recorre con <code>for</code> sumando cada valor; si <code>suma > ${umbral}</code>, emite <code>limite_alcanzado.emit(suma)</code> y usa <code>break</code>.`, `Declare <code>signal limite_alcanzado</code> and <code>func on_limite(total): print("Total alcanzado: " + str(total))</code> (connect it). Create <code>numeros = [${arr.join(', ')}]</code> and <code>suma = 0</code>. Loop with <code>for</code>, adding each value; if <code>suma > ${umbral}</code>, emit <code>limite_alcanzado.emit(suma)</code> and use <code>break</code>.`),
      code: `signal limite_alcanzado\nfunc on_limite(total):\n    print("Total alcanzado: " + str(total))\nlimite_alcanzado.connect(on_limite)\nvar numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\n    if suma > ${umbral}:\n        limite_alcanzado.emit(suma)\n        break` };
  } },
  { id: 'senales-12', difficulty: 'dificil', title: L('Señal con match dentro del handler', 'Signal with match inside the handler'), build: () => {
    const nivel = randInt(1, 3);
    return { prompt: L(`Declara <code>signal cambio_nivel</code>. Crea <code>func on_cambio(n):</code> que use <code>match n:</code> con casos <code>1:</code>, <code>2:</code>, <code>3:</code> imprimiendo <code>"Fácil"</code>, <code>"Medio"</code>, <code>"Difícil"</code> respectivamente. Conéctala y emítela con <code>cambio_nivel.emit(${nivel})</code>.`, `Declare <code>signal cambio_nivel</code>. Create <code>func on_cambio(n):</code> that uses <code>match n:</code> with cases <code>1:</code>, <code>2:</code>, <code>3:</code> printing <code>"Fácil"</code>, <code>"Medio"</code>, <code>"Difícil"</code> respectively. Connect it and emit it with <code>cambio_nivel.emit(${nivel})</code>.`),
      code: `signal cambio_nivel\nfunc on_cambio(n):\n    match n:\n        1:\n            print("Fácil")\n        2:\n            print("Medio")\n        3:\n            print("Difícil")\ncambio_nivel.connect(on_cambio)\ncambio_nivel.emit(${nivel})` };
  } },

  // ---- new experto (4) ----
  { id: 'senales-13', difficulty: 'experto', title: L('Señal que actualiza una instancia de clase', 'Signal that updates a class instance'), build: () => {
    const dano = randInt(10, 40);
    return { prompt: L(`Declara <code>signal atacado</code>. Crea <code>class Personaje:</code> con <code>var vida = 100</code> y un método <code>recibir(cantidad): self.vida -= cantidad</code>. Instancia <code>p = Personaje.new()</code>. Crea <code>func on_atacado(cantidad): p.recibir(cantidad)</code> (usando <code>p</code> como variable global). Conecta <code>atacado.connect(on_atacado)</code> y emite <code>atacado.emit(${dano})</code>. Imprime <code>p.vida</code>.`, `Declare <code>signal atacado</code>. Create <code>class Personaje:</code> with <code>var vida = 100</code> and a method <code>recibir(cantidad): self.vida -= cantidad</code>. Instantiate <code>p = Personaje.new()</code>. Create <code>func on_atacado(cantidad): p.recibir(cantidad)</code> (using <code>p</code> as a global variable). Connect <code>atacado.connect(on_atacado)</code> and emit <code>atacado.emit(${dano})</code>. Print <code>p.vida</code>.`),
      code: `signal atacado\nclass Personaje:\n    var vida = 100\n    func recibir(cantidad):\n        self.vida -= cantidad\nvar p = Personaje.new()\nfunc on_atacado(cantidad):\n    p.recibir(cantidad)\natacado.connect(on_atacado)\natacado.emit(${dano})\nprint(p.vida)` };
  } },
  { id: 'senales-14', difficulty: 'experto', title: L('Señal que actualiza un diccionario', 'Signal that updates a dictionary'), build: () => {
    const inicial = randInt(0, 50);
    return { prompt: L(`Declara <code>signal moneda_ganada</code> y <code>jugador = {"oro": ${inicial}}</code>. Crea <code>func on_moneda(cantidad): jugador["oro"] += cantidad</code>. Conéctala, emite <code>moneda_ganada.emit(25)</code>, e imprime <code>jugador["oro"]</code>.`, `Declare <code>signal moneda_ganada</code> and <code>jugador = {"oro": ${inicial}}</code>. Create <code>func on_moneda(cantidad): jugador["oro"] += cantidad</code>. Connect it, emit <code>moneda_ganada.emit(25)</code>, and print <code>jugador["oro"]</code>.`),
      code: `signal moneda_ganada\nvar jugador = {"oro": ${inicial}}\nfunc on_moneda(cantidad):\n    jugador["oro"] += cantidad\nmoneda_ganada.connect(on_moneda)\nmoneda_ganada.emit(25)\nprint(jugador["oro"])` };
  } },
  { id: 'senales-15', difficulty: 'experto', title: L('Cadena de señales (una emite a otra)', 'Signal chain (one emits another)'), build: () => {
    return { prompt: L(`Declara <code>signal fase1</code> y <code>signal fase2</code>. Crea <code>func iniciar_fase2(): print("Fase 1 completa"); fase2.emit()</code> (con la sintaxis correcta, cada sentencia en su línea) y <code>func on_fase2(): print("Fase 2 iniciada")</code>. Conecta <code>fase1</code> a <code>iniciar_fase2</code> y <code>fase2</code> a <code>on_fase2</code>. Emite <code>fase1.emit()</code>.`, `Declare <code>signal fase1</code> and <code>signal fase2</code>. Create <code>func iniciar_fase2(): print("Fase 1 completa"); fase2.emit()</code> (with correct syntax, each statement on its own line) and <code>func on_fase2(): print("Fase 2 iniciada")</code>. Connect <code>fase1</code> to <code>iniciar_fase2</code> and <code>fase2</code> to <code>on_fase2</code>. Emit <code>fase1.emit()</code>.`),
      code: `signal fase1\nsignal fase2\nfunc iniciar_fase2():\n    print("Fase 1 completa")\n    fase2.emit()\nfunc on_fase2():\n    print("Fase 2 iniciada")\nfase1.connect(iniciar_fase2)\nfase2.connect(on_fase2)\nfase1.emit()` };
  } },
  { id: 'senales-16', difficulty: 'experto', title: L('Señal con acumulador entre varias emisiones', 'Signal with an accumulator across several emissions'), build: () => {
    const emisiones = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Declara <code>signal dano_recibido</code> y <code>vida_total = 100</code>. Crea <code>func on_dano(cantidad): vida_total -= cantidad; print("Vida: " + str(vida_total))</code> (con la sintaxis correcta, cada sentencia en su línea). Conéctala y emite la señal tres veces seguidas con <code>dano_recibido.emit(${emisiones[0]})</code>, <code>dano_recibido.emit(${emisiones[1]})</code>, <code>dano_recibido.emit(${emisiones[2]})</code>.`, `Declare <code>signal dano_recibido</code> and <code>vida_total = 100</code>. Create <code>func on_dano(cantidad): vida_total -= cantidad; print("Vida: " + str(vida_total))</code> (with correct syntax, each statement on its own line). Connect it and emit the signal three times in a row with <code>dano_recibido.emit(${emisiones[0]})</code>, <code>dano_recibido.emit(${emisiones[1]})</code>, <code>dano_recibido.emit(${emisiones[2]})</code>.`),
      code: `signal dano_recibido\nvar vida_total = 100\nfunc on_dano(cantidad):\n    vida_total -= cantidad\n    print("Vida: " + str(vida_total))\ndano_recibido.connect(on_dano)\ndano_recibido.emit(${emisiones[0]})\ndano_recibido.emit(${emisiones[1]})\ndano_recibido.emit(${emisiones[2]})` };
  } },

  // ---- new maestro (4) ----
  { id: 'senales-17', difficulty: 'maestro', title: L('Sistema de eventos con múltiples señales y clase', 'Event system with multiple signals and a class'), build: () => {
    const vida = randInt(30, 100); const dano = randInt(31, 100);
    return { prompt: L(`Declara <code>signal murio</code> y <code>func on_murio(): print("Game Over")</code> (conéctala). Crea <code>class Personaje:</code> con <code>var vida</code> en <code>_init(v): self.vida = v</code>, y un método <code>recibir_dano(cantidad): self.vida -= cantidad; return self.vida</code> (con la sintaxis correcta, cada sentencia en su línea). Instancia <code>p = Personaje.new(${vida})</code>. Si <code>p.recibir_dano(${dano}) <= 0</code>, emite <code>murio</code>.`, `Declare <code>signal murio</code> and <code>func on_murio(): print("Game Over")</code> (connect it). Create <code>class Personaje:</code> with <code>var vida</code> in <code>_init(v): self.vida = v</code>, and a method <code>recibir_dano(cantidad): self.vida -= cantidad; return self.vida</code> (with correct syntax, each statement on its own line). Instantiate <code>p = Personaje.new(${vida})</code>. If <code>p.recibir_dano(${dano}) <= 0</code>, emit <code>murio</code>.`),
      code: `signal murio\nfunc on_murio():\n    print("Game Over")\nmurio.connect(on_murio)\nclass Personaje:\n    var vida\n    func _init(v):\n        self.vida = v\n    func recibir_dano(cantidad):\n        self.vida -= cantidad\n        return self.vida\nvar p = Personaje.new(${vida})\nif p.recibir_dano(${dano}) <= 0:\n    murio.emit()` };
  } },
  { id: 'senales-18', difficulty: 'maestro', title: L('Señal que recorre un array de jugadores', 'Signal that loops over an array of players'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Declara <code>signal todos_muertos</code> y <code>func on_todos(): print("Fin de la partida")</code> (conéctala). Crea <code>vidas = [${vidas.join(', ')}]</code> y <code>alguien_vivo = false</code>. Recorre con <code>for</code> marcando <code>alguien_vivo = true</code> si algún valor es mayor a 0. Si <code>not alguien_vivo</code>, emite <code>todos_muertos</code>.`, `Declare <code>signal todos_muertos</code> and <code>func on_todos(): print("Fin de la partida")</code> (connect it). Create <code>vidas = [${vidas.join(', ')}]</code> and <code>alguien_vivo = false</code>. Loop with <code>for</code>, setting <code>alguien_vivo = true</code> if any value is greater than 0. If <code>not alguien_vivo</code>, emit <code>todos_muertos</code>.`),
      code: `signal todos_muertos\nfunc on_todos():\n    print("Fin de la partida")\ntodos_muertos.connect(on_todos)\nvar vidas = [${vidas.join(', ')}]\nvar alguien_vivo = false\nfor v in vidas:\n    if v > 0:\n        alguien_vivo = true\nif not alguien_vivo:\n    todos_muertos.emit()` };
  } },
  { id: 'senales-19', difficulty: 'maestro', title: L('Máquina de estados simple con señales', 'Simple state machine with signals'), build: () => {
    const estadoInicial = pickRandom(['idle', 'corriendo']);
    return { prompt: L(`Declara <code>signal cambio_estado</code> y <code>estado = "${estadoInicial}"</code>. Crea <code>func on_cambio(nuevo): estado = nuevo; print("Nuevo estado: " + estado)</code> (con la sintaxis correcta, cada sentencia en su línea, usando <code>estado</code> como variable global). Conéctala y emite <code>cambio_estado.emit("saltando")</code>.`, `Declare <code>signal cambio_estado</code> and <code>estado = "${estadoInicial}"</code>. Create <code>func on_cambio(nuevo): estado = nuevo; print("Nuevo estado: " + estado)</code> (with correct syntax, each statement on its own line, using <code>estado</code> as a global variable). Connect it and emit <code>cambio_estado.emit("saltando")</code>.`),
      code: `signal cambio_estado\nvar estado = "${estadoInicial}"\nfunc on_cambio(nuevo):\n    estado = nuevo\n    print("Nuevo estado: " + estado)\ncambio_estado.connect(on_cambio)\ncambio_estado.emit("saltando")` };
  } },
  { id: 'senales-20', difficulty: 'maestro', title: L('Señal con múltiples escuchas y efectos distintos', 'Signal with multiple listeners and different effects'), build: () => {
    const puntos = randInt(10, 100);
    return { prompt: L(`Declara <code>signal puntos_ganados</code> y <code>total = 0</code>, <code>eventos = 0</code>. Crea <code>func acumular(p): total += p</code> y <code>func contar(p): eventos += 1</code> (usando <code>total</code> y <code>eventos</code> como variables globales). Conecta ambas funciones a <code>puntos_ganados</code> y emítela con <code>puntos_ganados.emit(${puntos})</code>. Imprime <code>total</code> y luego <code>eventos</code>.`, `Declare <code>signal puntos_ganados</code> and <code>total = 0</code>, <code>eventos = 0</code>. Create <code>func acumular(p): total += p</code> and <code>func contar(p): eventos += 1</code> (using <code>total</code> and <code>eventos</code> as global variables). Connect both functions to <code>puntos_ganados</code> and emit it with <code>puntos_ganados.emit(${puntos})</code>. Print <code>total</code> and then <code>eventos</code>.`),
      code: `signal puntos_ganados\nvar total = 0\nvar eventos = 0\nfunc acumular(p):\n    total += p\nfunc contar(p):\n    eventos += 1\npuntos_ganados.connect(acumular)\npuntos_ganados.connect(contar)\npuntos_ganados.emit(${puntos})\nprint(total)\nprint(eventos)` };
  } },
];

const EXERCISES = {
  variables: { label: 'Variables', generators: variablesGenerators },
  condicionales: { label: L('Condicionales', 'Conditionals'), generators: condicionalesGenerators },
  bucles: { label: L('Bucles', 'Loops'), generators: buclesGenerators },
  funciones: { label: L('Funciones', 'Functions'), generators: funcionesGenerators },
  funciones2d: { label: L('Funciones 2D', '2D functions'), generators: funciones2dGenerators },
  vector2: { label: L('Vector2 y matemática', 'Vector2 and math'), generators: vector2Generators },
  godot4: { label: L('Godot 4: tipos y arranque', 'Godot 4: types and startup'), generators: godot4Generators },
  arrays: { label: 'Arrays', generators: arraysGenerators },
  diccionarios: { label: L('Diccionarios', 'Dictionaries'), generators: diccionariosGenerators },
  tipado: { label: L('Tipado, const y enum', 'Typing, const and enum'), generators: tipadoGenerators },
  clases: { label: L('Clases', 'Classes'), generators: clasesGenerators },
  senales: { label: L('Señales', 'Signals'), generators: senalesGenerators },
};

const DIFFICULTY_LABEL = { facil: L('🟢 Fácil', '🟢 Easy'), medio: L('🟡 Medio', '🟡 Medium'), dificil: L('🔴 Difícil', '🔴 Hard'), experto: L('🟣 Experto', '🟣 Expert'), maestro: L('⚫ Maestro', '⚫ Master') };

const exerciseModeEl = document.getElementById('exerciseMode');
const predictOptionsEl = document.getElementById('predictOptions');
const exerciseTopicEl = document.getElementById('exerciseTopic');
const exerciseDifficultyEl = document.getElementById('exerciseDifficulty');
const exerciseBtnEl = document.getElementById('exerciseBtn');
const quickExerciseBtnEl = document.getElementById('quickExerciseBtn');
const exercisePanelEl = document.getElementById('exercisePanel');
const exerciseTopicLabelEl = document.getElementById('exerciseTopicLabel');
const exerciseDiffLabelEl = document.getElementById('exerciseDiffLabel');
const exerciseTitleEl = document.getElementById('exerciseTitle');
const exerciseSolvedBadgeEl = document.getElementById('exerciseSolvedBadge');
const exercisePromptEl = document.getElementById('exercisePrompt');
const exerciseResultEl = document.getElementById('exerciseResult');
const verifyBtnEl = document.getElementById('verifyBtn');
const closeExerciseBtnEl = document.getElementById('closeExerciseBtn');
const statProgressTextEl = document.getElementById('statProgressText');
const statStreakEl = document.getElementById('statStreak');
const resetProgressBtnEl = document.getElementById('resetProgressBtn');
const favBtnEl = document.getElementById('favBtn');
const favoritesListEl = document.getElementById('favoritesList');

// ---- progress / streak persistence ----
const LS_SOLVED = 'gdconsola_solved_v1';
const LS_STREAK = 'gdconsola_streak_v1';
const LS_BEST = 'gdconsola_best_streak_v1';

// ---- favoritos ⭐: ejercicios guardados para practicarlos después ----
// Cada favorito guarda el ejercicio tal cual (los de "escribir" son aleatorios: así se vuelve
// a abrir EL MISMO y no otra variante). Es independiente del progreso: "reiniciar progreso" no los borra.
const LS_FAVORITES = L('gdconsola_favorites_v1', 'gdconsola_favorites_en_v1');   // favoritos separados por idioma
const FAV_KEY = '__fav__';   // valor de la opción "⭐ Favoritos" del selector de temas
function loadFavorites() {
  try {
    const list = JSON.parse(localStorage.getItem(LS_FAVORITES) || '[]');
    return Array.isArray(list) ? list.filter(f => f && f.key && f.mode && f.exercise) : [];
  } catch (e) { return []; }
}
let favorites = loadFavorites();
let lastFavKey = null;
function saveFavorites() {
  try { localStorage.setItem(LS_FAVORITES, JSON.stringify(favorites)); } catch (e) { /* storage unavailable */ }
}
function hashStr(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
// "escribir" genera variantes al azar de un mismo ejercicio (mismo id): se distinguen por su código
function exerciseFavKey(mode, ex) {
  return mode === 'write' ? `${mode}:${ex.id}:${hashStr(ex.code || ex.prompt || '')}` : `${mode}:${ex.id}`;
}
function favoritesFor(mode) { return favorites.filter(f => f.mode === mode); }

function lsGetSet(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) { return new Set(); }
}
function lsSaveSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify(Array.from(set))); } catch (e) { /* storage unavailable */ }
}
function lsGetNum(key) {
  try { return parseInt(localStorage.getItem(key) || '0', 10) || 0; } catch (e) { return 0; }
}
function lsSaveNum(key, val) {
  try { localStorage.setItem(key, String(val)); } catch (e) { /* storage unavailable */ }
}

// ---- guardar también EN QUÉ ejercicio estabas (tema, dificultad, modo, y
// el ejercicio ya generado tal cual, para no "re-tirar los dados" al volver) ----
const LS_EXERCISE_STATE = L('gdconsola_exercise_state_v1', 'gdconsola_exercise_state_en_v1');

function saveExerciseState() {
  try {
    if (!currentExercise || !exercisePanelEl.classList.contains('visible')) {
      localStorage.removeItem(LS_EXERCISE_STATE);
      return;
    }
    const dataset = activeDataset();
    const topic = dataset[currentTopicKey];
    localStorage.setItem(LS_EXERCISE_STATE, JSON.stringify({
      mode: exerciseMode,
      topicKey: currentTopicKey,
      topicLabel: topic ? topic.label : '',
      difficultyFilter: exerciseDifficultyEl.value,
      exercise: currentExercise,
      solutionViewed,
    }));
  } catch (e) { /* storage unavailable */ }
}

function clearExerciseState() {
  try { localStorage.removeItem(LS_EXERCISE_STATE); } catch (e) { /* storage unavailable */ }
}

// El ejercicio guardado pudo calcularse con una versión anterior del intérprete (otro formato
// de salida, por ejemplo 5 en vez de 5.0). Lo refrescamos para que "Verificar" compare con lo
// que imprime el intérprete actual: en "escribir" se recalcula lo esperado y en "error"/"predice"
// se toma la versión vigente del ejercicio.
function refreshSavedExercise(mode, ex) {
  try {
    if (mode === 'write') {
      if (ex.code) return { ...ex, expected: computeExpected(ex.code) };
    } else {
      const bank = mode === 'bug' ? EXERCISES_BUG : EXERCISES_PREDICT;
      for (const topic of Object.values(bank)) {
        const fresh = topic.items.find(it => it.id === ex.id);
        if (fresh) return fresh;
      }
    }
  } catch (e) { /* si algo falla, usamos el ejercicio tal como se guardó */ }
  return ex;
}

// Vuelve a mostrar el mismo ejercicio (con el mismo enunciado/respuesta
// esperada) que estaba abierto cuando se cerró la página, en vez de perderlo.
function restoreExerciseState() {
  let saved;
  try {
    const raw = localStorage.getItem(LS_EXERCISE_STATE);
    if (!raw) return false;
    saved = JSON.parse(raw);
  } catch (e) { return false; }
  if (!saved || !saved.exercise) return false;

  exerciseMode = saved.mode || 'write';
  exerciseModeEl.value = exerciseMode;
  refreshTopicOptions();
  exerciseTopicEl.value = saved.topicKey || '';
  exerciseDifficultyEl.value = saved.difficultyFilter || '';
  currentTopicKey = saved.topicKey;
  currentExercise = refreshSavedExercise(exerciseMode, saved.exercise);
  lastExerciseKey = saved.exercise.id;
  solutionViewed = !!saved.solutionViewed;

  exerciseTopicLabelEl.textContent = saved.topicLabel || '';
  exerciseDiffLabelEl.textContent = DIFFICULTY_LABEL[currentExercise.difficulty] || '';
  exerciseDiffLabelEl.className = 'exercise-diff-pill ' + currentExercise.difficulty;
  exerciseTitleEl.textContent = currentExercise.title;
  exercisePromptEl.innerHTML = currentExercise.prompt;
  exerciseResultEl.className = 'exercise-result';
  exerciseResultEl.textContent = '';
  updateSolvedBadge();
  exercisePanelEl.classList.add('visible');

  if (exerciseMode === 'predict') {
    codeEl.readOnly = true;
    runBtn.disabled = true;
    verifyBtnEl.style.display = 'none';
    codeEl.value = solutionViewed ? predictSolutionCode(currentExercise) : currentExercise.code; // código fijo y de solo lectura
    updateGutter();
    updateHighlight();
    renderPredictOptions();
    if (solutionViewed) { revealPredictAnswer(); runBtn.disabled = false; }
  } else {
    codeEl.readOnly = false;
    runBtn.disabled = false;
    verifyBtnEl.style.display = '';
    predictOptionsEl.style.display = 'none';
    predictOptionsEl.innerHTML = '';
    // el código en sí (lo que el usuario había escrito) ya se restauró aparte
  }
  updateFavButton();
  updateSolutionButtons();
  return true;
}

let solvedIds = lsGetSet(LS_SOLVED);
let currentStreak = lsGetNum(LS_STREAK);
let bestStreak = lsGetNum(LS_BEST);

let exerciseMode = 'write';

function activeDataset() {
  if (exerciseMode === 'bug') return EXERCISES_BUG;
  if (exerciseMode === 'predict') return EXERCISES_PREDICT;
  return EXERCISES;
}

function topicPoolMeta(topicKey, dataset) {
  const t = (dataset || activeDataset())[topicKey];
  if (!t) return [];
  if (t.generators) return t.generators.map(g => ({ id: g.id, difficulty: g.difficulty }));
  return t.items.map(it => ({ id: it.id, difficulty: it.difficulty }));
}

function allExerciseItems() {
  const out = [];
  for (const dataset of [EXERCISES, EXERCISES_BUG, EXERCISES_PREDICT]) {
    for (const topicKey of Object.keys(dataset)) {
      for (const item of topicPoolMeta(topicKey, dataset)) out.push({ topicKey, item });
    }
  }
  return out;
}

function refreshTopicOptions() {
  const prevValue = exerciseTopicEl.value;
  exerciseTopicEl.innerHTML = '';
  const optAll = document.createElement('option');
  optAll.value = '';
  optAll.textContent = L('Ejercicios: elegir tema', 'Exercises: choose a topic');
  exerciseTopicEl.appendChild(optAll);
  const favCount = favoritesFor(exerciseMode).length;
  const optFav = document.createElement('option');
  optFav.value = FAV_KEY;
  optFav.textContent = L(`⭐ Favoritos (${favCount})`, `⭐ Favorites (${favCount})`);
  optFav.disabled = favCount === 0;
  exerciseTopicEl.appendChild(optFav);
  const dataset = activeDataset();
  for (const key of Object.keys(dataset)) {
    const meta = topicPoolMeta(key, dataset);
    const solvedCount = meta.filter(it => solvedIds.has(it.id)).length;
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = `${dataset[key].label} (${solvedCount}/${meta.length})`;
    exerciseTopicEl.appendChild(opt);
  }
  exerciseTopicEl.value = prevValue;
}

function renderFavoritesList() {
  favoritesListEl.innerHTML = '';
  if (!favorites.length) {
    const empty = document.createElement('div');
    empty.className = 'favorites-empty';
    empty.textContent = L('Todavía no guardaste ejercicios.', 'You haven\'t saved any exercises yet.');
    favoritesListEl.appendChild(empty);
    return;
  }

  const modeLabels = { write: L('Escribir código', 'Write code'), bug: L('Encuentra el error', 'Find the bug'), predict: L('Predice la salida', 'Predict the output') };
  favorites.forEach((favorite, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'favorite-item';
    button.dataset.favoriteIndex = String(index);
    const title = document.createElement('span');
    title.className = 'favorite-item-title';
    title.textContent = favorite.exercise.title || L('Ejercicio sin título', 'Untitled exercise');
    const meta = document.createElement('span');
    meta.className = 'favorite-item-meta';
    meta.textContent = `${favorite.topicLabel || 'Favorito'} · ${modeLabels[favorite.mode] || favorite.mode}`;
    button.append(title, meta);
    favoritesListEl.appendChild(button);
  });
}

function openFavoriteByIndex(index) {
  const favorite = favorites[index];
  if (!favorite) return;
  exerciseMode = favorite.mode;
  exerciseModeEl.value = exerciseMode;
  refreshTopicOptions();
  exerciseTopicEl.value = FAV_KEY;
  exerciseDifficultyEl.value = '';
  currentTopicKey = favorite.topicKey;
  lastExerciseKey = favorite.exercise.id;
  lastFavKey = favorite.key;
  currentExercise = refreshSavedExercise(exerciseMode, favorite.exercise);
  presentCurrentExercise(favorite.topicLabel || '');
}

favoritesListEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-favorite-index]');
  if (button) openFavoriteByIndex(Number(button.dataset.favoriteIndex));
});
document.getElementById('favoritesToggleBtn').addEventListener('click', renderFavoritesList);

function refreshStats() {
  const all = allExerciseItems();
  const solvedCount = all.filter(({ item }) => solvedIds.has(item.id)).length;
  statProgressTextEl.textContent = `✓ ${solvedCount}/${all.length}`;
  statStreakEl.textContent = `🔥 ${currentStreak}`;
  refreshTopicOptions();
}

function resetProgress() {
  solvedIds = new Set();
  currentStreak = 0;
  bestStreak = 0;
  lsSaveSet(LS_SOLVED, solvedIds);
  lsSaveNum(LS_STREAK, 0);
  lsSaveNum(LS_BEST, 0);
  refreshStats();
  if (currentExercise) updateSolvedBadge();
}

resetProgressBtnEl.addEventListener('click', () => {
  if (confirm(L('¿Reiniciar todo el progreso, la racha y los ejercicios resueltos? Esta acción no se puede deshacer.', 'Reset all progress, streak and solved exercises? This cannot be undone.'))) {
    resetProgress();
  }
});

refreshStats();

let currentExercise = null;
let currentTopicKey = null;
let lastExerciseKey = null;
let solutionViewed = false;   // true si en este ejercicio ya se abrió "Ver solución" (entonces no cuenta como resuelto)

function updateSolvedBadge() {
  if (currentExercise && solvedIds.has(currentExercise.id)) {
    exerciseSolvedBadgeEl.style.display = '';
  } else {
    exerciseSolvedBadgeEl.style.display = 'none';
  }
}

function setExerciseResult(className, text) {
  exerciseResultEl.className = className;
  exerciseResultEl.textContent = '';
  const span = document.createElement('span');
  span.className = 'exercise-result-text';
  span.textContent = text;
  exerciseResultEl.appendChild(span);
  if (text) {
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'exercise-result-close';
    closeBtn.setAttribute('aria-label', 'Cerrar');
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', () => {
      exerciseResultEl.className = 'exercise-result';
      exerciseResultEl.textContent = '';
    });
    exerciseResultEl.appendChild(closeBtn);
  }
}

function renderPredictOptions() {
  predictOptionsEl.innerHTML = '';
  predictOptionsEl.style.display = '';
  predictOptionsEl.classList.remove('answered');
  currentExercise.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn predict-option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => answerPredict(i, btn));
    predictOptionsEl.appendChild(btn);
  });
}

function answerPredict(selectedIndex, btnEl) {
  if (!currentExercise || predictOptionsEl.classList.contains('answered')) return;
  predictOptionsEl.classList.add('answered');
  const buttons = Array.from(predictOptionsEl.querySelectorAll('button'));
  buttons.forEach(b => b.disabled = true);
  const correct = selectedIndex === currentExercise.answerIndex;
  buttons[currentExercise.answerIndex].classList.add('correct');
  if (!correct) btnEl.classList.add('incorrect');

  if (correct) {
    const alreadySolved = solvedIds.has(currentExercise.id);
    setExerciseResult('exercise-result show pass', alreadySolved
      ? L('✓ ¡Correcto! (ya lo habías resuelto antes)', '✓ Correct! (you had already solved it before)')
      : L('✓ ¡Correcto!', '✓ Correct!'));
    if (!alreadySolved) {
      solvedIds.add(currentExercise.id);
      lsSaveSet(LS_SOLVED, solvedIds);
    }
    currentStreak += 1;
    if (currentStreak > bestStreak) { bestStreak = currentStreak; lsSaveNum(LS_BEST, bestStreak); }
    lsSaveNum(LS_STREAK, currentStreak);
  } else {
    setExerciseResult('exercise-result show fail', L('✗ No — la respuesta correcta era: ', '✗ No — the correct answer was: ') + currentExercise.options[currentExercise.answerIndex]);
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
  }
  updateSolvedBadge();
  refreshStats();
}

// ---- "Ver solución": carga la solución del ejercicio actual en el editor ----
// (para los 3 modos: escribir -> el código de referencia; error -> el código
// corregido de BUG_SOLUTIONS; predice -> el código con su salida como comentario)
const solutionBtnEls = [document.getElementById('exerciseSolutionBtn')].filter(Boolean);

function updateSolutionButtons() {
  solutionBtnEls.forEach(b => { if (b) b.disabled = !currentExercise; });
  closeExerciseBtnEl.disabled = !currentExercise;   // sin ejercicio abierto no hay nada que cerrar
}

function predictSolutionCode(ex) {
  const salida = ex.options[ex.answerIndex].split('\n').map(l => '# ' + l).join('\n');
  return ex.code + L('\n\n# Salida:\n', '\n\n# Output:\n') + salida;
}

// marca la opción correcta y bloquea las demás, sin puntuar
function revealPredictAnswer() {
  if (!currentExercise || !currentExercise.options) return;
  predictOptionsEl.classList.add('answered');
  const buttons = Array.from(predictOptionsEl.querySelectorAll('button'));
  buttons.forEach(b => { b.disabled = true; });
  if (buttons[currentExercise.answerIndex]) buttons[currentExercise.answerIndex].classList.add('correct');
}

function solutionCodeFor(ex) {
  if (exerciseMode === 'predict') return predictSolutionCode(ex);
  if (exerciseMode === 'bug') return (typeof BUG_SOLUTIONS !== 'undefined' && BUG_SOLUTIONS[ex.id]) || '';
  return ex.code || '';   // escribir: el generador guarda su código de referencia
}

function showSolution() {
  if (!currentExercise) return;
  const code = solutionCodeFor(currentExercise);
  if (!code) {
    setExerciseResult('exercise-result show fail', L('Este ejercicio no tiene una solución disponible. Pide uno nuevo en el menú 🎲 Ejercicios.', 'This exercise has no solution available. Get a new one from the 🎲 Exercises menu.'));
    return;
  }
  // ver la solución es "rendirse" en este ejercicio: corta la racha (salvo que ya estuviera resuelto)
  if (!solutionViewed && !solvedIds.has(currentExercise.id) && currentStreak !== 0) {
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
  }
  solutionViewed = true;

  if (exerciseMode === 'predict') {
    // el código de "predice" es fijo y de solo lectura: no hay código del estudiante que proteger
    setEditorValue(code, 0, true);
    clearConsole();
    hideOutput();
    revealPredictAnswer();
    runBtn.disabled = false;   // el código sigue siendo de solo lectura, pero se puede ejecutar
    setExerciseResult('exercise-result show info',
      L('💡 La salida correcta es: ', '💡 The correct output is: ') + currentExercise.options[currentExercise.answerIndex] +
      L('\n(Como la viste, este ejercicio no cuenta como resuelto.)', '\n(Since you saw it, this exercise doesn\'t count as solved.)'));
  } else {
    // tu código se queda en el editor; la solución se abre en el panel de abajo para comparar
    showSolutionPanel(code);
    setExerciseResult('exercise-result show info', exerciseMode === 'bug'
      ? L('💡 Arriba está tu código y abajo el corregido: compáralos. Este ejercicio ya no cuenta como resuelto.', '💡 Your code is above and the fixed one below: compare them. This exercise no longer counts as solved.')
      : L('💡 Arriba está tu código y abajo la solución: compáralos. Este ejercicio ya no cuenta como resuelto.', '💡 Your code is above and the solution below: compare them. This exercise no longer counts as solved.'));
  }
  saveExerciseState();
}

function pickExercise() {
  // con "⭐ Favoritos" elegido se reparten tus ejercicios guardados (si no hay ninguno, cae al sorteo normal)
  if (exerciseTopicEl.value === FAV_KEY && favoritesFor(exerciseMode).length) { pickFavorite(); return; }
  const dataset = activeDataset();
  let topicKey = exerciseTopicEl.value;
  if (!topicKey || !dataset[topicKey]) {
    const keys = Object.keys(dataset);
    topicKey = keys[Math.floor(Math.random() * keys.length)];
    exerciseTopicEl.value = topicKey;
  }
  const topic = dataset[topicKey];
  const diffFilter = exerciseDifficultyEl.value;
  let poolMeta = topicPoolMeta(topicKey, dataset).filter(it => !diffFilter || it.difficulty === diffFilter);
  if (poolMeta.length === 0) poolMeta = topicPoolMeta(topicKey, dataset); // fallback if a topic has no items at that difficulty

  // prefer exercises not yet solved, when possible
  const unsolved = poolMeta.filter(it => !solvedIds.has(it.id));
  const candidates = unsolved.length > 0 ? unsolved : poolMeta;

  let idx = Math.floor(Math.random() * candidates.length);
  let pickedMeta = candidates[idx];
  if (candidates.length > 1 && pickedMeta.id === lastExerciseKey) {
    idx = (idx + 1) % candidates.length;
    pickedMeta = candidates[idx];
  }
  lastExerciseKey = pickedMeta.id;
  currentTopicKey = topicKey;

  if (topic.generators) {
    const genMeta = topic.generators.find(g => g.id === pickedMeta.id);
    let built, expected;
    try {
      built = genMeta.build();
      expected = computeExpected(built.code);
    } catch (e) {
      console.error(L('Error generando ejercicio procedural', 'Error generating procedural exercise'), genMeta.id, e);
      built = { prompt: L('Hubo un problema generando este ejercicio. Pide uno nuevo en el menú 🎲 Ejercicios (Nuevo ejercicio).', 'There was a problem generating this exercise. Ask for a new one in the 🎲 Exercises menu (New exercise).'), code: '' };
      expected = '';
    }
    currentExercise = { id: genMeta.id, difficulty: genMeta.difficulty, title: genMeta.title, prompt: built.prompt, expected, code: built.code };
  } else {
    currentExercise = topic.items.find(it => it.id === pickedMeta.id);
  }

  presentCurrentExercise(topic.label);
}


// muestra en el panel el ejercicio que está en currentExercise (sorteado o favorito)
function presentCurrentExercise(topicLabel) {
  solutionViewed = false;
  exerciseTopicLabelEl.textContent = topicLabel;
  exerciseDiffLabelEl.textContent = DIFFICULTY_LABEL[currentExercise.difficulty];
  exerciseDiffLabelEl.className = 'exercise-diff-pill ' + currentExercise.difficulty;
  exerciseTitleEl.textContent = currentExercise.title;
  exercisePromptEl.innerHTML = currentExercise.prompt;
  exerciseResultEl.className = 'exercise-result';
  exerciseResultEl.textContent = '';
  updateSolvedBadge();
  exercisePanelEl.classList.add('visible');
  clearConsole();
  hideOutput();

  if (exerciseMode === 'predict') {
    codeEl.readOnly = true;
    runBtn.disabled = true;
    verifyBtnEl.style.display = 'none';
    setEditorValue(currentExercise.code, 0, true);
    renderPredictOptions();
  } else {
    codeEl.readOnly = false;
    runBtn.disabled = false;
    verifyBtnEl.style.display = '';
    predictOptionsEl.style.display = 'none';
    predictOptionsEl.innerHTML = '';
    const starterCode = exerciseMode === 'bug' ? currentExercise.code : '';
    setEditorValue(starterCode, 0, true);
    codeEl.focus();
  }
  updateFavButton();
  updateSolutionButtons();
  saveExerciseState();
}

function pickFavorite() {
  const diffFilter = exerciseDifficultyEl.value;
  let pool = favoritesFor(exerciseMode);
  const filtered = pool.filter(f => !diffFilter || f.exercise.difficulty === diffFilter);
  if (filtered.length) pool = filtered;   // si ninguno tiene esa dificultad, se usan todos
  let pick = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && pick.key === lastFavKey) pick = pool[(pool.indexOf(pick) + 1) % pool.length];
  lastFavKey = pick.key;
  lastExerciseKey = pick.exercise.id;
  currentTopicKey = pick.topicKey;
  currentExercise = refreshSavedExercise(exerciseMode, pick.exercise);
  presentCurrentExercise(pick.topicLabel || '');
}

// ---- estrella ----
function isFavorite() {
  if (!currentExercise) return false;
  const key = exerciseFavKey(exerciseMode, currentExercise);
  return favorites.some(f => f.key === key);
}
function updateFavButton() {
  const on = isFavorite();
  favBtnEl.textContent = on ? '⭐' : '☆';
  favBtnEl.classList.toggle('on', on);
  favBtnEl.setAttribute('aria-pressed', String(on));
  const label = on ? L('Quitar de favoritos', 'Remove from favorites') : L('Guardar en favoritos', 'Save to favorites');
  favBtnEl.title = label;
  favBtnEl.setAttribute('aria-label', label);
}
function toggleFavorite() {
  if (!currentExercise) return;
  if (exerciseMode === 'write' && !currentExercise.code) return;   // un ejercicio que no se pudo generar no sirve de favorito
  const key = exerciseFavKey(exerciseMode, currentExercise);
  const i = favorites.findIndex(f => f.key === key);
  if (i >= 0) {
    favorites.splice(i, 1);
  } else {
    favorites.push({
      key,
      mode: exerciseMode,
      topicKey: currentTopicKey,
      topicLabel: exerciseTopicLabelEl.textContent,
      exercise: JSON.parse(JSON.stringify(currentExercise)),
    });
  }
  saveFavorites();
  updateFavButton();
  refreshTopicOptions();   // actualiza el contador de "⭐ Favoritos (n)"
  renderFavoritesList();
}
favBtnEl.addEventListener('click', toggleFavorite);

function verifyExercise() {
  if (!currentExercise) return;
  clearConsole();
  const code = codeEl.value;
  const lines = [];
  const interp = new Interpreter((msg, isErr) => {
    printLine(msg, isErr ? 'stderr' : 'stdout');
    if (!isErr) lines.push(msg);
  });
  try {
    interp.run(code);
  } catch (e) {
    printLine(e.message, 'error');
    setExerciseResult('exercise-result show fail', L('✗ Tu código tiene un error — revisa la salida de la consola.', '✗ Your code has an error — check the console output.'));
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
    return;
  }
  const actual = lines.join('\n').trim();
  const expected = currentExercise.expected.trim();
  if (actual === expected && solutionViewed) {
    setExerciseResult('exercise-result show info', L('✓ La salida coincide. Como viste la solución, este ejercicio no cuenta como resuelto: pide uno nuevo en el menú 🎲 Ejercicios.', '✓ The output matches. Since you saw the solution, this exercise doesn\'t count as solved: get a new one from the 🎲 Exercises menu.'));
    return;
  }
  if (actual === expected) {
    const alreadySolved = solvedIds.has(currentExercise.id);
    setExerciseResult('exercise-result show pass', alreadySolved
      ? L('✓ ¡Correcto! (ya lo habías resuelto antes)', '✓ Correct! (you had already solved it before)')
      : L('✓ ¡Correcto! La salida coincide.', '✓ Correct! The output matches.'));
    if (!alreadySolved) {
      solvedIds.add(currentExercise.id);
      lsSaveSet(LS_SOLVED, solvedIds);
    }
    currentStreak += 1;
    if (currentStreak > bestStreak) { bestStreak = currentStreak; lsSaveNum(LS_BEST, bestStreak); }
    lsSaveNum(LS_STREAK, currentStreak);
    updateSolvedBadge();
    refreshStats();
  } else {
    setExerciseResult('exercise-result show fail', L('✗ Aún no — tu salida fue:\n', '✗ Not yet — your output was:\n') + (actual || L('(sin salida)', '(no output)')) + L('\n\nSe esperaba:\n', '\n\nExpected:\n') + expected);
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
  }
}

exerciseModeEl.addEventListener('change', () => {
  exerciseMode = exerciseModeEl.value;
  exerciseTopicEl.value = '';
  refreshTopicOptions();
  if (exercisePanelEl.classList.contains('visible')) {
    pickExercise();
  }
});

exerciseBtnEl.addEventListener('click', pickExercise);
quickExerciseBtnEl.addEventListener('click', pickExercise);
verifyBtnEl.addEventListener('click', verifyExercise);
function closeExercisePanel() {
  exercisePanelEl.classList.remove('visible');
  currentExercise = null;
  solutionViewed = false;
  updateSolutionButtons();
  codeEl.readOnly = false;
  runBtn.disabled = false;
  predictOptionsEl.style.display = 'none';
  verifyBtnEl.style.display = 'none';
  hideOutput();
  clearExerciseState();
}

closeExerciseBtnEl.addEventListener('click', closeExercisePanel);
solutionBtnEls.forEach(b => b.addEventListener('click', showSolution));
document.getElementById('solutionRunBtn').addEventListener('click', () => {
  // ejecuta la solución sin tocar el editor: la ejecución usa codeEl, así que se hace de forma temporal
  const mine = codeEl.value;
  codeEl.value = solutionText;
  try { executeCode(); } finally { codeEl.value = mine; }
});
document.getElementById('solutionUseBtn').addEventListener('click', () => {
  if (!solutionText) return;
  setEditorValue(solutionText, 0, true);
  hideOutput();
});

restoreExerciseState();
updateSolutionButtons();

