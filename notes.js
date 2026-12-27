// ---- bloc de notas (📖) ----
// Un botón junto al lápiz abre una ventanita de notas flotante. Se mueve arrastrando su
// barra de título (la posición se recuerda para toda la app) y se agranda arrastrando su
// borde izquierdo, su borde de abajo o la esquina.
// Cada ejercicio tiene SU nota (se guarda en localStorage y no se borra al cambiar
// de ejercicio ni al cerrar la página). Sin ejercicio abierto hay una nota "libre".
(function () {
  const LS_NOTES = 'gdconsola_notes_v1';
  const LS_NOTES_UI = 'gdconsola_notes_ui_v1';
  const wrap = document.querySelector('.editor-wrap');
  const drawTools = document.getElementById('drawTools');
  const drawBtn = document.getElementById('drawBtn');
  if (!wrap || !drawTools || !drawBtn) return;

  let notes = {};
  try { notes = JSON.parse(localStorage.getItem(LS_NOTES) || '{}') || {}; } catch (e) { notes = {}; }
  let ui = { open: false, w: 260, h: 290 };
  try { ui = Object.assign(ui, JSON.parse(localStorage.getItem(LS_NOTES_UI) || '{}')); } catch (e) { /* valores por defecto */ }

  // ---- botón 📖 (junto al lápiz) ----
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'notesBtn';
  btn.className = 'pane-draw-btn notes-btn';
  btn.textContent = '📖';
  btn.setAttribute('aria-pressed', 'false');
  btn.title = L('Bloc de notas de este ejercicio', 'Notepad for this exercise');
  btn.setAttribute('aria-label', btn.title);
  drawTools.insertBefore(btn, drawBtn);

  // ---- ventanita ----
  const panel = document.createElement('div');
  panel.className = 'notes-panel';
  panel.id = 'notesPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', L('Bloc de notas', 'Notepad'));
  panel.innerHTML =
    '<div class="notes-head">' +
      '<span class="notes-title">📖 <span class="notes-title-txt"></span></span>' +
      '<span class="notes-saved"></span>' +
      '<button type="button" class="notes-close" aria-label="Cerrar">✕</button>' +
    '</div>' +
    '<div class="notes-ex"></div>' +
    '<textarea class="notes-text" spellcheck="false"></textarea>' +
    '<div class="notes-h notes-h-left" title=""></div>' +
    '<div class="notes-h notes-h-bottom"></div>' +
    '<div class="notes-h notes-h-corner"></div>';
  document.body.appendChild(panel);   // flotante: vive sobre toda la app, no solo sobre el editor

  const area = panel.querySelector('.notes-text');
  const exLabel = panel.querySelector('.notes-ex');
  const savedEl = panel.querySelector('.notes-saved');
  panel.querySelector('.notes-title-txt').textContent = L('Notas', 'Notes');
  panel.querySelector('.notes-close').title = L('Cerrar (la nota se queda guardada)', 'Close (the note stays saved)');
  area.placeholder = L('Escribe aquí tus apuntes de este ejercicio…', 'Write your notes for this exercise here…');
  panel.querySelector('.notes-h-left').title = L('Arrastra para cambiar el ancho', 'Drag to change the width');
  panel.querySelector('.notes-h-bottom').title = L('Arrastra para cambiar el alto', 'Drag to change the height');
  panel.querySelector('.notes-h-corner').title = L('Arrastra para cambiar el tamaño', 'Drag to resize');

  // ---- a qué ejercicio pertenece la nota ----
  let curKey = null;
  function keyNow() {
    try {
      if (typeof currentExercise !== 'undefined' && currentExercise &&
          typeof exercisePanelEl !== 'undefined' && exercisePanelEl.classList.contains('visible')) {
        return 'ex:' + currentExercise.id;
      }
    } catch (e) { /* sin ejercicio */ }
    return 'free';
  }
  function labelNow() {
    try {
      if (curKey !== 'free' && typeof currentExercise !== 'undefined' && currentExercise) return currentExercise.title;
    } catch (e) { /* nada */ }
    return L('Código libre (sin ejercicio)', 'Free code (no exercise)');
  }
  function updateDot() { btn.classList.toggle('has-note', !!(notes[curKey] && notes[curKey].trim())); }

  function syncKey() {
    const k = keyNow();
    if (k === curKey) return;
    curKey = k;
    area.value = notes[k] || '';
    exLabel.textContent = labelNow();
    savedEl.textContent = '';
    updateDot();
  }

  // ---- guardado automático ----
  let timer = null;
  function persist() {
    timer = null;
    try { localStorage.setItem(LS_NOTES, JSON.stringify(notes)); savedEl.textContent = L('✓ guardado', '✓ saved'); }
    catch (e) { savedEl.textContent = L('no se pudo guardar', 'could not save'); }
  }
  area.addEventListener('input', () => {
    syncKey();
    if (area.value.trim()) notes[curKey] = area.value; else delete notes[curKey];
    updateDot();
    savedEl.textContent = '…';
    clearTimeout(timer);
    timer = setTimeout(persist, 300);
  });
  window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); persist(); } });
  area.addEventListener('blur', () => { if (timer) { clearTimeout(timer); persist(); } });

  // ---- abrir / cerrar ----
  function saveUi() { try { localStorage.setItem(LS_NOTES_UI, JSON.stringify(ui)); } catch (e) { /* no pasa nada */ } }
  const pos = { x: 0, y: 0 };   // posición real en pantalla (ui.x / ui.y solo existen si la moviste tú)
  function applyGeometry() {
    const vw = window.innerWidth, vh = window.innerHeight;
    ui.w = Math.min(Math.max(ui.w, 160), Math.max(160, vw - 8));
    ui.h = Math.min(Math.max(ui.h, 110), Math.max(110, vh - 8));
    if (typeof ui.x === 'number' && typeof ui.y === 'number') { pos.x = ui.x; pos.y = ui.y; }
    else { const r = wrap.getBoundingClientRect(); pos.x = r.right - ui.w - 8; pos.y = r.top + 8; }   // sin mover: arriba a la derecha del editor
    pos.x = Math.min(Math.max(pos.x, 0), Math.max(0, vw - ui.w));
    pos.y = Math.min(Math.max(pos.y, 0), Math.max(0, vh - ui.h));
    panel.style.width = ui.w + 'px'; panel.style.height = ui.h + 'px';
    panel.style.left = pos.x + 'px'; panel.style.top = pos.y + 'px';
  }
  function setOpen(open) {
    ui.open = open;
    panel.classList.toggle('open', open);
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-pressed', String(open));
    if (open) { syncKey(); applyGeometry(); }
    saveUi();
  }
  btn.addEventListener('click', () => setOpen(!ui.open));
  panel.querySelector('.notes-close').addEventListener('click', () => setOpen(false));

  // ---- mover la ventanita arrastrando su barra de título ----
  const head = panel.querySelector('.notes-head');
  head.title = L('Arrastra para mover las notas', 'Drag to move the notes');
  head.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.notes-close') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    head.setPointerCapture(e.pointerId);
    const sx = e.clientX, sy = e.clientY, ox = pos.x, oy = pos.y;
    panel.classList.add('dragging');
    const move = (ev) => { ui.x = ox + ev.clientX - sx; ui.y = oy + ev.clientY - sy; applyGeometry(); };
    const up = () => {
      head.removeEventListener('pointermove', move);
      head.removeEventListener('pointerup', up);
      head.removeEventListener('pointercancel', up);
      panel.classList.remove('dragging');
      ui.x = pos.x; ui.y = pos.y;   // se guarda ya recortada a la pantalla: queda ahí para todos los ejercicios
      saveUi();
    };
    head.addEventListener('pointermove', move);
    head.addEventListener('pointerup', up);
    head.addEventListener('pointercancel', up);
  });

  // ---- cambiar de tamaño arrastrando los bordes ----
  function startResize(e, dirX, dirY) {
    e.preventDefault();
    const h = e.currentTarget;
    h.setPointerCapture(e.pointerId);
    const sx = e.clientX, sy = e.clientY, sw = ui.w, sh = ui.h, right = pos.x + ui.w;
    ui.x = pos.x; ui.y = pos.y;
    panel.classList.add('resizing');
    const move = (ev) => {
      if (dirX) { ui.w = Math.min(Math.max(160, sw + (sx - ev.clientX)), right); ui.x = right - ui.w; }   // el borde derecho se queda quieto
      if (dirY) ui.h = sh + (ev.clientY - sy);
      applyGeometry();
    };
    const up = () => {
      h.removeEventListener('pointermove', move);
      h.removeEventListener('pointerup', up);
      h.removeEventListener('pointercancel', up);
      panel.classList.remove('resizing');
      ui.x = pos.x; ui.y = pos.y;
      saveUi();
    };
    h.addEventListener('pointermove', move);
    h.addEventListener('pointerup', up);
    h.addEventListener('pointercancel', up);
  }
  panel.querySelector('.notes-h-left').addEventListener('pointerdown', (e) => startResize(e, true, false));
  panel.querySelector('.notes-h-bottom').addEventListener('pointerdown', (e) => startResize(e, false, true));
  panel.querySelector('.notes-h-corner').addEventListener('pointerdown', (e) => startResize(e, true, true));

  window.addEventListener('resize', () => { if (ui.open) applyGeometry(); });
  if (window.ResizeObserver) new ResizeObserver(() => { if (ui.open && !(typeof ui.x === 'number')) applyGeometry(); }).observe(wrap);   // sin mover: sigue al editor

  // ---- seguir el ejercicio actual (cambia desde muchos lugares de la app) ----
  syncKey();
  setInterval(syncKey, 250);
  setOpen(!!ui.open);
})();
