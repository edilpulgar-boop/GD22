// ---- barra superior: dejar presionado un botón para arrastrarlo a otra posición ----
(function () {
  const bar = document.querySelector('.topbar');
  if (!bar) return;
  const KEY = 'gdconsola_toolbar_order_v1', HOLD_MS = 400;
  const items = () => [...bar.children];
  const keyOf = el => el.id || el.className;

  try {   // aplica el orden guardado; lo que sea nuevo queda al final
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
    const rank = el => { const i = saved.indexOf(keyOf(el)); return i < 0 ? saved.length : i; };
    if (saved.length) items().sort((a, b) => rank(a) - rank(b)).forEach(el => bar.appendChild(el));
  } catch (e) { /* orden original */ }

  const style = document.createElement('style');
  style.textContent = `.topbar > button, .topbar > .menu-wrap > button{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
  .topbar > .toolbar-drag{transform:scale(1.12);filter:brightness(1.4);outline:2px dashed var(--teal);outline-offset:2px;border-radius:8px}`;
  document.head.appendChild(style);

  let item = null, timer = null, dragging = false, sx = 0, sy = 0, blockClickUntil = 0;

  function move(e) {
    if (!dragging) {   // si se mueve antes de tiempo, no es una pulsación larga
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 8) end();
      return;
    }
    const over = items().find(el => {
      if (el === item) return false;
      const r = el.getBoundingClientRect();
      return r.width && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    });
    if (!over) return;
    const forward = items().indexOf(item) < items().indexOf(over);
    bar.insertBefore(item, forward ? over.nextSibling : over);
  }
  function end() {
    clearTimeout(timer);
    ['pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => window.removeEventListener(n, i ? end : move));
    if (dragging) {
      item.classList.remove('toolbar-drag');
      blockClickUntil = Date.now() + 400;   // soltar no debe activar el botón
      try { localStorage.setItem(KEY, JSON.stringify(items().map(keyOf))); } catch (e) { /* sin almacenamiento */ }
    }
    dragging = false;
    item = null;
  }

  bar.addEventListener('pointerdown', e => {
    if (e.target.closest('.dropdown-panel') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    end();
    item = items().find(el => el.contains(e.target));
    if (!item) return;
    sx = e.clientX; sy = e.clientY;
    timer = setTimeout(() => {
      dragging = true;
      item.classList.add('toolbar-drag');
      if (navigator.vibrate) navigator.vibrate(30);
    }, HOLD_MS);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  });
  window.addEventListener('click', e => {
    if (Date.now() < blockClickUntil && bar.contains(e.target)) { e.stopPropagation(); e.preventDefault(); blockClickUntil = 0; }
  }, true);
  bar.addEventListener('contextmenu', e => { if (!e.target.closest('.dropdown-panel')) e.preventDefault(); });

  // que un menú movido a una orilla no se salga de la pantalla
  bar.querySelectorAll('.dropdown-panel').forEach(panel => {
    new MutationObserver(() => {
      panel.style.translate = '';
      const r = panel.getBoundingClientRect();
      if (!r.width) return;
      const dx = Math.max(8 - r.left, Math.min(0, window.innerWidth - 8 - r.right));
      if (dx) panel.style.translate = dx + 'px 0';
    }).observe(panel, { attributes: true, attributeFilter: ['class'] });
  });
})();
