/* ============================================================
   Interactive matrix field — illuminates monospace glyphs
   around the cursor using the portfolio accent palette.
   Vanilla JS, independent of React. Renders into #matrix.
   Exposed as initMatrix() so React can start it after mount.
   ============================================================ */
export function initMatrix() {
  const field = document.getElementById("matrix");
  if (!field) return () => {};

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CHARS = "01<>{}[]()/\\=+-*;:.$#&|!?λΣ_npmtsxyz0101";
  const SIZE = 58;            // tile size in px
  const RADIUS = 230;         // illumination radius in px
  let tiles = [];
  let cols = 0, rows = 0;
  let mx = -9999, my = -9999;
  let raf = null;

  function rand(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function build() {
    field.innerHTML = "";
    tiles = [];
    cols = Math.ceil(window.innerWidth / SIZE);
    rows = Math.ceil(window.innerHeight / SIZE);
    field.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    field.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

    const frag = document.createDocumentFragment();
    const total = cols * rows;
    for (let i = 0; i < total; i++) {
      const t = document.createElement("span");
      t.className = "mx-tile";
      t.textContent = rand(CHARS);
      frag.appendChild(t);
      tiles.push({ el: t, x: 0, y: 0, i: 0 });
    }
    field.appendChild(frag);
    measure();
  }

  function measure() {
    // #matrix is position:fixed → rect coords align with clientX/Y
    for (const t of tiles) {
      const r = t.el.getBoundingClientRect();
      t.x = r.left + r.width / 2;
      t.y = r.top + r.height / 2;
    }
  }

  function update() {
    raf = null;
    const R = RADIUS;
    for (const t of tiles) {
      const dx = mx - t.x;
      const dy = my - t.y;
      // cheap pre-cull on bounding box before sqrt
      if (dx > R || dx < -R || dy > R || dy < -R) {
        if (t.i !== 0) { t.i = 0; t.el.style.setProperty("--i", "0"); }
        continue;
      }
      const d = Math.sqrt(dx * dx + dy * dy);
      const inten = d < R ? 1 - d / R : 0;
      t.i = inten;
      t.el.style.setProperty("--i", inten.toFixed(3));
      // scramble glyphs that the cursor passes over → "decoding" feel
      if (!reduce && inten > 0.72 && Math.random() < 0.05) {
        t.el.textContent = rand(CHARS);
      }
    }
  }

  function onMove(e) {
    mx = e.clientX;
    my = e.clientY;
    if (!raf) raf = requestAnimationFrame(update);
  }

  // ambient flicker — a few random glyphs change over time (digital rain)
  let flickerTimer = null;
  function flicker() {
    if (tiles.length) {
      for (let n = 0; n < 3; n++) {
        const t = tiles[(Math.random() * tiles.length) | 0];
        t.el.textContent = rand(CHARS);
      }
    }
    flickerTimer = setTimeout(flicker, 140 + Math.random() * 160);
  }

  // resize (debounced)
  let rz = null;
  const onResize = () => {
    clearTimeout(rz);
    rz = setTimeout(build, 180);
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("mousemove", onMove, { passive: true });
  // re-measure after layout shifts from font load
  window.addEventListener("load", measure);

  build();
  if (!reduce) flicker();

  // cleanup for React effect teardown
  return () => {
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("load", measure);
    clearTimeout(rz);
    clearTimeout(flickerTimer);
    if (raf) cancelAnimationFrame(raf);
    field.innerHTML = "";
  };
}
