// 📑 Scripts extra (pestañas): crea archivos como enemigo.gd y conéctalos con el script principal.
// Cada archivo se convierte en una clase global (class_name o el nombre del archivo), así puedes usar Enemigo.new() o preload("res://enemigo.gd").
(function () {
  'use strict';
  const LS = 'gdconsola_scripts_v1', MAX = 6;
  const $ = (id) => document.getElementById(id);
  const tabsEl = $('fileTabs'), mainEl = $('code');   // todos los scripts se editan en el mismo editor (con colores, autocompletado, lupa y deshacer)
  if (!tabsEl || !mainEl) return;
  let store = {}; try { store = JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { store = {}; }
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(store)); } catch (e) { /* sin almacenamiento */ } };

  // los scripts extra pertenecen al ejercicio / escena abierto (así no se mezclan entre ejercicios)
  function ctxKey() {
    try {
      if (typeof sceneExerciseActive !== 'undefined' && sceneExerciseActive && typeof sceneExItem !== 'undefined' && sceneExItem) return 'scene:' + sceneExItem.id;
      if (typeof currentExercise !== 'undefined' && currentExercise) return 'ex:' + currentExercise.id;
    } catch (e) { /* aún sin inicializar */ }
    return 'free';
  }
  let ctx = ctxKey(), active = null;   // active = nombre del script extra abierto (null = script.gd principal)
  let stash = '';                      // texto de script.gd mientras miras otra pestaña
  const hist = new Map();              // deshacer/rehacer de cada pestaña
  const files = () => store[ctx] || (store[ctx] = {});
  const pascal = (n) => n.split('_').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  const className = (n, code) => { const m = /^\s*class_name\s+([A-Za-z_]\w*)/m.exec(code); return m ? m[1] : pascal(n); };

  // ---- convertir los scripts extra en clases antes del programa principal ----
  function build(main, f0) {
    const f = f0 || files(), names = Object.keys(f);
    if (!names.length) return { code: main, ranges: [], offset: 0 };
    const map = {}; names.forEach(n => { map[n] = className(n, f[n]); });
    const sub = (t) => t.replace(/\b(?:preload|load)\(\s*["'](?:res:\/\/)?(?:[\w\/]*\/)?(\w+)\.gd["']\s*\)/g, (m, b) => map[b] || m);
    const known = new Set(Object.values(map)), hoist = [], bodies = {};
    names.forEach(n => {   // el simulador no ve enum/const dentro de una clase: los de la primera columna pasan al nivel global
      bodies[n] = sub(f[n]).split('\n').map(l => {
        if (/^\s*class_name\b/.test(l)) return '';
        if (/^(enum|const)\b/.test(l)) { hoist.push(l); return ''; }
        const ex = /^\s*extends\s+([A-Za-z_]\w*)/.exec(l);   // extends solo se conserva si apunta a otro script tuyo; Node, Node2D... no existen en el simulador
        return ex && !known.has(ex[1]) ? '' : l;
      });
    });
    const out = [...hoist], ranges = []; let line = hoist.length;
    names.forEach(n => {
      const body = bodies[n], real = body.some(l => l.trim() && !l.trim().startsWith('#'));
      const lines = ['class ' + map[n] + ':', ...body.map(l => l.trim() ? '    ' + l : ''), ...(real ? [] : ['    pass']), ''];
      ranges.push({ name: n + '.gd', start: line + 1, end: line + lines.length });
      line += lines.length; out.push(...lines);
    });
    return { code: out.join('\n') + '\n' + sub(main), ranges, offset: line };
  }
  window.gdBuildProgram = build;
  window.gdBuildWith = (files, main) => build(main, files);   // programa = scripts dados + principal (para verificar ejercicios)
  window.gdScriptFiles = () => ({ ...files() });
  window.gdActiveScript = () => active;   // nombre del script extra abierto (null = script.gd)
  window.gdEnsureScripts = (key, f) => {   // ejercicios con scripts de partida: se crean una sola vez
    if (store[key] === undefined) { store[key] = { ...f }; save(); render(); }
  };
  window.gdRemap = (msg, b) => remap(msg, b);
  function remap(msg, b) {   // los números de línea del error vuelven a ser los del script que los causó
    return msg.replace(/(Línea|Line) (\d+)/g, (m, w, n) => {
      n = +n;
      if (n > b.offset) return w + ' ' + (n - b.offset);
      const r = b.ranges.find(x => n >= x.start && n <= x.end);
      return r ? `${r.name} (${L('renglón', 'row')} ${Math.max(1, n - r.start)})` : m;
    });
  }
  const origRun = Interpreter.prototype.run;
  Interpreter.prototype.run = function (code) {
    if (code !== mainEl.value) return origRun.call(this, code);   // solo el programa del editor lleva los scripts extra
    const b = build(code);
    if (!b.offset) return origRun.call(this, code);
    try { return origRun.call(this, b.code); } catch (e) { e.message = remap(e.message, b); throw e; }
  };

  // ---- pestañas ----
  function mk(tag, cls, text) { const el = document.createElement(tag); el.className = cls; if (text !== undefined) el.textContent = text; return el; }
  function render() {
    tabsEl.innerHTML = '';
    const main = mk('button', 'file-tab main' + (active === null ? ' on' : ''), 'script.gd');
    main.type = 'button'; main.title = L('Script principal', 'Main script'); main.onclick = () => select(null);
    tabsEl.appendChild(main);
    Object.keys(files()).forEach(n => {
      const t = mk('span', 'file-tab-wrap' + (active === n ? ' on' : ''));
      const b = mk('button', 'file-tab', n + '.gd'); b.type = 'button'; b.onclick = () => select(n);
      const x = mk('button', 'file-tab-x', '✕'); x.type = 'button'; x.title = L('Borrar este script', 'Delete this script');
      x.onclick = () => { if (confirm(L(`¿Borrar ${n}.gd?`, `Delete ${n}.gd?`))) { delete files()[n]; save(); select(null); } };
      t.append(b, x); tabsEl.appendChild(t);
    });
    const add = mk('button', 'file-tab-add', '+'); add.type = 'button';
    add.title = L('Nuevo script (por ejemplo enemigo)', 'New script (e.g. enemy)'); add.onclick = create;
    tabsEl.appendChild(add);
  }
  function select(name) {
    if (name === active) return;
    if (active === null) stash = mainEl.value; else { files()[active] = mainEl.value; save(); }
    hist.set(active === null ? '' : active, { h: editHistory, i: historyIndex });
    active = name;
    const text = name === null ? stash : (files()[name] || ''), h = hist.get(name === null ? '' : name);
    mainEl.value = text; mainEl.scrollTop = 0; mainEl.selectionStart = mainEl.selectionEnd = 0;
    editHistory = h ? h.h : [text]; historyIndex = h ? h.i : 0;
    clearEditorError(); afterProgrammaticEdit(); render();
  }
  // cambió el ejercicio o la escena: el editor ya trae el script.gd nuevo, así que se vuelve a la pestaña principal
  function checkContext() {
    const k = ctxKey();
    if (k === ctx) return;
    ctx = k; active = null; hist.clear(); stash = '';
    editHistory = [mainEl.value]; historyIndex = 0; render();
  }
  window.__gdMain = () => { checkContext(); return active === null ? mainEl.value : stash; };
  function create() {
    const f = files();
    if (Object.keys(f).length >= MAX) { (window.gdToast || alert)(L(`Máximo ${MAX} scripts extra.`, `Max ${MAX} extra scripts.`)); return; }
    const raw = prompt(L('Nombre del script (ej: enemigo):', 'Script name (e.g. enemy):'), 'enemigo');
    const n = (raw || '').trim().toLowerCase().replace(/\.gd$/, '').replace(/[^a-z0-9_]/g, '_');
    if (!n || /^\d/.test(n)) return;
    if (n === 'script' || f[n]) { (window.gdToast || alert)(L('Ya existe un script con ese nombre.', 'A script with that name already exists.')); return; }
    const C = pascal(n);
    f[n] = `class_name ${C}\n# Este script es una clase. En script.gd úsala así:\n#   var e = ${C}.new()\n#   o: var e = preload("res://${n}.gd").new()\nvar vida = 10\n\nfunc recibir_dano(cantidad):\n    vida -= cantidad\n`;
    save(); select(n);
  }
  // los cambios del script abierto se guardan solos (también los de autocompletado, snippets y deshacer)
  setInterval(() => {
    checkContext();
    if (active !== null && files()[active] !== mainEl.value) { files()[active] = mainEl.value; save(); }
  }, 150);
  // al ejecutar, verificar, depurar o jugar siempre se usa script.gd: se vuelve a esa pestaña
  ['runBtn', 'verifyBtn', 'debugBtn', 'sceneBtn', 'scenePlayBtn'].forEach((id) => { const b = $(id); if (b) b.addEventListener('click', () => select(null), true); });
  const origExec = executeCode;
  executeCode = function () { select(null); return origExec.apply(this, arguments); };
  // el autocompletado y la lupa conocen también los otros scripts (clases, variables y funciones)
  const origIds = extractUserIdentifiers;
  extractUserIdentifiers = function (code) {
    const f = files(), others = Object.keys(f).filter(n => n !== active).map(n => `class ${className(n, f[n])}:\n` + f[n]);
    if (active !== null) others.push(stash);
    return origIds(code + '\n' + others.join('\n'));
  };
  render();
})();
