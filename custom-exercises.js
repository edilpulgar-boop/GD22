// ---- ejercicios propios: agregar / eliminar y guardarlos en el repositorio ----
(function () {
  const REPO = 'edilpulgar-boop/GD22', FILE = 'custom-exercises.json';
  const API = `https://api.github.com/repos/${REPO}/contents/${FILE}`;
  const LS_TOKEN = 'gdconsola_gh_token_v1', LS_DATA = 'gdconsola_custom_v1';
  const BASE = {};   // ejercicios originales de cada tema
  for (const k of Object.keys(EXERCISES)) BASE[k] = EXERCISES[k].generators.slice();

  const empty = () => ({ updated: 0, added: [], removed: [] });
  const clean = d => (d && Array.isArray(d.added) && Array.isArray(d.removed)) ? d : empty();
  const lsGet = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const toHtml = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');

  let data = empty();
  function apply(next) {
    data = clean(next);
    for (const k of Object.keys(BASE)) {
      const mine = data.added.filter(x => x.topic === k).map(x => ({
        id: x.id, difficulty: x.difficulty, title: x.title,
        build: () => ({ prompt: toHtml(x.prompt), code: x.code }),
      }));
      const edited = new Set(data.added.map(x => x.id));
      EXERCISES[k].generators = BASE[k].filter(g => !data.removed.includes(g.id) && !edited.has(g.id)).concat(mine);
    }
    refreshStats();
  }
  // se queda con la versión más nueva (GitHub Pages tarda un par de minutos en actualizarse)
  function adopt(next) {
    if (clean(next).updated >= data.updated) { apply(next); lsSet(LS_DATA, JSON.stringify(data)); }
  }
  try { apply(JSON.parse(lsGet(LS_DATA))); } catch (e) { /* aún no hay copia local */ }
  fetch(FILE, { cache: 'no-store' }).then(r => r.ok ? r.json() : null)
    .then(d => { if (d) adopt(d); }).catch(() => { /* sin conexión */ });

  // ---- escritura en GitHub ----
  async function commit(token, message, change) {
    const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
    const res = await fetch(API, { headers, cache: 'no-store' });
    let next = empty(), sha;
    if (res.ok) {
      const file = await res.json();
      sha = file.sha;
      const bytes = Uint8Array.from(atob(file.content.replace(/\s/g, '')), c => c.charCodeAt(0));
      next = clean(JSON.parse(new TextDecoder().decode(bytes)));   // si está dañado, se detiene sin sobrescribir
    } else if (res.status !== 404) throw new Error(explain(res.status));
    change(next);
    next.updated = Date.now();
    let bin = '';
    new TextEncoder().encode(JSON.stringify(next, null, 2)).forEach(b => { bin += String.fromCharCode(b); });
    const put = await fetch(API, { method: 'PUT', headers, body: JSON.stringify({ message, content: btoa(bin), sha }) });
    if (!put.ok) throw new Error(explain(put.status));
    adopt(next);
  }
  function explain(status) {
    if (status === 401) return L('El token no es válido o venció.', 'The token is invalid or expired.');
    if (status === 403 || status === 404) return L('El token no tiene permiso de escritura (Contents) en el repositorio.', 'The token lacks Contents write permission on the repository.');
    if (status === 409) return L('El archivo cambió mientras guardabas. Intenta otra vez.', 'The file changed while saving. Try again.');
    return 'GitHub: error ' + status;
  }

  // ---- ventanas ----
  const style = document.createElement('style');
  style.textContent = `
  .cx-dlg{width:min(560px,94vw);max-height:90vh;overflow:auto;background:var(--panel);color:var(--text);border:1px solid var(--border);border-radius:12px;padding:16px;font-family:Inter,sans-serif}
  .cx-dlg::backdrop{background:rgba(0,0,0,.6)}
  .cx-dlg h3{margin:0 0 12px;font-size:17px}
  .cx-dlg label{display:block;margin-bottom:10px;font-size:13px;color:var(--text-muted)}
  .cx-dlg :is(select,input,textarea){display:block;box-sizing:border-box;width:100%;margin-top:4px;padding:9px;background:var(--panel-2);color:var(--text);border:1px solid var(--border);border-radius:8px;font:14px Inter,sans-serif}
  .cx-dlg textarea{resize:vertical;min-height:80px}
  .cx-dlg textarea.cx-code{min-height:170px;font-family:'JetBrains Mono',monospace;font-size:13px;white-space:pre;tab-size:4}
  .cx-msg{white-space:pre-wrap;color:var(--amber);font-size:13px;margin:6px 0}
  .cx-preview{font-size:13px;line-height:1.5;margin-bottom:10px}
  .cx-actions{display:flex;gap:8px;justify-content:flex-end}`;
  document.head.appendChild(style);

  const DIFFS = ['facil', 'medio', 'dificil', 'experto', 'maestro'];
  const options = list => list.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('');
  const topics = () => options(Object.keys(EXERCISES).map(k => [k, EXERCISES[k].label]));
  const diffs = () => options(DIFFS.map(d => [d, DIFFICULTY_LABEL[d]]));
  const tokenField = () => lsGet(LS_TOKEN) ? '' : `<label>${L('Token de GitHub (solo se pide una vez)', 'GitHub token (asked only once)')}<input name="token" type="password" autocomplete="off"></label>`;

  function dialog(title, body, okText) {
    const d = document.createElement('dialog');
    d.className = 'cx-dlg';
    d.innerHTML = `<h3>${title}</h3>${body}${tokenField()}<div class="cx-msg" role="status"></div>
      <div class="cx-actions"><button type="button" class="btn" data-x>${L('Cancelar', 'Cancel')}</button><button type="button" class="btn btn-run" data-ok>${okText}</button></div>`;
    document.body.appendChild(d);
    d.addEventListener('close', () => d.remove());
    d.addEventListener('click', e => e.stopPropagation());
    d.addEventListener('keydown', e => e.stopPropagation());   // que los atajos del editor no interfieran
    d.querySelector('[data-x]').onclick = () => d.close();
    d.showModal();
    return d;
  }
  async function save(d, message, change, done) {
    const q = s => d.querySelector(s);
    const token = q('[name=token]') ? q('[name=token]').value.trim() : lsGet(LS_TOKEN);
    if (!token) { q('.cx-msg').textContent = L('Falta el token de GitHub.', 'GitHub token missing.'); return; }
    q('[data-ok]').disabled = true;
    q('.cx-msg').textContent = L('Guardando en el repositorio…', 'Saving to the repository…');
    try {
      await commit(token, message, change);
      lsSet(LS_TOKEN, token);
      d.close();
      gdToast(done);
    } catch (e) {
      if (e.message === explain(401)) lsSet(LS_TOKEN, '');
      q('.cx-msg').textContent = e.message + (e.message === explain(401) ? L(' Cierra y vuelve a abrir para pegar otro.', ' Close and reopen to paste another.') : '');
      q('[data-ok]').disabled = false;
    }
  }

  // HTML del enunciado -> texto editable (las etiquetas <code> pasan a `comillas invertidas`)
  function toText(html) {
    const el = document.createElement('textarea');
    el.innerHTML = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/?code>/gi, '`').replace(/<[^>]+>/g, '');
    return el.value;
  }

  // sin "old" agrega uno nuevo; con "old" edita ese ejercicio
  function openForm(old) {
    const d = dialog(old ? L('Editar ejercicio', 'Edit exercise') : L('Agregar ejercicio', 'Add exercise'), `
      <label>${L('Tema', 'Topic')}<select name="topic">${topics()}</select></label>
      <label>${L('Dificultad', 'Difficulty')}<select name="difficulty">${diffs()}</select></label>
      <label>${L('Título (opcional)', 'Title (optional)')}<input name="title" maxlength="60"></label>
      <label>${L('Enunciado', 'Prompt')}<textarea name="prompt"></textarea></label>
      <label>${L('Código (la solución)', 'Code (the solution)')}<textarea name="code" class="cx-code" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></label>`,
      L('Guardar', 'Save'));
    const f = n => d.querySelector(`[name=${n}]`);
    if (old) for (const n of ['topic', 'difficulty', 'title', 'prompt', 'code']) f(n).value = old[n];
    else if (EXERCISES[exerciseTopicEl.value]) f('topic').value = exerciseTopicEl.value;
    f('code').addEventListener('keydown', e => {   // Tab escribe sangría
      if (e.key !== 'Tab' || e.shiftKey) return;
      e.preventDefault();
      e.target.setRangeText('    ', e.target.selectionStart, e.target.selectionEnd, 'end');
    });
    d.querySelector('[data-ok]').onclick = () => {
      const prompt = f('prompt').value.trim(), code = f('code').value.replace(/\t/g, '    ').trimEnd();
      const msg = d.querySelector('.cx-msg');
      if (!prompt || !code) { msg.textContent = L('Escribe el enunciado y el código.', 'Write the prompt and the code.'); return; }
      // el código debe correr e imprimir algo: con esa salida "Verificar" compara la respuesta
      const out = [], errors = [];
      try { new Interpreter((m, isErr) => (isErr ? errors : out).push(m)).run(code); } catch (e) { errors.push(e.message); }
      if (errors.length || !out.join('').trim()) {
        msg.textContent = errors.length ? L('El código tiene un error:\n', 'The code has an error:\n') + errors.join('\n')
          : L('El código debe mostrar algo con print() para poder verificarlo.', 'The code must print() something so it can be checked.');
        return;
      }
      if (old && old.topic !== f('topic').value && EXERCISES[old.topic].generators.length < 2) {
        msg.textContent = L('Es el único ejercicio de su tema: no se puede mover.', 'It is the only exercise in its topic: it cannot be moved.'); return;
      }
      const item = { id: old ? old.id : 'custom-' + Date.now().toString(36), topic: f('topic').value, difficulty: f('difficulty').value,
        title: f('title').value.trim() || prompt.split('\n')[0].slice(0, 40), prompt, code };
      const isOpen = old && currentExercise && currentExercise.id === item.id && exerciseMode === 'write';
      save(d, (old ? 'Editar' : 'Agregar') + ' ejercicio: ' + item.title, n => {
        n.added = n.added.filter(x => x.id !== item.id).concat(item);
      }, L('Ejercicio guardado. En otros dispositivos aparece en un par de minutos.', 'Exercise saved. It reaches other devices in a couple of minutes.'))
        .then(() => { if (isOpen && !d.open) refreshOpen(item); });
    };
  }

  // actualiza el ejercicio abierto sin borrar lo que ya escribiste en el editor
  function refreshOpen(item) {
    currentTopicKey = item.topic;
    currentExercise = { id: item.id, difficulty: item.difficulty, title: item.title, prompt: toHtml(item.prompt), code: item.code, expected: computeExpected(item.code) };
    exerciseTopicLabelEl.textContent = EXERCISES[item.topic].label;
    exerciseDiffLabelEl.textContent = DIFFICULTY_LABEL[item.difficulty];
    exerciseDiffLabelEl.className = 'exercise-diff-pill ' + item.difficulty;
    exerciseTitleEl.textContent = item.title;
    exercisePromptEl.innerHTML = currentExercise.prompt;
    saveExerciseState();
  }

  function openManage() {
    const d = dialog(L('Editar o eliminar ejercicio', 'Edit or delete exercise'), `
      <label>${L('Tema', 'Topic')}<select name="topic">${topics()}</select></label>
      <label>${L('Dificultad', 'Difficulty')}<select name="difficulty">${diffs()}</select></label>
      <label>${L('Ejercicio', 'Exercise')}<select name="ex"></select></label>
      <div class="cx-preview"></div>`, L('Eliminar', 'Delete'));
    const f = n => d.querySelector(`[name=${n}]`);
    const ok = d.querySelector('[data-ok]'), preview = d.querySelector('.cx-preview');
    const list = () => EXERCISES[f('topic').value].generators;
    function show() {
      const g = list().find(x => x.id === f('ex').value);
      preview.innerHTML = g ? g.build().prompt : L('No hay ejercicios con ese tema y dificultad.', 'No exercises for that topic and difficulty.');
      ok.disabled = !g;
    }
    function fill() {
      f('ex').innerHTML = options(list().filter(g => g.difficulty === f('difficulty').value).map(g => [g.id, g.title]));
      show();
    }
    const open = currentExercise && exerciseMode === 'write' && EXERCISES[currentTopicKey] ? currentExercise : null;
    if (open) { f('topic').value = currentTopicKey; f('difficulty').value = open.difficulty; }
    fill();
    if (open && list().some(g => g.id === open.id)) { f('ex').value = open.id; show(); }
    f('topic').onchange = f('difficulty').onchange = fill;
    f('ex').onchange = show;
    const edit = document.createElement('button');
    edit.type = 'button'; edit.className = 'btn btn-verify'; edit.textContent = L('Editar', 'Edit');
    ok.before(edit);
    edit.onclick = () => {
      const g = list().find(x => x.id === f('ex').value);
      if (!g) return;
      const topic = f('topic').value, mine = data.added.find(x => x.id === g.id);
      const built = mine || g.build();
      d.close();
      openForm({ id: g.id, topic, difficulty: g.difficulty, title: g.title, code: built.code,
        prompt: mine ? mine.prompt : toText(built.prompt) });
    };
    ok.onclick = () => {
      const id = f('ex').value, topic = f('topic').value, name = f('ex').selectedOptions[0].textContent;
      if (list().length < 2) { d.querySelector('.cx-msg').textContent = L('Es el único ejercicio del tema: agrega otro antes de eliminarlo.', 'It is the only exercise in this topic: add another first.'); return; }
      if (!confirm(L(`¿Eliminar "${name}" para todos?`, `Delete "${name}" for everyone?`))) return;
      const isOpen = currentExercise && currentExercise.id === id;
      save(d, 'Eliminar ejercicio: ' + name, n => {
        n.added = n.added.filter(x => x.id !== id);
        if (Object.values(BASE).some(l => l.some(g => g.id === id)) && !n.removed.includes(id)) n.removed.push(id);
      }, L('Ejercicio eliminado.', 'Exercise deleted.')).then(() => {
        if (isOpen && !d.open) document.getElementById('closeExerciseBtn').click();
      });
    };
  }

  [['addExerciseBtn', L('➕ Agregar ejercicio', '➕ Add exercise'), () => openForm()],
   ['deleteExerciseBtn', L('✏️ Editar / eliminar ejercicio', '✏️ Edit / delete exercise'), openManage]].forEach(([id, text, fn]) => {
    const b = document.getElementById(id);
    b.textContent = text;
    b.addEventListener('click', () => { closeAllDropdowns(); fn(); });
  });
})();
