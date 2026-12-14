// ---- debug-explain.js ----
// Genera, para cada paso del depurador, una explicación en lenguaje simple:
// qué va a hacer la línea, con qué valores, y por qué cada variable termina
// valiendo lo que vale. Se apoya en el mismo Interpreter: evalúa (en silencio,
// sin imprimir ni modificar nada) las expresiones "puras" para mostrar los
// resultados intermedios. Las que podrían tener efectos (llamar a funciones
// propias, append, etc.) NO se evalúan por adelantado.
//
// Marcado de texto: <c>algo</c> = código en línea (el resto se escapa como HTML).

const DXT = (es, en) => L(es, en);
const dxC = (x) => '<c>' + x + '</c>';

function dxMarkup(text) {
  const esc = String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/&lt;c&gt;([\s\S]*?)&lt;\/c&gt;/g, '<code>$1</code>');
}

// ---------- formato de valores ----------
function dxShort(s, n) {
  n = n || 90;
  s = String(s);
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

function dxFmt(v) {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string') return '"' + v + '"';
  if (Array.isArray(v)) return '[' + v.map(dxFmt).join(', ') + ']';
  if (isVec(v)) return 'Vector2' + gdStr(v);
  if (v instanceof GDFloat) return gdStr(v);
  if (typeof v === 'object' && !v.__gdns && !v.__gdfunc && !v.__gdclass_instance && !v.__gdclass && !v.__gdsignal && !v.__gd_input) {
    return '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + dxFmt(x)).join(', ') + '}';
  }
  return gdStr(v);
}

function dxTypeLabel(v) {
  if (v === null || v === undefined) return DXT('vacío (null)', 'empty (null)');
  if (isVec(v)) return 'Vector2';
  if (Array.isArray(v)) return DXT(`lista de ${v.length}`, `list of ${v.length}`);
  if (typeof v === 'string') return DXT('texto', 'text');
  if (typeof v === 'boolean') return DXT('verdadero/falso', 'true/false');
  if (isNum(v)) return isF(v) ? DXT('número decimal', 'decimal number') : DXT('número entero', 'whole number');
  if (typeof v === 'object' && v.__gdfunc) return DXT('función', 'function');
  if (typeof v === 'object' && (v.__gdclass_instance || v.__gdclass)) return DXT('objeto', 'object');
  if (typeof v === 'object' && !v.__gdns && !v.__gdsignal && !v.__gd_input) return DXT('diccionario', 'dictionary');
  return '';
}

function dxSnapshotRich(scope) {
  const rich = {}, types = {};
  for (const key of Object.keys(scope)) {
    try { rich[key] = dxShort(dxFmt(scope[key]), 120); types[key] = dxTypeLabel(scope[key]); }
    catch (e) { rich[key] = '?'; types[key] = ''; }
  }
  return { rich, types };
}

// ---------- evaluación en silencio de expresiones puras ----------
const DX_PURE_METHODS = new Set(['length', 'size', 'has', 'find', 'count', 'join', 'to_upper', 'to_lower', 'strip_edges',
  'split', 'begins_with', 'ends_with', 'replace', 'substr', 'format', 'keys', 'values', 'duplicate', 'slice']);
const DX_PURE_FUNCS = new Set(['abs', 'min', 'max', 'str', 'int', 'float', 'round', 'floor', 'ceil', 'sqrt', 'pow',
  'clamp', 'sign', 'len', 'absf', 'absi', 'minf', 'maxf', 'mini', 'maxi', 'clampi', 'clampf', 'roundi', 'floori', 'ceili']);

function dxPure(n, ctx) {
  if (!n) return false;
  switch (n.type) {
    case 'lit': case 'var': return true;
    case 'array': return n.items.every(i => dxPure(i, ctx));
    case 'dict': return n.pairs.every(([k, v]) => dxPure(k, ctx) && dxPure(v, ctx));
    case 'ternary': return dxPure(n.cond, ctx) && dxPure(n.then, ctx) && dxPure(n.otherwise, ctx);
    case 'neg': case 'not': return dxPure(n.value, ctx);
    case 'and': case 'or': case 'cmp': case 'bin': case 'in': return dxPure(n.left, ctx) && dxPure(n.right, ctx);
    case 'index': return dxPure(n.target, ctx) && dxPure(n.index, ctx);
    case 'member': return dxPure(n.target, ctx);
    case 'method': return DX_PURE_METHODS.has(n.name) && dxPure(n.target, ctx) && n.args.every(a => dxPure(a, ctx));
    case 'call': return n.callee.type === 'var' && DX_PURE_FUNCS.has(n.callee.name) && !ctx.interp.functions[n.callee.name]
      && n.args.every(a => dxPure(a, ctx));
    default: return false;
  }
}

function dxEval(node, ctx) {
  if (!dxPure(node, ctx)) return { ok: false };
  const it = ctx.interp;
  const op = it.onPrint, os = it.onStep, st = it.steps;
  it.onPrint = () => {}; it.onStep = null;
  try { return { ok: true, v: it.eval(node, ctx.scope) }; }
  catch (e) { return { ok: false, err: e }; }
  finally { it.onPrint = op; it.onStep = os; it.steps = st; }
}

// ---------- AST -> texto (con o sin valores sustituidos) ----------
function dxPrec(n) {
  if (n.type === 'bin') return (n.op === '*' || n.op === '/' || n.op === '%') ? 6 : 5;
  return ({ ternary: 0, or: 1, and: 2, not: 3, cmp: 4, in: 4, neg: 7 })[n.type] ?? 9;
}

