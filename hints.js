// ---- hints.js ----
// Ayuda dentro del ejercicio:
//  - buildHints(mode, ex): escalera de pistas (de la más vaga a la más concreta)
//  - explainFailure(actual, expected): dice POR QUÉ la salida no coincide
//  - godotError(message): formatea un error del intérprete al estilo de Godot
// Son funciones puras (no tocan el DOM); exercises.js las usa.

const SOLUTION_UNLOCK_ATTEMPTS = 3;   // intentos fallidos para desbloquear la solución (escribir / error)

const HINT_KEYWORDS = ['if', 'elif', 'else', 'for', 'while', 'match', 'func', 'return', 'class', 'extends',
  'signal', 'enum', 'const', 'break', 'continue', 'pass', 'in', 'and', 'or', 'not'];

// palabras clave, funciones y métodos "de la biblioteca" que usa el código de referencia
function hintConcepts(code) {
  const found = [];
  const add = (w) => { if (!found.includes(w)) found.push(w); };
  const clean = code.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, '""').replace(/#.*$/gm, '');
  const wordRe = /[A-Za-z_]\w*/g;
  let m;
  while ((m = wordRe.exec(clean))) {
    const w = m[0];
    const before = clean[m.index - 1];
    const after = clean.slice(m.index + w.length).match(/^\s*(\()?/);
    if (HINT_KEYWORDS.includes(w) && before !== '.') add(w);
    else if (w === 'var') add(w);
    else if (typeof DOCS !== 'undefined' && DOCS[w] && (after && after[1] || before === '.')) add(w);
  }
  return found;
}

// esqueleto: conserva la sangría y la primera palabra de cada línea; el resto se tapa con …
function hintSkeleton(code) {
  return code.split('\n').map(line => {
    if (!line.trim()) return '';
    const m = line.match(/^(\s*)([A-Za-z_@]\w*)/);
    if (!m) return line.match(/^\s*/)[0] + '…';
    return m[1] + m[2] + ' …' + (line.trimEnd().endsWith(':') ? ':' : '');
  }).join('\n');
}

// primeras líneas del código de referencia (la mitad); con una sola línea, la mitad de sus caracteres
function hintFirstHalf(code) {
  const lines = code.split('\n').filter(l => l.trim() !== '');
  if (lines.length >= 3) return lines.slice(0, Math.ceil(lines.length / 2)).join('\n') + '\n…';
  if (lines.length === 2) return lines[0] + '\n…';
  const l = lines[0] || '';
  return l.slice(0, Math.max(3, Math.ceil(l.length / 2))) + '…';
}

const hintTokens = (s) => s.match(/\w+|"(?:[^"\\]|\\.)*"|\S/g) || [];

// modo "error": localiza la línea equivocada comparando con el código corregido
function bugDiff(buggy, fixed) {
  const a = buggy.split('\n'), b = fixed.split('\n');
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if ((a[i] || '').trim() !== (b[i] || '').trim()) return { line: i + 1, bad: a[i], good: b[i], total: [a.length, b.length] };
  }
  return null;
}

