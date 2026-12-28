// ---- ⤢ enunciado flotante: misma mecánica que las notas (mover, agrandar, achicar y cerrar) ----
(function () {
  const KEY = 'gdconsola_prompt_float_v1';
  const prompt = document.getElementById('exercisePrompt');
  const exPanel = document.getElementById('exercisePanel');
  const toggle = document.getElementById('promptToggleBtn');
  const title = document.getElementById('exerciseTitle');
  if (!prompt || !exPanel || !toggle || !title) return;

  let ui = { open: false, w: 560, h: 300 };
  try { ui = Object.assign(ui, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* valores por defecto */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ui)); } catch (e) { /* sin almacenamiento */ } };

  // lugar original del enunciado, para devolverlo al cerrar
  const home = document.createComment('enunciado');
  prompt.before(home);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'prompt-toggle-btn';
  btn.textContent = '⤢';
  btn.title = L('Enunciado flotante', 'Floating prompt');
  btn.setAttribute('aria-label', btn.title);
  toggle.after(btn);

  const panel = document.createElement('div');
  panel.className = 'notes-panel prompt-float';
  panel.setAttribute('role', 'dialog');
  panel.innerHTML = '<div class="notes-head"><span class="notes-title"></span><button type="button" class="notes-close" style="margin-left:auto">✕</button></div>' +
    '<div class="prompt-float-body"></div>' +
    '<div class="notes-h notes-h-left"></div><div class="notes-h notes-h-bottom"></div><div class="notes-h notes-h-corner"></div>';
  document.body.appendChild(panel);
  const body = panel.querySelector('.prompt-float-body');
  const style = document.createElement('style');
  style.textContent = '.prompt-float-body{flex:1;min-height:0;overflow:auto;padding:10px 14px 14px;overscroll-behavior:contain}';
  document.head.appendChild(style);

  const pos = { x: 0, y: 0 };
  function place() {
    const vw = window.innerWidth, vh = window.innerHeight;
    ui.w = Math.min(Math.max(ui.w, 160), Math.max(160, vw - 8));
    ui.h = Math.min(Math.max(ui.h, 110), Math.max(110, vh - 8));
    const x = typeof ui.x === 'number' ? ui.x : (vw - ui.w) / 2;
    const y = typeof ui.y === 'number' ? ui.y : 76;
    pos.x = Math.min(Math.max(x, 0), Math.max(0, vw - ui.w));
    pos.y = Math.min(Math.max(y, 0), Math.max(0, vh - ui.h));
    Object.assign(panel.style, { width: ui.w + 'px', height: ui.h + 'px', left: pos.x + 'px', top: pos.y + 'px' });
  }

  // flota solo si está activado y hay un ejercicio abierto
  function sync() {
    const show = ui.open && exPanel.classList.contains('visible');
    panel.querySelector('.notes-title').textContent = title.textContent;
    if (show === panel.classList.contains('open')) return;
    panel.classList.toggle('open', show);
    if (show) { body.appendChild(prompt); place(); } else home.after(prompt);
  }
  function setOpen(open) { ui.open = open; save(); sync(); }
  btn.addEventListener('click', () => setOpen(!ui.open));
  panel.querySelector('.notes-close').addEventListener('click', () => setOpen(false));

  // arrastrar: llama a onMove con el desplazamiento desde donde se tocó
  function drag(handle, cls, onStart) {
    handle.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.notes-close') || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      handle.setPointerCapture(e.pointerId);
      const sx = e.clientX, sy = e.clientY, onMove = onStart();
      panel.classList.add(cls);
      const move = (ev) => { onMove(ev.clientX - sx, ev.clientY - sy); place(); };
      const up = () => {
        ['pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => handle.removeEventListener(n, i ? up : move));
        panel.classList.remove(cls);
        ui.x = pos.x; ui.y = pos.y; save();
      };
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });
  }
  drag(panel.querySelector('.notes-head'), 'dragging', () => {
    const ox = pos.x, oy = pos.y;
    return (dx, dy) => { ui.x = ox + dx; ui.y = oy + dy; };
  });
  [['left', true, false], ['bottom', false, true], ['corner', true, true]].forEach(([name, dirX, dirY]) => {
    drag(panel.querySelector('.notes-h-' + name), 'resizing', () => {
      const sw = ui.w, sh = ui.h, right = pos.x + ui.w;
      ui.x = pos.x; ui.y = pos.y;
      return (dx, dy) => {
        if (dirX) { ui.w = Math.min(Math.max(160, sw - dx), right); ui.x = right - ui.w; }   // el borde derecho se queda quieto
        if (dirY) ui.h = sh + dy;
      };
    });
  });

  window.addEventListener('resize', () => { if (panel.classList.contains('open')) place(); });
  new MutationObserver(sync).observe(exPanel, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(sync).observe(title, { childList: true, characterData: true, subtree: true });
  sync();
})();