function dxSrc(n, ctx, subst, parentPrec) {
  parentPrec = parentPrec || 0;
  const p = dxPrec(n);
  const S = (x, pp) => dxSrc(x, ctx, subst, pp);
  let s;
  switch (n.type) {
    case 'lit': s = dxFmt(n.value); break;
    case 'var': {
      s = n.name;
      if (subst) {
        const r = dxEval(n, ctx);
        if (r.ok && !(r.v && typeof r.v === 'object' && (r.v.__gdfunc || r.v.__gdns))) s = dxShort(dxFmt(r.v), 60);
      }
      break;
    }
    case 'array': s = '[' + n.items.map(i => S(i)).join(', ') + ']'; break;
    case 'dict': s = '{' + n.pairs.map(([k, v]) => S(k) + ': ' + S(v)).join(', ') + '}'; break;
    case 'ternary': s = S(n.then, 1) + ' if ' + S(n.cond, 1) + ' else ' + S(n.otherwise, 0); break;
    case 'neg': s = '-' + S(n.value, 7); break;
    case 'not': s = 'not ' + S(n.value, 3); break;
    case 'and': case 'or': s = S(n.left, p) + ' ' + n.type + ' ' + S(n.right, p + 1); break;
    case 'cmp': s = S(n.left, p + 1) + ' ' + n.op + ' ' + S(n.right, p + 1); break;
    case 'in': s = S(n.left, p + 1) + ' in ' + S(n.right, p + 1); break;
    case 'bin': s = S(n.left, p) + ' ' + n.op + ' ' + S(n.right, p + 1); break;
    case 'index': s = S(n.target, 9) + '[' + S(n.index, 0) + ']'; break;
    case 'member': s = S(n.target, 9) + '.' + n.name; break;
    case 'method': s = S(n.target, 9) + '.' + n.name + '(' + n.args.map(a => S(a)).join(', ') + ')'; break;
    case 'call': s = dxSrc(n.callee, ctx, false, 9) + '(' + n.args.map(a => S(a)).join(', ') + ')'; break;
    default: s = '…';
  }
  return p < parentPrec ? '(' + s + ')' : s;
}

function dxRoot(n) {
  while (n && (n.type === 'index' || n.type === 'member' || n.type === 'method')) n = n.target;
  return n && n.type === 'var' ? n.name : null;
}

// ---------- notas: qué hace cada método / función / operador ----------
function dxArg(a) {
  if (a === ' ') return DXT('" " (un espacio)', '" " (a space)');
  if (a === '') return DXT('"" (nada)', '"" (nothing)');
  return dxFmt(a);
}

const DX_METHODS = {
  String: {
    split: (a, r) => [`corta el texto en pedazos cada vez que encuentra ${dxC(dxArg(a[0]))}; el resultado es una lista con ${r.length} pedazo(s)`,
      `cuts the text into pieces every time it finds ${dxC(dxArg(a[0]))}; the result is a list with ${r.length} piece(s)`],
    length: (a, r) => [`cuenta cuántos caracteres tiene el texto (los espacios también cuentan): ${dxC(dxFmt(r))}`,
      `counts how many characters the text has (spaces count too): ${dxC(dxFmt(r))}`],
    to_upper: () => ['pasa todo el texto a MAYÚSCULAS', 'turns all the text into UPPERCASE'],
    to_lower: () => ['pasa todo el texto a minúsculas', 'turns all the text into lowercase'],
    strip_edges: () => ['quita los espacios del principio y del final', 'removes the spaces at the start and the end'],
    begins_with: (a) => [`pregunta si el texto empieza con ${dxC(dxFmt(a[0]))}`, `asks whether the text starts with ${dxC(dxFmt(a[0]))}`],
    ends_with: (a) => [`pregunta si el texto termina con ${dxC(dxFmt(a[0]))}`, `asks whether the text ends with ${dxC(dxFmt(a[0]))}`],
    replace: (a) => [`cambia cada ${dxC(dxFmt(a[0]))} por ${dxC(dxFmt(a[1]))}`, `replaces every ${dxC(dxFmt(a[0]))} with ${dxC(dxFmt(a[1]))}`],
    substr: () => ['saca un pedazo del texto (desde una posición, con cierta cantidad de letras)', 'takes a piece of the text (from a position, with a given length)'],
    find: (a, r) => [`busca ${dxC(dxFmt(a[0]))} y da la posición donde empieza (la primera letra es la 0); si no está da -1: ${dxC(dxFmt(r))}`,
      `looks for ${dxC(dxFmt(a[0]))} and gives the position where it starts (the first letter is 0); -1 if missing: ${dxC(dxFmt(r))}`],
    count: (a, r) => [`cuenta cuántas veces aparece ${dxC(dxFmt(a[0]))}: ${dxC(dxFmt(r))}`, `counts how many times ${dxC(dxFmt(a[0]))} appears: ${dxC(dxFmt(r))}`],
    format: () => ['reemplaza los %s / %d del texto por los valores dados', 'replaces the %s / %d in the text with the given values'],
  },
  Array: {
    size: (a, r) => [`cuenta cuántos elementos tiene la lista: ${dxC(dxFmt(r))}`, `counts how many elements the list has: ${dxC(dxFmt(r))}`],
    has: (a, r) => [`pregunta si ${dxC(dxFmt(a[0]))} está dentro de la lista: ${dxC(dxFmt(r))}`, `asks whether ${dxC(dxFmt(a[0]))} is inside the list: ${dxC(dxFmt(r))}`],
    find: (a, r) => [`busca ${dxC(dxFmt(a[0]))} y da su posición (la primera es la 0); si no está da -1: ${dxC(dxFmt(r))}`,
      `looks for ${dxC(dxFmt(a[0]))} and gives its position (the first is 0); -1 if missing: ${dxC(dxFmt(r))}`],
    count: (a, r) => [`cuenta cuántas veces aparece ${dxC(dxFmt(a[0]))}: ${dxC(dxFmt(r))}`, `counts how many times ${dxC(dxFmt(a[0]))} appears: ${dxC(dxFmt(r))}`],
    join: (a) => [`pega todos los elementos en un solo texto, poniendo ${dxC(dxArg(a[0] === undefined ? '' : a[0]))} entre cada uno`,
      `glues all the elements into one text, putting ${dxC(dxArg(a[0] === undefined ? '' : a[0]))} between each`],
    duplicate: () => ['hace una copia de la lista', 'makes a copy of the list'],
    slice: () => ['saca un pedazo de la lista', 'takes a piece of the list'],
  },
  Dictionary: {
    keys: () => ['da la lista de claves del diccionario', 'gives the list of keys of the dictionary'],
    values: () => ['da la lista de valores del diccionario', 'gives the list of values of the dictionary'],
    size: (a, r) => [`cuenta cuántas claves tiene: ${dxC(dxFmt(r))}`, `counts how many keys it has: ${dxC(dxFmt(r))}`],
    has: (a, r) => [`pregunta si existe la clave ${dxC(dxFmt(a[0]))}: ${dxC(dxFmt(r))}`, `asks whether the key ${dxC(dxFmt(a[0]))} exists: ${dxC(dxFmt(r))}`],
    duplicate: () => ['hace una copia del diccionario', 'makes a copy of the dictionary'],
  },
};