function buildHints(mode, ex, solutionCode) {
  const hints = [];
  const concepts = hintConcepts(mode === 'bug' ? (solutionCode || ex.code || '') : (solutionCode || ex.code || ''));
  const conceptsText = concepts.length
    ? L('Te van a hacer falta: ', 'You will need: ') + concepts.map(c => '<code>' + c + '</code>').join(', ') + '.'
    : L('Piensa primero qué valores necesitas guardar y qué quieres mostrar al final.', 'First think about which values you need to store and what you want to show at the end.');

  if (mode === 'predict') {
    hints.push({ html: conceptsText + ' ' + L('Sigue el código línea por línea y anota el valor de cada variable.', 'Follow the code line by line and write down the value of each variable.') });
    hints.push({ html: L('Descarté una respuesta incorrecta.', 'I ruled out one wrong answer.'), eliminate: 1 });
    hints.push({ html: L('Descarté otra respuesta incorrecta. Quedan dos.', 'I ruled out another wrong answer. Two are left.'), eliminate: 1 });
    return hints;
  }

  if (mode === 'bug') {
    const d = solutionCode ? bugDiff(ex.code || '', solutionCode) : null;
    if (d) {
      hints.push({ html: L(`El error está en la <b>línea ${d.line}</b>${d.total[0] !== d.total[1] ? ' (o falta / sobra una línea)' : ''}.`, `The bug is on <b>line ${d.line}</b>${d.total[0] !== d.total[1] ? ' (or a line is missing / extra)' : ''}.`) });
      const ta = hintTokens(d.bad || ''), tb = hintTokens(d.good || '');
      const diffCount = ta.length === tb.length ? ta.filter((t, i) => t !== tb[i]).length : -1;
      hints.push({ html: d.bad === undefined
        ? L('Falta una línea al final del código.', 'A line is missing at the end of the code.')
        : d.good === undefined
          ? L(`La línea ${d.line} sobra: revisa si hace falta.`, `Line ${d.line} is extra: check whether it is needed.`)
          : diffCount === 1
            ? L(`Mira bien <code>${escapeHintHtml(d.bad.trim())}</code>: hay que cambiar <b>una sola palabra o símbolo</b>.`, `Look closely at <code>${escapeHintHtml(d.bad.trim())}</code>: you need to change <b>a single word or symbol</b>.`)
            : L(`Mira bien <code>${escapeHintHtml(d.bad.trim())}</code>: esa línea necesita más de un cambio.`, `Look closely at <code>${escapeHintHtml(d.bad.trim())}</code>: that line needs more than one change.`) });
      if (d.good !== undefined && d.bad !== undefined && ta.length === tb.length) {
        const masked = tb.map((t, i) => t !== ta[i] ? '▮▮▮' : t).join(' ');
        hints.push({ html: L('La línea correcta tiene esta forma (▮▮▮ = lo que debes cambiar): ', 'The correct line has this shape (▮▮▮ = what you must change): ') + '<code>' + escapeHintHtml(masked) + '</code>' });
      } else {
        hints.push({ html: L('Empieza así la línea corregida: ', 'The fixed line starts like this: ') + '<code>' + escapeHintHtml(hintFirstHalf(d.good || '')) + '</code>' });
      }
      return hints;
    }
    // sin solución disponible: pistas genéricas
    hints.push({ html: conceptsText });
    hints.push({ html: L('Ejecuta el código y compara la salida con la esperada: ¿en qué línea empieza a diferir?', 'Run the code and compare the output with the expected one: on which line does it start to differ?') });
    return hints;
  }

  // modo "escribir"
  hints.push({ html: conceptsText + (solutionCode ? ' ' + L(`La solución de referencia tiene ${solutionCode.split('\n').filter(l => l.trim()).length} línea(s).`, `The reference solution has ${solutionCode.split('\n').filter(l => l.trim()).length} line(s).`) : '') });
  if (solutionCode) {
    hints.push({ html: L('Esta es la estructura (… = lo que tienes que escribir):', 'This is the structure (… = what you have to write):') + '<pre class="hint-code">' + escapeHintHtml(hintSkeleton(solutionCode)) + '</pre>' });
    hints.push({ html: L('Así empieza la solución:', 'This is how the solution starts:') + '<pre class="hint-code">' + escapeHintHtml(hintFirstHalf(solutionCode)) + '</pre>' });
  }
  return hints;
}

function escapeHintHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

