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