const DX_FUNCS = {
  abs: ['da el valor sin signo negativo', 'gives the value without the minus sign'],
  absi: ['da el valor sin signo negativo', 'gives the value without the minus sign'],
  absf: ['da el valor sin signo negativo', 'gives the value without the minus sign'],
  min: ['se queda con el menor', 'keeps the smallest'],
  max: ['se queda con el mayor', 'keeps the largest'],
  str: ['convierte el valor en texto', 'turns the value into text'],
  int: ['lo convierte en entero (corta los decimales)', 'turns it into a whole number (drops the decimals)'],
  float: ['lo convierte en número decimal', 'turns it into a decimal number'],
  round: ['redondea al entero más cercano', 'rounds to the nearest whole number'],
  floor: ['redondea hacia abajo', 'rounds down'],
  ceil: ['redondea hacia arriba', 'rounds up'],
  sqrt: ['calcula la raíz cuadrada', 'computes the square root'],
  pow: ['eleva el primer número a la potencia del segundo', 'raises the first number to the power of the second'],
  clamp: ['limita el valor para que no se pase de un mínimo y un máximo', 'limits the value so it stays between a minimum and a maximum'],
  sign: ['da -1, 0 o 1 según el signo', 'gives -1, 0 or 1 depending on the sign'],
  len: ['cuenta cuántos elementos o caracteres tiene', 'counts how many elements or characters it has'],
};

function dxNotes(node, ctx, out, seen) {
  if (!node || typeof node !== 'object') return;
  switch (node.type) {
    case 'array': node.items.forEach(i => dxNotes(i, ctx, out, seen)); return;
    case 'dict': node.pairs.forEach(([k, v]) => { dxNotes(k, ctx, out, seen); dxNotes(v, ctx, out, seen); }); return;
    case 'ternary': dxNotes(node.cond, ctx, out, seen); dxNotes(node.then, ctx, out, seen); dxNotes(node.otherwise, ctx, out, seen); return;
    case 'neg': case 'not': dxNotes(node.value, ctx, out, seen); return;
    case 'and': case 'or': case 'cmp': case 'in': dxNotes(node.left, ctx, out, seen); dxNotes(node.right, ctx, out, seen); break;
    case 'index': dxNotes(node.target, ctx, out, seen); dxNotes(node.index, ctx, out, seen); return;
    case 'member': dxNotes(node.target, ctx, out, seen); return;
    case 'bin': {
      dxNotes(node.left, ctx, out, seen); dxNotes(node.right, ctx, out, seen);
      if (node.op === '%' && !seen.has('%')) {
        seen.add('%');
        out.push(DXT(`${dxC('%')} da el resto de la división (ej. ${dxC('7 % 2')} da 1).`, `${dxC('%')} gives the remainder of a division (e.g. ${dxC('7 % 2')} gives 1).`));
      }
      if (node.op === '+' && !seen.has('+')) {
        const l = dxEval(node.left, ctx), r = dxEval(node.right, ctx);
        if (l.ok && r.ok && (typeof l.v === 'string' || typeof r.v === 'string')) {
          seen.add('+');
          out.push(DXT(`Con textos, ${dxC('+')} los pega uno detrás del otro (concatenar).`, `With text, ${dxC('+')} glues them one after the other (concatenation).`));
        }
      }
      return;
    }
    case 'method': {
      dxNotes(node.target, ctx, out, seen); node.args.forEach(a => dxNotes(a, ctx, out, seen));
      const o = dxEval(node.target, ctx);
      if (!o.ok) return;
      const doc = (DX_METHODS[gdTypeName(o.v)] || {})[node.name];
      if (!doc) return;
      const args = node.args.map(a => dxEval(a, ctx));
      const res = dxEval(node, ctx);
      if (args.some(a => !a.ok) || !res.ok) return;
      const key = 'm:' + node.name;
      if (seen.has(key)) return;
      seen.add(key);
      const [es, en] = doc(args.map(a => a.v), res.v, o.v);
      out.push(DXT(`${dxC('.' + node.name + '(…)')} ${es}.`, `${dxC('.' + node.name + '(…)')} ${en}.`));
      return;
    }
    case 'call': {
      node.args.forEach(a => dxNotes(a, ctx, out, seen));
      const nm = node.callee.type === 'var' ? node.callee.name : null;
      if (nm && DX_FUNCS[nm] && !seen.has('f:' + nm)) {
        seen.add('f:' + nm);
        out.push(DXT(`${dxC(nm + '(…)')} ${DX_FUNCS[nm][0]}.`, `${dxC(nm + '(…)')} ${DX_FUNCS[nm][1]}.`));
      }
      return;
    }
    default: return;
  }
}

function dxNotesFor(node, ctx) {
  const out = [];
  try { dxNotes(node, ctx, out, new Set()); } catch (e) { /* las notas son opcionales */ }
  return out;
}

// ---------- condiciones (if / elif / while) ----------
const DX_CMP_WORDS = {
  '==': ['es igual a', 'equals'], '!=': ['es distinto de', 'is different from'],
  '<': ['es menor que', 'is less than'], '>': ['es mayor que', 'is greater than'],
  '<=': ['es menor o igual que', 'is less than or equal to'], '>=': ['es mayor o igual que', 'is greater than or equal to'],
};

const dxYesNo = (b) => b ? DXT('sí', 'yes') : DXT('no', 'no');
const dxTF = (b) => b ? DXT('VERDADERO', 'TRUE') : DXT('FALSO', 'FALSE');

