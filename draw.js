// ---- modo dibujo (✏️) ----
// Un botón en la cabecera del editor activa una capa transparente (canvas)
// encima del código para dibujar a mano alzada. Al volver a tocar el lápiz,
// se borran los trazos y se regresa al modo normal de escribir código.
(function () {
  const drawBtn = document.getElementById('drawBtn');
  const layer = document.getElementById('drawLayer');
  const area = document.getElementById('splitEl');          // el canvas cubre el editor Y la salida
  const codeArea = document.getElementById('codeArea');
  const codeEl = document.getElementById('code');
  if (!drawBtn || !layer || !area || !codeEl) return;

  const ctx = layer.getContext('2d');
  const COLORS = ['#2f7bff', '#ff3b3b', '#ffd60a', '#ffffff', '#000000'];  // azul, rojo, amarillo, blanco, negro
  let colorIdx = 0;
  const undoBtn = document.getElementById('drawUndo');
  const redoBtn = document.getElementById('drawRedo');
  const lineBtn = document.getElementById('drawLine');
  let straight = false;   // modo línea recta
  const colorBtn = document.getElementById('drawColor');
  const colorDot = document.getElementById('drawColorDot');
  const extra = document.getElementById('drawExtra');
  const WIDTH = 3;
  let drawing = false;
  let active = false;
  let strokes = [];   // cada trazo: { color, pts: [{x, y}] } en coordenadas del contenido
  let undone = [];    // trazos borrados con < que se pueden devolver con >
  let current = null;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    layer.width = Math.max(1, Math.round(area.clientWidth * dpr));
    layer.height = Math.max(1, Math.round(area.clientHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  // Los puntos que caen sobre el editor se guardan sumando el scroll del código
  // (a: true), así se quedan "pegados" al código si haces scroll. Los que caen
  // sobre la salida (o fuera del código) quedan fijos en su lugar.
  function toContent(e) {
    const r = layer.getBoundingClientRect();
    const c = codeArea.getBoundingClientRect();
    const onCode = e.clientX >= c.left && e.clientX <= c.right && e.clientY >= c.top && e.clientY <= c.bottom;
    return {
      x: e.clientX - r.left + (onCode ? codeEl.scrollLeft : 0),
      y: e.clientY - r.top + (onCode ? codeEl.scrollTop : 0),
      a: onCode,
    };
  }

  function drawStroke(stroke) {
    const pts = stroke.pts;
    if (!pts.length) return;
    const ox = codeEl.scrollLeft, oy = codeEl.scrollTop;
    const px = (q) => q.x - (q.a ? ox : 0);
    const py = (q) => q.y - (q.a ? oy : 0);
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(px(pts[0]), py(pts[0]));
      if (pts.length === 1) ctx.lineTo(px(pts[0]) + 0.1, py(pts[0]) + 0.1);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(px(pts[i]), py(pts[i]));
    };
    // el negro lleva un borde blanco fino para que se vea sobre el fondo oscuro
    if (stroke.color === '#000000') {
      path();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = WIDTH + 3;
      ctx.stroke();
    }
    path();
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = WIDTH;
    ctx.stroke();
  }

  function updateButtons() {
    undoBtn.disabled = strokes.length === 0;
    redoBtn.disabled = undone.length === 0;
    colorDot.style.background = COLORS[colorIdx];
  }

  function redraw() {
    ctx.clearRect(0, 0, layer.width, layer.height);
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
    strokes.push({ color: COLORS[colorIdx], pts: current });
    undone = [];
    redraw();
    updateButtons();
  });

  layer.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pt = toContent(e);
    if (straight) current.splice(1, current.length, pt);  // solo punto inicial y final
    else current.push(pt);
    redraw();
  });

  function endStroke() { drawing = false; current = null; updateButtons(); }

  undoBtn.addEventListener('click', () => {
    if (!strokes.length) return;
    undone.push(strokes.pop());
    redraw(); updateButtons();
  });
  redoBtn.addEventListener('click', () => {
    if (!undone.length) return;
    strokes.push(undone.pop());
    redraw(); updateButtons();
  });
  lineBtn.addEventListener('click', () => {
    straight = !straight;
    lineBtn.classList.toggle('active', straight);
    lineBtn.setAttribute('aria-pressed', String(straight));
  });
  colorBtn.addEventListener('click', () => {
    colorIdx = (colorIdx + 1) % COLORS.length;
    updateButtons();
  });
  layer.addEventListener('pointerup', endStroke);
  layer.addEventListener('pointercancel', endStroke);

  // la rueda del mouse sigue moviendo lo que haya debajo (código, salida...)
  // aunque el canvas esté encima
  function scrollableAt(x, y) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (el === layer) continue;
      const st = getComputedStyle(el);
      const canY = /(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight;
      const canX = /(auto|scroll)/.test(st.overflowX) && el.scrollWidth > el.clientWidth;
      if (canY || canX) return el;
    }
    return null;
  }
  layer.addEventListener('wheel', (e) => {
    const el = scrollableAt(e.clientX, e.clientY);
    if (el) { el.scrollTop += e.deltaY; el.scrollLeft += e.deltaX; }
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
    extra.classList.add('open');
    codeEl.blur();
    resize();
  }

  function exitDraw() {
    if (!active) return;
    active = false;
    drawing = false;
    strokes = [];
    undone = [];
    current = null;
    extra.classList.remove('open');
    straight = false;
    lineBtn.classList.remove('active');
    lineBtn.setAttribute('aria-pressed', 'false');
    area.classList.remove('draw-mode');
    drawBtn.classList.remove('active');
    drawBtn.setAttribute('aria-pressed', 'false');
    ctx.clearRect(0, 0, layer.width, layer.height);
    updateButtons();
  }

  updateButtons();
  drawBtn.addEventListener('click', () => { if (active) exitDraw(); else enterDraw(); });

  // al activar la lupa, se sale del modo dibujo (y se borran los trazos)
  const inspectBtn = document.getElementById('inspectBtn');
  if (inspectBtn) inspectBtn.addEventListener('click', exitDraw);

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') exitDraw(); });

  if (window.ResizeObserver) new ResizeObserver(() => { if (active) resize(); }).observe(area);
  window.addEventListener('resize', () => { if (active) resize(); });
})();
