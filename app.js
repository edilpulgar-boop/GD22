// ---- dropdown menus (Ejercicios / Más) ----
function setupDropdown(wrapId, toggleId, panelId) {
  const wrap = document.getElementById(wrapId);
  const toggle = document.getElementById(toggleId);
  const panel = document.getElementById(panelId);

  function close() { wrap.classList.remove('open'); }
  function open() {
    closeAllDropdowns();
    wrap.classList.add('open');
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (wrap.classList.contains('open')) close(); else open();
  });
  panel.addEventListener('click', (e) => e.stopPropagation());

  return close;
}

const closeExercisesDropdown = setupDropdown('exercisesMenuWrap', 'exercisesToggleBtn', 'exercisesDropdown');
const closeMoreDropdown = setupDropdown('moreMenuWrap', 'moreToggleBtn', 'moreDropdown');
const closeShortcutsDropdown = setupDropdown('shortcutsMenuWrap', 'shortcutsToggleBtn', 'shortcutsDropdown');
const closeFavoritesDropdown = setupDropdown('favoritesMenuWrap', 'favoritesToggleBtn', 'favoritesDropdown');
const closeToolsDropdown = setupDropdown('toolsMenuWrap', 'toolsToggleBtn', 'toolsDropdown');

function closeAllDropdowns() {
  closeExercisesDropdown();
  closeMoreDropdown();
  closeShortcutsDropdown();
  closeFavoritesDropdown();
  closeToolsDropdown();
}

document.addEventListener('click', closeAllDropdowns);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllDropdowns(); });