function dxCondLines(node, ctx, lines) {
  switch (node.type) {
    case 'and': case 'or': dxCondLines(node.left, ctx, lines); dxCondLines(node.right, ctx, lines); return;
    case 'not': dxCondLines(node.value, ctx, lines); return;
    case 'cmp': case 'in': {
      const l = dxEval(node.left, ctx), r = dxEval(node.right, ctx), res = dxEval(node, ctx);
      if (!l.ok || !r.ok || !res.ok) return;
      const b = truthy(res.v);
      const words = node.type === 'in'
        ? [DXT('está dentro de', 'is inside'), 'is inside']
        : DX_CMP_WORDS[node.op];
      const w = node.type === 'in' ? words[0] : DXT(words[0], words[1]);
      lines.push({ k: b ? 'ok' : 'no', t: DXT(
        `${dxC(dxSrc(node, ctx, false))} → ¿${dxC(dxShort(dxFmt(l.v), 40))} ${w} ${dxC(dxShort(dxFmt(r.v), 40))}? → ${dxYesNo(b)}`,
        `${dxC(dxSrc(node, ctx, false))} → ${dxC(dxShort(dxFmt(l.v), 40))} ${w} ${dxC(dxShort(dxFmt(r.v), 40))}? → ${dxYesNo(b)}`) });
      return;
    }
    default: {
      const res = dxEval(node, ctx);
      if (!res.ok) return;
      const b = truthy(res.v);
      lines.push({ k: b ? 'ok' : 'no', t: DXT(
        `${dxC(dxSrc(node, ctx, false))} vale ${dxC(dxShort(dxFmt(res.v), 40))} → cuenta como ${dxTF(b)}`,
        `${dxC(dxSrc(node, ctx, false))} is ${dxC(dxShort(dxFmt(res.v), 40))} → counts as ${dxTF(b)}`) });
    }
  }
}

// Describe una condición. Devuelve { ok, truth } (ok=false si no se pudo adelantar).
function dxCondition(label, node, ctx, lines) {
  const r = dxEval(node, ctx);
  lines.push({ k: 'text', t: DXT(`Revisa la condición del ${dxC(label)}:`, `Checks the ${dxC(label)} condition:`) });
  lines.push({ k: 'code', t: dxSrc(node, ctx, false) });
  if (!r.ok) {
    lines.push({ k: 'note', t: DXT('(No se puede adelantar su resultado porque llama a una función propia; mira a qué línea salta el siguiente paso.)',
      '(Its result can\'t be previewed because it calls one of your functions; see which line the next step jumps to.)') });
    return { ok: false };
  }
  dxCondLines(node, ctx, lines);
  dxNotesFor(node, ctx).forEach(n => lines.push({ k: 'note', t: n }));
  const t = truthy(r.v);
  if (node.type === 'and') lines.push({ k: 'note', t: DXT(`Con ${dxC('and')} tienen que cumplirse las dos partes.`, `With ${dxC('and')} both parts must be true.`) });
  if (node.type === 'or') lines.push({ k: 'note', t: DXT(`Con ${dxC('or')} basta con que se cumpla una.`, `With ${dxC('or')} it is enough that one is true.`) });
  lines.push({ k: t ? 'ok' : 'no', t: DXT(`En total la condición es ${dxTF(t)}.`, `Overall the condition is ${dxTF(t)}.`) });
  return { ok: true, truth: t };
}

// ---------- describir una expresión (parte derecha de var / asignación) ----------
function dxDescribe(expr, ctx, lines, lead) {
  const orig = dxSrc(expr, ctx, false);
  if (expr.type === 'lit') {
    lines.push({ k: 'text', t: DXT(`Le guarda el valor que escribiste directamente: ${dxC(orig)}.`, `Stores the value you typed directly: ${dxC(orig)}.`) });
    return { ok: true, v: expr.value, orig, literal: true };
  }
  if ((expr.type === 'array' || expr.type === 'dict') && dxPure(expr, ctx) && dxSrc(expr, ctx, true) === orig) {
    const lit = dxEval(expr, ctx);
    if (lit.ok) {
      lines.push({ k: 'text', t: DXT(`Le guarda ${expr.type === 'array' ? 'la lista' : 'el diccionario'} que escribiste: ${dxC(dxShort(orig, 100))}.`,
        `Stores the ${expr.type === 'array' ? 'list' : 'dictionary'} you typed: ${dxC(dxShort(orig, 100))}.`) });
      return { ok: true, v: lit.v, orig, literal: true };
    }
  }
  const r = dxEval(expr, ctx);
  lines.push({ k: 'text', t: lead || DXT('Calcula la parte derecha:', 'Computes the right-hand side:') });
  lines.push({ k: 'code', t: orig });
  if (!r.ok) {
    lines.push({ k: 'note', t: DXT('(Incluye una llamada a una función propia o algo que cambia datos, así que el resultado se ve en el paso siguiente.)',
      '(It includes a call to one of your functions or something that changes data, so the result shows in the next step.)') });
    return { ok: false, orig };
  }
  const sub = dxSrc(expr, ctx, true);
  if (sub !== orig) {
    lines.push({ k: 'text', t: DXT('Reemplazando cada variable por su valor actual queda:', 'Replacing each variable with its current value gives:') });
    lines.push({ k: 'code', t: dxShort(sub, 140) });
  }
  const notes = dxNotesFor(expr, ctx);
  notes.forEach(n => lines.push({ k: 'note', t: n }));
  lines.push({ k: 'res', t: DXT(`Resultado: ${dxC(dxShort(dxFmt(r.v), 120))}`, `Result: ${dxC(dxShort(dxFmt(r.v), 120))}`) });
  return { ok: true, v: r.v, orig, sub, note: notes[0] };
}

