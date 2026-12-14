// ---- modo dibujo (✏️) ----
// Un botón en la cabecera del editor activa una capa transparente (canvas)
// encima del código para dibujar a mano alzada. Al volver a tocar el lápiz,
// se borran los trazos y se regresa al modo normal de escribir código.
(function () {
  const drawBtn = document.getElementById('drawBtn');
  const layer = document.getElementById('drawLayer');
  const area = document.getElementById('codeArea');
  const codeEl = document.getElementById('code');
  if (!drawBtn || !layer || !area || !codeEl) return;

  const ctx = layer.getContext('2d');
  const COLOR = '#2f7bff';
  const WIDTH = 3;
  let drawing = false;
  let active = false;
  let strokes = [];   // cada trazo: lista de puntos {x, y} en coordenadas del contenido
  let current = null;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    layer.width = Math.max(1, Math.round(area.clientWidth * dpr));
    layer.height = Math.max(1, Math.round(area.clientHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  // Los puntos se guardan sumando el scroll del editor, así los trazos
  // se quedan "pegados" al código si haces scroll.
  function toContent(e) {
    const r = layer.getBoundingClientRect();
    return {
      x: e.clientX - r.left + codeEl.scrollLeft,
      y: e.clientY - r.top + codeEl.scrollTop,
    };
  }

  function drawStroke(pts) {
    if (!pts.length) return;
    const ox = codeEl.scrollLeft, oy = codeEl.scrollTop;
    ctx.beginPath();
    ctx.moveTo(pts[0].x - ox, pts[0].y - oy);
    if (pts.length === 1) ctx.lineTo(pts[0].x - ox + 0.1, pts[0].y - oy + 0.1);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x - ox, pts[i].y - oy);
    ctx.stroke();
  }

  function redraw() {
    ctx.clearRect(0, 0, layer.width, layer.height);
    ctx.strokeStyle = COLOR;
    ctx.lineWidth = WIDTH;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    strokes.forEach(drawStroke);
  }

  layer.addEventListener('pointerdown', (e) => {
    if (!active) return;
    e.preventDefault();
    layer.setPointerCapture(e.pointerId);
    drawing = true;
    current = [toContent(e)];
    strokes.push(current);
    redraw();
  });

  layer.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    e.preventDefault();
    current.push(toContent(e));
    redraw();
  });

  function endStroke() { drawing = false; current = null; }
  layer.addEventListener('pointerup', endStroke);
  layer.addEventListener('pointercancel', endStroke);

  // la rueda del mouse sigue moviendo el código aunque el canvas esté encima
  layer.addEventListener('wheel', (e) => {
    codeEl.scrollTop += e.deltaY;
    codeEl.scrollLeft += e.deltaX;
    e.preventDefault();
  }, { passive: false });

  codeEl.addEventListener('scroll', () => { if (active) redraw(); });

  function enterDraw() {
    // el modo consulta (🔍) y el dibujo no pueden convivir
    if (typeof exitInspectMode === 'function') exitInspectMode();
    active = true;
    area.classList.add('draw-mode');
    drawBtn.classList.add('active');
    drawBtn.setAttribute('aria-pressed', 'true');
    codeEl.blur();
    resize();
  }

  function exitDraw() {
    if (!active) return;
    active = false;
    drawing = false;
    strokes = [];
    current = null;
    area.classList.remove('draw-mode');
    drawBtn.classList.remove('active');
    drawBtn.setAttribute('aria-pressed', 'false');
    ctx.clearRect(0, 0, layer.width, layer.height);
  }

  drawBtn.addEventListener('click', () => { if (active) exitDraw(); else enterDraw(); });

  // al activar la lupa, se sale del modo dibujo (y se borran los trazos)
  const inspectBtn = document.getElementById('inspectBtn');
  if (inspectBtn) inspectBtn.addEventListener('click', exitDraw);

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') exitDraw(); });

  if (window.ResizeObserver) new ResizeObserver(() => { if (active) resize(); }).observe(area);
  window.addEventListener('resize', () => { if (active) resize(); });
})();