// al elegir un ejercicio nuevo o cargar un ejemplo, cerramos el menú para dejar ver el resultado
document.getElementById('exerciseBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('examplesBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('quickExerciseBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('exerciseSolutionBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('closeExerciseBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('resetProgressBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('examples').addEventListener('change', closeAllDropdowns);
// el botón "Ejercicios" muestra el círculo de dificultad y el tema del ejercicio abierto (el desplegable funciona igual)
(function mirrorExerciseLabel() {
  const btn = document.getElementById('exercisesToggleBtn'), topic = document.getElementById('exerciseTopicLabel');
  const diff = document.getElementById('exerciseDiffLabel'), panel = document.getElementById('exercisePanel');
  if (!btn || !topic || !diff || !panel) return;
  let original = btn.innerHTML;
  const clearLevel = () => [...btn.classList].filter(c => c.startsWith('ex-level-')).forEach(c => btn.classList.remove(c));
  function sync() {
    const t = topic.textContent.trim(), d = diff.textContent.trim();
    if (!panel.classList.contains('visible') || !t) {
      if (btn.dataset.mirrored) { btn.innerHTML = original; btn.removeAttribute('data-mirrored'); btn.removeAttribute('title'); clearLevel(); }
      return;
    }
    if (!btn.dataset.mirrored) original = btn.innerHTML;
    const level = [...diff.classList].find(c => c !== 'exercise-diff-pill') || '';   // facil, medio, dificil, experto o maestro
    clearLevel(); if (level) btn.classList.add('ex-level-' + level);   // todo el botón toma el color de la dificultad
    btn.innerHTML = '';
    const wrap = document.createElement('span'); wrap.className = 'ex-marq';   // ancho máximo ≈ 5 letras
    const track = document.createElement('span'); track.className = 'ex-track';
    const label = document.createElement('span'); label.textContent = t;
    track.append(label); wrap.append(track); btn.append(wrap);
    if (track.offsetWidth > wrap.clientWidth + 1) {   // nombre largo: el letrero se mueve de lado en bucle
      track.append(label.cloneNode(true));
      track.style.animationDuration = Math.max(4, t.length * 0.4) + 's';
      wrap.classList.add('scroll');
    }
    btn.dataset.mirrored = '1'; btn.title = t + (d ? ' · ' + d : '');
  }
  const obs = new MutationObserver(sync);
  obs.observe(topic, { childList: true, characterData: true, subtree: true });
  obs.observe(diff, { childList: true, characterData: true, subtree: true, attributes: true });
  obs.observe(panel, { attributes: true, attributeFilter: ['class'] });
  sync();
})();
// herramientas 📐: al elegir una se cierra el menú, y el 📐 se ilumina si alguna está activa
['debugBtn', 'sceneBtn', 'inspectBtn', 'hintBtn', 'reviewConfigBtn'].forEach((id) => document.getElementById(id).addEventListener('click', closeAllDropdowns));
document.getElementById('reviewBtn').addEventListener('click', closeAllDropdowns);
(function syncToolsToggle() {
  const toggle = document.getElementById('toolsToggleBtn');
  const btns = ['debugBtn', 'sceneBtn', 'inspectBtn'].map((id) => document.getElementById(id));
  const sync = () => toggle.classList.toggle('has-active', btns.some((b) => b.classList.contains('active')));
  btns.forEach((b) => new MutationObserver(sync).observe(b, { attributes: true, attributeFilter: ['class'] }));
  sync();
})();
document.getElementById('clearBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('clearCodeBtn').addEventListener('click', closeAllDropdowns);
document.getElementById('favoritesList').addEventListener('click', closeAllDropdowns);

// ---- ventana flotante de resueltos + racha: sale al tocar el título del ejercicio y se va a los 3 segundos ----
(function statsPopup() {
  const title = document.getElementById('exerciseTitle'), popup = document.getElementById('statsPopup');
  let timer;
  function show() {
    popup.classList.add('show');
    const r = title.getBoundingClientRect();
    popup.style.top = (r.bottom + 6) + 'px';
    popup.style.left = Math.max(8, Math.min(r.left, window.innerWidth - popup.offsetWidth - 8)) + 'px';
    clearTimeout(timer);
    timer = setTimeout(() => popup.classList.remove('show'), 3000);
  }
  title.addEventListener('click', show);
  title.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
})();

// ---- botón ⌨️ flotante: un toque abre los atajos; dejándolo presionado se arrastra a cualquier parte ----
(function floatingShortcuts() {
  const wrap = document.getElementById('shortcutsMenuWrap'), btn = document.getElementById('shortcutsToggleBtn');
  const panel = document.getElementById('shortcutsDropdown');
  const KEY = 'gdconsola_kbd_pos_v1', GAP = 8, HOLD_MS = 300;
  let pos = { x: 1, y: 0.6 };   // posición como fracción de la pantalla libre (sirve al girar el celular)
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && isFinite(s.x) && isFinite(s.y)) pos = s; } catch (e) { /* sin almacenamiento */ }

  // zona visible: con el teclado abierto es más baja, así el botón no queda tapado
  function view() {
    const v = window.visualViewport;
    return v ? { left: v.offsetLeft, top: v.offsetTop, w: v.width, h: v.height } : { left: 0, top: 0, w: window.innerWidth, h: window.innerHeight };
  }
  const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
  function moveTo(x, y) {
    const v = view();
    wrap.style.left = clamp(x, v.left + GAP, v.left + v.w - wrap.offsetWidth - GAP) + 'px';
    wrap.style.top = clamp(y, v.top + GAP, v.top + v.h - wrap.offsetHeight - GAP) + 'px';
  }
  function place() {
    const v = view();
    moveTo(v.left + GAP + pos.x * (v.w - wrap.offsetWidth - 2 * GAP), v.top + GAP + pos.y * (v.h - wrap.offsetHeight - 2 * GAP));
    placePanel();
  }
  // el menú se abre debajo del botón, o encima si abajo no cabe
  function placePanel() {
    if (!wrap.classList.contains('open')) return;
    const v = view(), r = wrap.getBoundingClientRect(), h = panel.offsetHeight, w = panel.offsetWidth;
    const below = r.bottom + GAP + h <= v.top + v.h;
    panel.style.top = Math.max(v.top + GAP, below ? r.bottom + GAP : r.top - GAP - h) + 'px';
    panel.style.left = clamp(r.right - w, v.left + GAP, v.left + v.w - w - GAP) + 'px';
  }

  let start = null, timer = 0, dragging = false, moved = false;
  btn.addEventListener('pointerdown', (e) => {
    const r = wrap.getBoundingClientRect();
    start = { px: e.clientX, py: e.clientY, x: r.left, y: r.top };
    dragging = false; moved = false;
    try { btn.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
    clearTimeout(timer);
    timer = setTimeout(() => {
      dragging = true; wrap.classList.add('dragging'); wrap.classList.remove('open');
      if (navigator.vibrate) navigator.vibrate(20);
    }, HOLD_MS);
  });
  btn.addEventListener('pointermove', (e) => {
    if (!start) return;
    const dx = e.clientX - start.px, dy = e.clientY - start.py;
    if (dragging) moveTo(start.x + dx, start.y + dy);
    else if (Math.hypot(dx, dy) > 10) { moved = true; clearTimeout(timer); }
  });
  function end() {
    clearTimeout(timer);
    if (dragging) {
      const v = view(), r = wrap.getBoundingClientRect();
      pos = {
        x: clamp((r.left - v.left - GAP) / (v.w - r.width - 2 * GAP), 0, 1),
        y: clamp((r.top - v.top - GAP) / (v.h - r.height - 2 * GAP), 0, 1),
      };
      try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) { /* sin almacenamiento */ }
      wrap.classList.remove('dragging');
    }
    start = null;
  }
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointercancel', end);
  // si se arrastró, el toque no abre el menú
  wrap.addEventListener('click', (e) => {
    if (btn.contains(e.target) && (dragging || moved)) { e.stopPropagation(); dragging = false; moved = false; }
  }, true);
  wrap.addEventListener('mousedown', (e) => e.preventDefault());   // no quita el foco del editor (el teclado no se cierra)
  wrap.addEventListener('contextmenu', (e) => e.preventDefault());

  new MutationObserver(placePanel).observe(wrap, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', place);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', place);
    window.visualViewport.addEventListener('scroll', place);
  }
  place();
})();

// ---- transparencia del ⌨️ flotante y su menú (se elige en ⋯): se aclaran los fondos, las letras siguen nítidas ----
(function shortcutsAlpha() {
  const select = document.getElementById('kbdAlphaSelect'), KEY = 'gdconsola_kbd_alpha_v1';
  if (!select) return;
  const apply = () => {
    const st = document.documentElement.style;
    st.setProperty('--kbd-alpha', select.value + '%');
    st.setProperty('--kbd-alpha-btn', (select.value * select.value / 100) + '%');   // los botones van encima del fondo: más claros para no sumar opacidad
  };
  try { const saved = localStorage.getItem(KEY); if ([...select.options].some(o => o.value === saved)) select.value = saved; } catch (e) { /* sin almacenamiento */ }
  apply();
  select.addEventListener('change', () => {
    apply();
    try { localStorage.setItem(KEY, select.value); } catch (e) { /* sin almacenamiento */ }
  });
})();

// ---- arrastrar la barra de script.gd: agranda el código o el enunciado (doble toque: vuelve al tamaño automático) ----
(function resizePrompt() {
  const panel = document.getElementById('exercisePanel'), head = document.querySelector('.pane-editor .pane-head');
  if (!panel || !head) return;
  const KEY = 'gdconsola_prompt_height_v1', MIN_PROMPT = 46, MIN_CODE = 90;
  let height = 0;   // 0 = automático
  try { height = Number(localStorage.getItem(KEY)) || 0; } catch (e) { /* sin almacenamiento */ }
  const save = () => { try { localStorage.setItem(KEY, String(height)); } catch (e) { /* sin almacenamiento */ } };

  function apply() {
    if (!height || !panel.classList.contains('visible')) { panel.style.height = panel.style.maxHeight = ''; return; }
    const screenH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    // siempre quedan visibles la barra y unas líneas de código (también con el teclado abierto)
    const max = Math.max(MIN_PROMPT, screenH - panel.getBoundingClientRect().top - head.offsetHeight - MIN_CODE);
    panel.style.height = Math.min(height, max) + 'px';
    panel.style.maxHeight = 'none';
  }

  let start = null, dragging = false, justDragged = false, lastTap = 0;
  head.addEventListener('pointerdown', (e) => {
    justDragged = false;
    if (!panel.classList.contains('visible') || e.target.closest('.draw-tools, .pane-close-btn') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    start = { id: e.pointerId, x: e.clientX, y: e.clientY, h: 0 };
    dragging = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dy = e.clientY - start.y;
    if (!dragging) {
      if (Math.abs(dy) < 6 || Math.abs(dy) < Math.abs(e.clientX - start.x)) return;   // toque normal o deslizar las pestañas
      if (panel.classList.contains('prompt-collapsed')) document.getElementById('promptToggleBtn').click();
      dragging = true;
      start.h = panel.getBoundingClientRect().height;
      start.y = e.clientY;
      head.classList.add('resizing');
      try { head.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
      return;
    }
    height = Math.max(MIN_PROMPT, Math.round(start.h + dy));
    apply();
  });
  function end(e) {
    if (!start || e.pointerId !== start.id) return;
    if (dragging) {
      height = Math.round(panel.getBoundingClientRect().height);
      save();
      justDragged = true;
      head.classList.remove('resizing');
    }
    start = null; dragging = false;
  }
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  head.addEventListener('click', (e) => {
    if (justDragged) { justDragged = false; e.stopPropagation(); e.preventDefault(); return; }
    if (e.target.closest('button')) return;
    const now = Date.now();
    if (now - lastTap < 350) { height = 0; save(); apply(); }
    lastTap = now;
  }, true);
  // al arrastrar no se cierra el teclado
  head.addEventListener('mousedown', (e) => { if (!e.target.closest('button, input')) e.preventDefault(); });

  new MutationObserver(apply).observe(panel, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', apply);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', apply);
  apply();
})();

// ---- symbols modal ----
const symbolsBtnEl = document.getElementById('symbolsBtn');
const symbolsOverlayEl = document.getElementById('symbolsOverlay');
const symbolsCloseBtnEl = document.getElementById('symbolsCloseBtn');

function openSymbolsModal() { symbolsOverlayEl.classList.add('open'); }
function closeSymbolsModal() { symbolsOverlayEl.classList.remove('open'); }

symbolsBtnEl.addEventListener('click', openSymbolsModal);
// tocar un símbolo de la guía lo escribe en el código (en el cursor) y cierra la ventana
symbolsOverlayEl.addEventListener('click', (e) => {
  const code = e.target.closest('.sym-grid > div:nth-child(odd) code');
  if (!code) return;
  if (insertSymbolAtCursor(code.textContent)) closeSymbolsModal();
});
symbolsCloseBtnEl.addEventListener('click', closeSymbolsModal);
symbolsOverlayEl.addEventListener('click', (e) => { if (e.target === symbolsOverlayEl) closeSymbolsModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && symbolsOverlayEl.classList.contains('open')) closeSymbolsModal(); });

// ---- chuleta de condicionales modal ----
const condBtnEl = document.getElementById('condBtn');
const condOverlayEl = document.getElementById('condOverlay');
const condCloseBtnEl = document.getElementById('condCloseBtn');

function openCondModal() { condOverlayEl.classList.add('open'); }
function closeCondModal() { condOverlayEl.classList.remove('open'); }

condBtnEl.addEventListener('click', openCondModal);
condCloseBtnEl.addEventListener('click', closeCondModal);
condOverlayEl.addEventListener('click', (e) => { if (e.target === condOverlayEl) closeCondModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && condOverlayEl.classList.contains('open')) closeCondModal(); });

// ---- boot sequence ----
const BOOT_LINES = [
  L('GDConsola — subconjunto de GDScript para practicar sintaxis', 'GDConsola — a GDScript subset for practicing syntax'),
  L('Sin motor Godot: variables, condicionales, bucles, funciones, arrays y diccionarios', 'No Godot engine: variables, conditionals, loops, functions, arrays and dictionaries'),
  L('Escribe tu código a la izquierda y presiona Ejecutar (o Ctrl+Enter)', 'Write your code on the left and press Run (or Ctrl+Enter)'),
];

function bootSequence() {
  let i = 0;
  function step() {
    if (i < BOOT_LINES.length) {
      printLine(BOOT_LINES[i], 'boot');
      i++;
      setTimeout(step, 220);
    } else {
      const row = document.createElement('div');
      row.className = 'prompt-row';
      row.innerHTML = 'gd&gt; <span class="cursor"></span>';
      consoleEl.appendChild(row);
    }
  }
  step();
}

const savedCode = loadSavedCode();
codeEl.value = (savedCode !== null && savedCode !== '') ? savedCode : EXAMPLES["FizzBuzz"];
updateGutter();
updateHighlight();
editHistory = [codeEl.value];
historyIndex = 0;
updateUndoRedoButtons();
bootSequence();