// ¿por qué no coincide la salida?
function explainFailure(actual, expected) {
  const a = actual.split('\n'), e = expected.split('\n');
  const reasons = [];
  if (actual === '') {
    reasons.push(L('No imprimiste nada. ¿Olvidaste llamar a <code>print()</code>, o la función nunca se ejecuta?', 'You printed nothing. Did you forget <code>print()</code>, or is your function never called?'));
    return reasons;
  }
  if (actual.toLowerCase() === expected.toLowerCase()) {
    reasons.push(L('Casi: solo cambian las <b>mayúsculas/minúsculas</b>.', 'Close: only the <b>upper/lower case</b> differs.'));
    return reasons;
  }
  if (actual.replace(/\s+/g, '') === expected.replace(/\s+/g, '')) {
    reasons.push(L('Casi: solo cambian los <b>espacios o saltos de línea</b>.', 'Close: only the <b>spaces or line breaks</b> differ.'));
    return reasons;
  }
  if (a.length !== e.length && a.slice().sort().join('\n') === e.slice().sort().join('\n')) {
    reasons.push(L('Tienes las mismas líneas, pero repetidas distinto.', 'You have the same lines, but repeated differently.'));
  } else if (a.length === e.length && a.slice().sort().join('\n') === e.slice().sort().join('\n')) {
    reasons.push(L('Tienes las mismas líneas, pero en <b>distinto orden</b>.', 'You have the same lines, but in a <b>different order</b>.'));
  } else {
    if (a.length < e.length) reasons.push(L(`Imprimiste ${a.length} línea(s) y se esperaban ${e.length}: te <b>faltan</b> ${e.length - a.length}.`, `You printed ${a.length} line(s) and ${e.length} were expected: you are <b>missing</b> ${e.length - a.length}.`));
    else if (a.length > e.length) reasons.push(L(`Imprimiste ${a.length} línea(s) y se esperaban ${e.length}: te <b>sobran</b> ${a.length - e.length}.`, `You printed ${a.length} line(s) and ${e.length} were expected: you have <b>${a.length - e.length} too many</b>.`));
    for (let i = 0; i < Math.min(a.length, e.length); i++) {
      if (a[i] === e[i]) continue;
      const na = parseFloat(a[i]), ne = parseFloat(e[i]);
      let why = '';
      if (!isNaN(na) && !isNaN(ne) && na === ne) why = L(' Es el mismo valor, pero de <b>tipo distinto</b> (int vs float: <code>5</code> frente a <code>5.0</code>).', ' It is the same value but a <b>different type</b> (int vs float: <code>5</code> vs <code>5.0</code>).');
      else if (!isNaN(na) && !isNaN(ne)) why = L(' Revisa el cálculo: el número no es el esperado.', ' Check the calculation: the number is not the expected one.');
      else if ((a[i] === 'true' || a[i] === 'false') && (e[i] === 'true' || e[i] === 'false')) why = L(' El resultado de la condición es el contrario: revisa el operador de comparación.', ' The condition result is the opposite: check the comparison operator.');
      else if (a[i].trim() === e[i].trim()) why = L(' Solo cambian los espacios de los extremos.', ' Only the leading/trailing spaces differ.');
      reasons.push(L(`En la línea ${i + 1} de la salida obtuviste «${a[i]}» y se esperaba «${e[i]}».`, `On output line ${i + 1} you got "${a[i]}" and "${e[i]}" was expected.`) + why);
      break;
    }
  }
  return reasons;
}

// error del intérprete -> estilo Godot + explicación en cristiano
function godotError(message) {
  let line = null, msg = message;
  // los errores de bloques anidados llegan como "Línea 1: Línea 3: Línea 4: …": la que importa es la última (la más interna)
  let m;
  while ((m = msg.match(/^(?:Línea|Line) (\d+):\s*([\s\S]*)$/))) { line = m[1]; msg = m[2]; }
  const head = 'res://script.gd' + (line ? ':' + line : '') + ' - ' + L('Error de análisis: ', 'Parse Error: ') + msg;
  let tip = '';
  if (/Variable no definida|Undefined variable/.test(msg)) tip = L('Esa variable no existe en este punto: revisa que esté bien escrita y que la hayas declarado con <code>var</code> antes de usarla.', 'That variable does not exist at this point: check the spelling and that you declared it with <code>var</code> before using it.');
  else if (/Función no definida|Undefined function/.test(msg)) tip = L('Esa función no existe: revisa el nombre y que la definas con <code>func</code>.', 'That function does not exist: check the name and that you define it with <code>func</code>.');
  else if (/Se esperaba|Expected|Token inesperado|Unexpected/.test(msg)) tip = L('Error de sintaxis: revisa paréntesis, comillas, dos puntos <code>:</code> y la sangría de esa línea.', 'Syntax error: check parentheses, quotes, colons <code>:</code> and the indentation of that line.');
  else if (/División entre cero|Division by zero/.test(msg)) tip = L('Estás dividiendo entre 0.', 'You are dividing by 0.');
  else if (/límite de ejecución|Execution limit/.test(msg)) tip = L('Tu bucle no termina: revisa que la condición pueda volverse falsa.', 'Your loop never ends: check that its condition can become false.');
  else if (/reasignar la constante|reassign the constant/.test(msg)) tip = L('Las constantes (<code>const</code>) no se pueden cambiar; usa <code>var</code> si el valor debe variar.', 'Constants (<code>const</code>) cannot change; use <code>var</code> if the value must vary.');
  return { head, tip, line: line ? parseInt(line, 10) : null, msg };
}