// Razón corta para el panel de variables. {v} se reemplaza por el valor actual.
function dxReasonForExpr(no, verbEs, verbEn, d) {
  if (d.literal) return DXT(`Línea ${no}: se le asignó directamente ${dxC(dxShort(dxFmt(d.v), 80))}.`, `Line ${no}: it was directly assigned ${dxC(dxShort(dxFmt(d.v), 80))}.`);
  const extra = d.note ? ' ' + d.note : '';
  return DXT(`Línea ${no}: ${verbEs} ${dxC(dxShort(d.orig, 60))} y dio {v}.${extra}`, `Line ${no}: ${verbEn} ${dxC(dxShort(d.orig, 60))} and got {v}.${extra}`);
}

const DX_MUT = {
  append: ['agrega {0} al final de la lista', 'adds {0} to the end of the list'],
  push_back: ['agrega {0} al final de la lista', 'adds {0} to the end of the list'],
  pop_back: ['saca el último elemento de la lista', 'removes the last element of the list'],
  pop_front: ['saca el primer elemento de la lista', 'removes the first element of the list'],
  erase: ['borra {0}', 'removes {0}'],
  clear: ['vacía la lista (o diccionario)', 'empties the list (or dictionary)'],
  reverse: ['da vuelta el orden de la lista', 'reverses the order of the list'],
  sort: ['ordena la lista de menor a mayor', 'sorts the list from smallest to largest'],
  insert: ['mete {1} en la posición {0}', 'inserts {1} at position {0}'],
};

