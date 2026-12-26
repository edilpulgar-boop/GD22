// 📑 Scripts extra (pestañas): crea archivos como enemigo.gd y conéctalos con el script principal.
// Cada archivo se convierte en una clase global (class_name o el nombre del archivo), así puedes usar Enemigo.new() o preload("res://enemigo.gd").
(function () {
  'use strict';
  const LS = 'gdconsola_scripts_v1', MAX = 6;
  const $ = (id) => document.getElementById(id);
  const tabsEl = $('fileTabs'), extra = $('extraCode'), mainEl = $('code');
  const wrap = document.querySelector('.pane-editor .editor-wrap');
  if (!tabsEl || !extra || !wrap || !mainEl) return;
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
  const files = () => store[ctx] || (store[ctx] = {});
  const pascal = (n) => n.split('_').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  const className = (n, code) => { const m = /^\s*class_name\s+([A-Za-z_]\w*)/m.exec(code); return m ? m[1] : pascal(n); };

  // ---- convertir los scripts extra en clases antes del programa principal ----
  function build(main) {
    const f = files(), names = Object.keys(f);
    if (!names.length) return { code: main, ranges: [], offset: 0 };
    const map = {}; names.forEach(n => { map[n] = className(n, f[n]); });
    const sub = (t) => t.replace(/\b(?:preload|load)\(\s*["'](?:res:\/\/)?(?:[\w\/]*\/)?(\w+)\.gd["']\s*\)/g, (m, b) => map[b] || m);
    const out = [], ranges = []; let line = 0;
    names.forEach(n => {
      const known = new Set(Object.values(map));   // extends solo se conserva si apunta a otro script tuyo; Node, Node2D... no existen en el simulador
      const body = sub(f[n]).split('\n').map(l => {
        if (/^\s*class_name\b/.test(l)) return '';
        const ex = /^\s*extends\s+([A-Za-z_]\w*)/.exec(l);
        return ex && !known.has(ex[1]) ? '' : l;
      });
      const real = body.some(l => l.trim() && !l.trim().startsWith('#'));
      const lines = ['class ' + map[n] + ':', ...body.map(l => l.trim() ? '    ' + l : ''), ...(real ? [] : ['    pass']), ''];
      ranges.push({ name: n + '.gd', start: line + 1, end: line + lines.length });
      line += lines.length; out.push(...lines);
    });
    return { code: out.join('\n') + '\n' + sub(main), ranges, offset: line };
  }
  window.gdBuildProgram = build;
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
    active = name;
    wrap.style.display = name ? 'none' : '';
    extra.style.display = name ? 'block' : 'none';
    if (name) { extra.value = files()[name] || ''; extra.focus(); }
    render();
  }
  function create() {
    const f = files();
    if (Object.keys(f).length >= MAX) { alert(L(`Máximo ${MAX} scripts extra.`, `Max ${MAX} extra scripts.`)); return; }
    const raw = prompt(L('Nombre del script (ej: enemigo):', 'Script name (e.g. enemy):'), 'enemigo');
    const n = (raw || '').trim().toLowerCase().replace(/\.gd$/, '').replace(/[^a-z0-9_]/g, '_');
    if (!n || /^\d/.test(n)) return;
    if (n === 'script' || f[n]) { alert(L('Ya existe un script con ese nombre.', 'A script with that name already exists.')); return; }
    const C = pascal(n);
    f[n] = `class_name ${C}\n# Este script es una clase. En script.gd úsala así:\n#   var e = ${C}.new()\n#   o: var e = preload("res://${n}.gd").new()\nvar vida = 10\n\nfunc recibir_dano(cantidad):\n    vida -= cantidad\n`;
    save(); select(n);
  }
  extra.addEventListener('input', () => { if (active) { files()[active] = extra.value; save(); } });
  extra.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') { e.preventDefault(); document.execCommand('insertText', false, '    '); }
    else if (e.key === 'Enter') {   // mantiene la sangría de la línea anterior (y la aumenta tras ':')
      const v = extra.value, s = extra.selectionStart, ls = v.lastIndexOf('\n', s - 1) + 1, cur = v.slice(ls, s);
      e.preventDefault(); document.execCommand('insertText', false, '\n' + (cur.match(/^ */)[0]) + (cur.trimEnd().endsWith(':') ? '    ' : ''));
    }
  });
  setInterval(() => { const k = ctxKey(); if (k !== ctx) { ctx = k; select(null); } }, 500);   // cambió el ejercicio
  render();
})();