// ---------- explicación principal por sentencia ----------
function dxExplain(s, scope, ctx) {
  ctx.scope = scope;
  const no = s.lineNo;
  const lines = [];
  const effects = {};
  const loopReasons = {};
  const T = DXT;

  // ¿es la primera sentencia del cuerpo de un bucle? -> nota de "vuelta k"
  const loop = ctx.loops.get(s);
  if (loop) {
    loop.count++;
    if (loop.kind === 'for') {
      const k = loop.count;
      const val = loop.values ? loop.values[k - 1] : undefined;
      if (loop.values) {
        lines.push({ k: 'loop', t: T(`🔁 Vuelta ${k} de ${loop.values.length} del ${dxC('for')} (línea ${loop.forLine}): ${dxC(loop.varName)} toma el valor ${dxC(dxShort(dxFmt(val), 50))}.`,
          `🔁 Round ${k} of ${loop.values.length} of the ${dxC('for')} (line ${loop.forLine}): ${dxC(loop.varName)} takes the value ${dxC(dxShort(dxFmt(val), 50))}.`) });
        loopReasons[loop.varName] = T(`Vuelta ${k} de ${loop.values.length} del for (línea ${loop.forLine}): ${dxC(loop.varName)} toma el ${loop.what(k)} de ${dxC(dxShort(loop.iterSrc, 40))}.`,
          `Round ${k} of ${loop.values.length} of the for (line ${loop.forLine}): ${dxC(loop.varName)} takes ${loop.what(k)} of ${dxC(dxShort(loop.iterSrc, 40))}.`);
      } else {
        lines.push({ k: 'loop', t: T(`🔁 Vuelta ${k} del ${dxC('for')} (línea ${loop.forLine}): ${dxC(loop.varName)} toma el siguiente valor.`,
          `🔁 Round ${k} of the ${dxC('for')} (line ${loop.forLine}): ${dxC(loop.varName)} takes the next value.`) });
        loopReasons[loop.varName] = T(`Vuelta ${k} del for (línea ${loop.forLine}): toma el siguiente valor.`, `Round ${k} of the for (line ${loop.forLine}): takes the next value.`);
      }
    } else {
      const sub = [];
      dxCondLines(loop.cond, ctx, sub);
      lines.push({ k: 'loop', t: T(`🔁 Vuelta ${loop.count} del ${dxC('while')} (línea ${loop.whileLine}): la condición ${dxC(dxShort(dxSrc(loop.cond, ctx, false), 50))} siguió siendo verdadera.`,
        `🔁 Round ${loop.count} of the ${dxC('while')} (line ${loop.whileLine}): the condition ${dxC(dxShort(dxSrc(loop.cond, ctx, false), 50))} was still true.`) });
      sub.forEach(l => lines.push(l));
    }
  }

  const reasonVerb = [T('se calculó', 'it computed'), 'it computed'];

  switch (s.type) {
    case 'var': case 'const': {
      const isConst = s.type === 'const';
      lines.push({ k: 'text', t: T(`Crea la ${isConst ? 'constante' : 'variable'} ${dxC(s.name)}.`, `Creates the ${isConst ? 'constant' : 'variable'} ${dxC(s.name)}.`) });
      if (s.type === 'var' && !s.hasInit) {
        lines.push({ k: 'res', t: T(`Como no le diste un valor, empieza vacía: ${dxC('null')}.`, `Since you gave it no value, it starts empty: ${dxC('null')}.`) });
        effects[s.name] = T(`Línea ${no}: se creó sin valor, por eso es {v}.`, `Line ${no}: it was created with no value, so it is {v}.`);
        break;
      }
      const d = dxDescribe(s.expr, ctx, lines);
      if (d.ok) lines.push({ k: 'res', t: T(`Así que ${dxC(s.name)} pasa a valer ${dxC(dxShort(dxFmt(d.v), 120))}.`, `So ${dxC(s.name)} now equals ${dxC(dxShort(dxFmt(d.v), 120))}.`) });
      effects[s.name] = d.ok ? dxReasonForExpr(no, reasonVerb[0], reasonVerb[1], d)
        : T(`Línea ${no}: se guardó el resultado de ${dxC(dxShort(d.orig, 60))}, que fue {v}.`, `Line ${no}: it stored the result of ${dxC(dxShort(d.orig, 60))}, which was {v}.`);
      break;
    }
    case 'vardestruct': {
      lines.push({ k: 'text', t: T(`Reparte los elementos de una lista en las variables ${s.names.map(dxC).join(', ')}, en orden.`, `Splits the elements of a list into the variables ${s.names.map(dxC).join(', ')}, in order.`) });
      const d = dxDescribe(s.expr, ctx, lines);
      s.names.forEach((n, i) => { effects[n] = T(`Línea ${no}: es el elemento ${i} de la lista que se repartió.`, `Line ${no}: it is element ${i} of the list that was unpacked.`); });
      break;
    }
    case 'assign': {
      const tgtSrc = dxSrc(s.target, ctx, false);
      const root = dxRoot(s.target);
      if (s.op === '=') {
        lines.push({ k: 'text', t: T(`Guarda un valor nuevo en ${dxC(tgtSrc)}.`, `Stores a new value in ${dxC(tgtSrc)}.`) });
        const d = dxDescribe(s.expr, ctx, lines);
        if (d.ok && s.target.type === 'var') lines.push({ k: 'res', t: T(`${dxC(tgtSrc)} pasa a valer ${dxC(dxShort(dxFmt(d.v), 120))}.`, `${dxC(tgtSrc)} now equals ${dxC(dxShort(dxFmt(d.v), 120))}.`) });
        if (root) {
          effects[root] = s.target.type === 'var'
            ? (d.ok ? dxReasonForExpr(no, reasonVerb[0], reasonVerb[1], d) : T(`Línea ${no}: se le guardó el resultado de ${dxC(dxShort(d.orig, 60))}.`, `Line ${no}: it stored the result of ${dxC(dxShort(d.orig, 60))}.`))
            : T(`Línea ${no}: ${dxC(dxShort(tgtSrc, 40))} fue reemplazado por ${d.ok ? dxC(dxShort(dxFmt(d.v), 40)) : dxC(dxShort(d.orig, 40))}.`,
              `Line ${no}: ${dxC(dxShort(tgtSrc, 40))} was replaced by ${d.ok ? dxC(dxShort(dxFmt(d.v), 40)) : dxC(dxShort(d.orig, 40))}.`);
        }
      } else {
        const bop = s.op.slice(0, -1);
        lines.push({ k: 'text', t: T(`${dxC(tgtSrc + ' ' + s.op + ' …')} es lo mismo que ${dxC(tgtSrc + ' = ' + tgtSrc + ' ' + bop + ' …')}.`, `${dxC(tgtSrc + ' ' + s.op + ' …')} is the same as ${dxC(tgtSrc + ' = ' + tgtSrc + ' ' + bop + ' …')}.`) });
        const old = dxEval(s.target, ctx);
        const rhs = dxEval(s.expr, ctx);
        if (old.ok) lines.push({ k: 'text', t: T(`Antes ${dxC(tgtSrc)} valía ${dxC(dxShort(dxFmt(old.v), 60))}.`, `Before, ${dxC(tgtSrc)} was ${dxC(dxShort(dxFmt(old.v), 60))}.`) });
        if (s.expr.type !== 'lit') {
          const d = dxDescribe(s.expr, ctx, lines, T('El valor que se usa se calcula así:', 'The value used is computed like this:'));
        } else {
          lines.push({ k: 'text', t: T(`El valor que se usa es ${dxC(dxFmt(s.expr.value))}.`, `The value used is ${dxC(dxFmt(s.expr.value))}.`) });
        }
        if (old.ok && rhs.ok) {
          let nv2 = null;
          try { nv2 = arith(bop, old.v, rhs.v); } catch (e) { nv2 = null; }
          if (nv2 !== null) {
            const dx = dxShort(dxFmt(old.v), 40) + ' ' + bop + ' ' + dxShort(dxFmt(rhs.v), 40);
            const verbEs = { '+': typeof old.v === 'string' ? 'se le pegó' : 'se le sumó', '-': 'se le restó', '*': 'se multiplicó por', '/': 'se dividió entre' }[bop] || 'se operó con';
            const verbEn = { '+': typeof old.v === 'string' ? 'was appended' : 'was added', '-': 'was subtracted', '*': 'was multiplied by', '/': 'was divided by' }[bop] || 'was combined with';
            lines.push({ k: 'res', t: T(`Cuenta: ${dxC(dx)} = ${dxC(dxShort(dxFmt(nv2), 60))}. Así ${dxC(tgtSrc)} pasa a valer ${dxC(dxShort(dxFmt(nv2), 60))}.`,
              `Math: ${dxC(dx)} = ${dxC(dxShort(dxFmt(nv2), 60))}. So ${dxC(tgtSrc)} now equals ${dxC(dxShort(dxFmt(nv2), 60))}.`) });
            if (root) effects[root] = T(`Línea ${no}: ${dxC(s.op)} — antes valía ${dxC(dxShort(dxFmt(old.v), 30))}, ${verbEs} ${dxC(dxShort(dxFmt(rhs.v), 30))} → {v}.`,
              `Line ${no}: ${dxC(s.op)} — it was ${dxC(dxShort(dxFmt(old.v), 30))}, ${verbEn} ${dxC(dxShort(dxFmt(rhs.v), 30))} → {v}.`);
          }
        }
        if (root && !effects[root]) effects[root] = T(`Línea ${no}: ${dxC(dxShort(s.op, 4))} cambió su valor, ahora es {v}.`, `Line ${no}: ${dxC(dxShort(s.op, 4))} changed its value, now it is {v}.`);
      }
      break;
    }
    case 'print': {
      const parts = s.args.map(a => dxEval(a, ctx));
      if (s.args.length && parts.every(p => p.ok)) {
        const text = parts.map(p => gdStr(p.v)).join('');
        if (!(s.args.length === 1 && s.args[0].type === 'lit')) {
          lines.push({ k: 'text', t: T('Calcula lo que va dentro del print:', 'Works out what goes inside the print:') });
          lines.push({ k: 'code', t: s.args.map(a => dxShort(dxSrc(a, ctx, true), 80)).join(', ') });
        }
        const notes = [];
        s.args.forEach(a => dxNotesFor(a, ctx).forEach(n => { if (!notes.includes(n)) notes.push(n); }));
        notes.forEach(n => lines.push({ k: 'note', t: n }));
        lines.push({ k: 'res', t: T(`Escribe en la salida: ${dxC(dxShort(text, 120))}`, `Writes to the output: ${dxC(dxShort(text, 120))}`) });
        if (s.args.length > 1) lines.push({ k: 'note', t: T('print junta todos los valores, uno detrás de otro, sin espacios extra.', 'print joins all the values one after another, with no extra spaces.') });
      } else {
        lines.push({ k: 'text', t: T(`Escribe en la salida el resultado de ${dxC(s.args.map(a => dxSrc(a, ctx, false)).join(', '))}.`, `Writes the result of ${dxC(s.args.map(a => dxSrc(a, ctx, false)).join(', '))} to the output.`) });
      }
      break;
    }
    case 'if': {
      let taken = false;
      for (let i = 0; i < s.branches.length && !taken; i++) {
        const b = s.branches[i];
        const label = i === 0 ? 'if' : 'elif';
        const res = dxCondition(label, b.cond, ctx, lines);
        if (!res.ok) { taken = true; break; }
        if (res.truth) {
          taken = true;
          const first = b.body[0] && b.body[0].lineNo;
          lines.push({ k: 'res', t: first ? T(`Como se cumple, entra a ese bloque (empieza en la línea ${first}) y se salta el resto del if.`, `Since it holds, it enters that block (starting at line ${first}) and skips the rest of the if.`)
            : T('Como se cumple, entra a ese bloque.', 'Since it holds, it enters that block.') });
        } else if (i < s.branches.length - 1 || (s.elseBody && s.elseBody.length)) {
          lines.push({ k: 'text', t: T('No se cumple, así que pasa a la siguiente opción.', 'It doesn\'t hold, so it moves on to the next option.') });
        }
      }
      if (!taken) {
        if (s.elseBody && s.elseBody.length) {
          const first = s.elseBody[0].lineNo;
          lines.push({ k: 'res', t: T(`Ninguna condición se cumplió, así que entra al ${dxC('else')}${first ? ' (línea ' + first + ')' : ''}.`, `No condition held, so it enters the ${dxC('else')}${first ? ' (line ' + first + ')' : ''}.`) });
        } else {
          lines.push({ k: 'res', t: T('Ninguna condición se cumplió y no hay else: se salta todo el if.', 'No condition held and there is no else: the whole if is skipped.') });
        }
      }
      break;
    }
    case 'for': {
      const iterNode = s.iterExpr.type === 'range' ? null : s.iterExpr.expr;
      const iterSrc = s.iterExpr.type === 'range'
        ? 'range(' + s.iterExpr.args.map(a => dxSrc(a, ctx, false)).join(', ') + ')'
        : dxSrc(iterNode, ctx, false);
      const pure = s.iterExpr.type === 'range' ? s.iterExpr.args.every(a => dxPure(a, ctx)) : dxPure(iterNode, ctx);
      let values = null;
      if (pure) {
        const it = ctx.interp, op = it.onPrint, os = it.onStep, st = it.steps;
        it.onPrint = () => {}; it.onStep = null;
        try { values = it.resolveIter(s.iterExpr, scope); } catch (e) { values = null; }
        finally { it.onPrint = op; it.onStep = os; it.steps = st; }
      }
      lines.push({ k: 'text', t: T(`Repite el bloque de abajo recorriendo ${dxC(iterSrc)}. En cada vuelta, ${dxC(s.varName)} toma un valor distinto.`, `Repeats the block below going through ${dxC(iterSrc)}. In each round, ${dxC(s.varName)} takes a different value.`) });
      let what = (k) => T(`elemento nº ${k}`, `element no. ${k}`);
      if (values) {
        const shown = values.slice(0, 8).map(v => dxShort(dxFmt(v), 24)).join(', ') + (values.length > 8 ? ', …' : '');
        if (s.iterExpr.type === 'range') {
          lines.push({ k: 'note', t: T(`${dxC('range(…)')} genera una lista de números; el último que se indica NO se incluye.`, `${dxC('range(…)')} generates a list of numbers; the last one given is NOT included.`) });
          what = (k) => T(`número nº ${k}`, `number no. ${k}`);
        } else {
          const ov = dxEval(iterNode, ctx);
          if (ov.ok && typeof ov.v === 'string') what = (k) => T(`carácter nº ${k}`, `character no. ${k}`);
          else if (ov.ok && Array.isArray(ov.v)) what = (k) => T(`elemento nº ${k}`, `element no. ${k}`);
        }
        if (values.length === 0) {
          lines.push({ k: 'res', t: T('No hay nada que recorrer, así que el bloque no se ejecuta ninguna vez.', 'There is nothing to go through, so the block never runs.') });
        } else {
          lines.push({ k: 'res', t: T(`Valores que va a tomar ${dxC(s.varName)}: ${dxC(shown)} (${values.length} vuelta${values.length === 1 ? '' : 's'}).`, `Values ${dxC(s.varName)} will take: ${dxC(shown)} (${values.length} round${values.length === 1 ? '' : 's'}).`) });
        }
      }
      if (s.body && s.body[0]) {
        ctx.loops.set(s.body[0], { kind: 'for', count: 0, values, varName: s.varName, forLine: no, iterSrc, what });
      }
      break;
    }
    case 'while': {
      const sub = [];
      dxCondition('while', s.cond, ctx, sub).ok;
      sub.forEach(l => lines.push(l));
      lines.push({ k: 'text', t: T('Mientras la condición sea verdadera, repite el bloque de abajo; antes de cada vuelta la vuelve a revisar.', 'While the condition is true it repeats the block below; it re-checks before every round.') });
      if (s.body && s.body[0]) ctx.loops.set(s.body[0], { kind: 'while', count: 0, cond: s.cond, whileLine: no });
      break;
    }
    case 'match': {
      const v = dxEval(s.expr, ctx);
      lines.push({ k: 'text', t: T(`Mira el valor de ${dxC(dxSrc(s.expr, ctx, false))}${v.ok ? ' (' + dxC(dxShort(dxFmt(v.v), 40)) + ')' : ''} y lo compara con cada caso, de arriba hacia abajo.`,
        `Looks at the value of ${dxC(dxSrc(s.expr, ctx, false))}${v.ok ? ' (' + dxC(dxShort(dxFmt(v.v), 40)) + ')' : ''} and compares it with each case, top to bottom.`) });
      if (v.ok) {
        let hit = null;
        for (const c of s.cases) {
          if (c.patterns === null) { hit = c; break; }
          if (c.patterns.some(p => { const pv = dxEval(p, ctx); return pv.ok && gdEq(pv.v, v.v); })) { hit = c; break; }
        }
        if (hit) {
          const first = hit.body[0] && hit.body[0].lineNo;
          lines.push({ k: 'res', t: T(`Entra al caso que coincide${first ? ' (línea ' + first + ')' : ''}.`, `Enters the matching case${first ? ' (line ' + first + ')' : ''}.`) });
        } else lines.push({ k: 'res', t: T('Ningún caso coincide: no entra a ninguno.', 'No case matches: it enters none.') });
      }
      break;
    }
    case 'return': {
      if (s.expr) {
        const d = dxDescribe(s.expr, ctx, lines);
        lines.push({ k: 'res', t: d.ok ? T(`Termina la función y devuelve ${dxC(dxShort(dxFmt(d.v), 80))} a quien la llamó.`, `Ends the function and gives ${dxC(dxShort(dxFmt(d.v), 80))} back to the caller.`)
          : T('Termina la función y devuelve ese resultado a quien la llamó.', 'Ends the function and gives that result back to the caller.') });
      } else lines.push({ k: 'text', t: T('Termina la función sin devolver nada.', 'Ends the function, returning nothing.') });
      break;
    }
    case 'break': lines.push({ k: 'text', t: T(`${dxC('break')}: sale del bucle ahora mismo, sin hacer las vueltas que faltaban.`, `${dxC('break')}: leaves the loop right now, skipping the remaining rounds.`) }); break;
    case 'continue': lines.push({ k: 'text', t: T(`${dxC('continue')}: se salta lo que queda de esta vuelta y pasa a la siguiente.`, `${dxC('continue')}: skips the rest of this round and moves on to the next.`) }); break;
    case 'pass': lines.push({ k: 'text', t: T(`${dxC('pass')} no hace nada; sirve para dejar un bloque "vacío".`, `${dxC('pass')} does nothing; it is used to leave a block "empty".`) }); break;
    case 'exprstmt': {
      const e = s.expr;
      if (e.type === 'method' && DX_MUT[e.name] && dxRoot(e)) {
        const root = dxRoot(e);
        const args = e.args.map(a => dxEval(a, ctx));
        const fill = (txt) => txt.replace(/\{(\d)\}/g, (m, i) => (args[i] && args[i].ok ? dxC(dxShort(dxFmt(args[i].v), 40)) : dxC(e.args[i] ? dxSrc(e.args[i], ctx, false) : '?')));
        const d = DX_MUT[e.name];
        lines.push({ k: 'code', t: dxSrc(e, ctx, false) });
        lines.push({ k: 'res', t: T(`${dxC('.' + e.name + '(…)')} ${fill(d[0])}.`, `${dxC('.' + e.name + '(…)')} ${fill(d[1])}.`) });
        if (args.some(a => a.ok) && e.args.some(a => a.type === 'var')) lines.push({ k: 'note', t: T(`Con los valores actuales: ${dxC(dxShort(dxSrc(e, ctx, true), 80))}`, `With the current values: ${dxC(dxShort(dxSrc(e, ctx, true), 80))}`) });
        effects[root] = T(`Línea ${no}: ${dxC(dxShort(dxSrc(e, ctx, false), 40))} ${fill(d[0])}; quedó {v}.`, `Line ${no}: ${dxC(dxShort(dxSrc(e, ctx, false), 40))} ${fill(d[1])}; it became {v}.`);
      } else if (e.type === 'call' && e.callee.type === 'var' && ctx.interp.functions[e.callee.name]) {
        const args = e.args.map(a => dxEval(a, ctx));
        lines.push({ k: 'text', t: T(`Llama a tu función ${dxC(e.callee.name)}${e.args.length ? ' con ' + args.map((a, i) => dxC(a.ok ? dxShort(dxFmt(a.v), 30) : dxSrc(e.args[i], ctx, false))).join(', ') : ''}.`,
          `Calls your function ${dxC(e.callee.name)}${e.args.length ? ' with ' + args.map((a, i) => dxC(a.ok ? dxShort(dxFmt(a.v), 30) : dxSrc(e.args[i], ctx, false))).join(', ') : ''}.`) });
        lines.push({ k: 'note', t: T('El programa salta a la definición de la función, ejecuta su bloque y, al terminar, vuelve a esta línea.', 'The program jumps to the function definition, runs its block and then comes back to this line.') });
      } else {
        lines.push({ k: 'text', t: T(`Ejecuta ${dxC(dxSrc(e, ctx, false))}.`, `Runs ${dxC(dxSrc(e, ctx, false))}.`) });
      }
      break;
    }
    default: lines.push({ k: 'text', t: T('Ejecuta esta línea.', 'Runs this line.') });
  }

  const src = no && ctx.srcLines[no - 1] !== undefined ? ctx.srcLines[no - 1].trim() : '';
  return { lineNo: no, src, lines, effects, loopReasons, local: scope !== ctx.interp.globals };
}

// ---------- paso final (fin del programa o error) ----------
function dxExplainEnd(error, finalVars) {
  const names = Object.keys(finalVars);
  const lines = [];
  if (error) {
    lines.push({ k: 'no', t: DXT('El programa se detuvo por un error:', 'The program stopped because of an error:') });
    lines.push({ k: 'code', t: error });
    lines.push({ k: 'note', t: DXT('Las variables de abajo son las que existían justo antes de fallar.', 'The variables below are the ones that existed right before it failed.') });
  } else {
    lines.push({ k: 'ok', t: DXT('✅ El programa terminó: ya no quedan más líneas por ejecutar.', '✅ The program finished: there are no more lines to run.') });
    lines.push({ k: 'text', t: names.length
      ? DXT('Abajo ves con qué valor quedó cada variable al final.', 'Below you can see the final value of each variable.')
      : DXT('No quedó ninguna variable.', 'No variables were left.') });
  }
  return { lineNo: null, src: '', lines, effects: {}, loopReasons: {}, local: false, end: true };
}
