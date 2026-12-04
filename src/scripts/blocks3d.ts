// Section markers: a small 3D stack of four layers (data, services, edge, screen: the same idea as the
// hero diagram) beside each section heading, in the page margin. One layer per stack is lit in the accent.
// The layers close up as their section reaches the middle of the screen and drift apart as it leaves.
// Loaded on demand by page.ts, so Three.js is never part of the first paint.
import {
  AmbientLight,
  BoxGeometry,
  DirectionalLight,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshLambertMaterial,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
} from 'three';

const LAYERS = 4;
const MIN_MARGIN = 112; // px of free margin needed beside the content before a stack is drawn
const MAX_STACKS = 14;

export function mount(canvas: HTMLCanvasElement, signal: AbortSignal) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return; // no WebGL: the page simply has no markers
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  // One world unit is one CSS pixel, and world y runs down the document, so a stack can be
  // placed at the same coordinates as the heading it belongs to.
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  const ambient = new AmbientLight(0xffffff, 1.7);
  scene.add(ambient);
  const sun = new DirectionalLight(0xffffff, 2.4);
  sun.position.set(-0.6, 1, 0.9);
  scene.add(sun);

  const box = new BoxGeometry(1, 1, 1);
  const edges = new EdgesGeometry(box);
  const fill = new MeshLambertMaterial();
  const fillAccent = new MeshLambertMaterial();
  const line = new LineBasicMaterial();
  const lineAccent = new LineBasicMaterial();

  const paint = () => {
    const css = getComputedStyle(document.documentElement);
    const get = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    const dark = document.documentElement.dataset.theme === 'dark';
    fill.color.set(dark ? '#24272b' : get('--surface', '#ffffff'));
    fillAccent.color.set(dark ? get('--accent', '#c4ef4a') : '#a6dc12');
    line.color.set(dark ? '#4a4e54' : '#727a83');
    lineAccent.color.set(dark ? '#c4ef4a' : '#5d7d0e');
    // Less fill light on the pale theme, so the side faces shade and each slab reads as a solid.
    ambient.intensity = dark ? 1.7 : 1.15;
  };
  paint();
  const themeWatch = new MutationObserver(paint);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  type Stack = { obj: Group; slabs: Group[]; y: number; size: number; spread: number; phase: number };
  const root = new Group();
  scene.add(root);
  let stacks: Stack[] = [];
  let width = 0;
  let height = 0;
  let pageHeight = 0;

  // One stack per section heading, alternating between the left and right margins.
  const build = () => {
    root.clear();
    stacks = [];
    const headings = [...document.querySelectorAll<HTMLElement>('main h2')].slice(0, MAX_STACKS);
    headings.forEach((h, i) => {
      const wrap = h.closest<HTMLElement>('.wrap');
      if (!wrap) return;
      const wr = wrap.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
      const margin = wr.left + pad;
      if (margin < MIN_MARGIN) return;
      const size = Math.max(52, Math.min(margin * 0.46, 150));
      const hr = h.getBoundingClientRect();
      const y = hr.top + window.scrollY + hr.height / 2;
      const left = i % 2 === 0;
      const obj = new Group();
      const slabs: Group[] = [];
      for (let n = 0; n < LAYERS; n++) {
        const lit = n === i % LAYERS;
        const slab = new Group();
        slab.add(new Mesh(box, lit ? fillAccent : fill));
        slab.add(new LineSegments(edges, lit ? lineAccent : line));
        slab.scale.set(size, size * 0.1, size * 0.72);
        obj.add(slab);
        slabs.push(slab);
      }
      obj.position.set((left ? margin / 2 : width - margin / 2) - width / 2, -y, 0);
      root.add(obj);
      stacks.push({ obj, slabs, y, size, spread: 1, phase: i * 1.7 });
    });
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const ph = document.documentElement.scrollHeight;
    if (!w || !h) return;
    const sizeChanged = w !== width || Math.abs(h - height) > 120; // ignore mobile address-bar changes
    if (!sizeChanged && Math.abs(ph - pageHeight) < 40) return;
    if (sizeChanged) {
      width = w;
      height = h;
      renderer.setSize(w, h, false);
      camera.left = -w / 2;
      camera.right = w / 2;
      camera.top = h / 2;
      camera.bottom = -h / 2;
      camera.updateProjectionMatrix();
    }
    pageHeight = ph;
    build();
  };
  const sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(document.documentElement);
  sizeWatch.observe(document.body);
  resize();
  // Headings move a little when the web fonts arrive.
  document.fonts?.ready.then(() => { if (!signal.aborted) { pageHeight = 0; resize(); } });

  let px = 0;
  window.addEventListener('pointermove', (e) => { px = e.clientX / window.innerWidth - 0.5; }, { signal, passive: true });

  let raf = 0;
  let last = performance.now();
  let t = 0;
  let camY = -(window.scrollY + window.innerHeight / 2);
  let turn = 0;
  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(now - last, 50) / 1000;
    last = now;
    t += dt;
    // Follow the page with a short ease, so the markers glide with the scroll.
    const target = -(window.scrollY + height / 2);
    camY += (target - camY) * Math.min(1, dt * 14);
    camera.position.y = camY;
    turn += (px * 0.5 - turn) * 0.06;
    const centre = -camY;
    for (const s of stacks) {
      if (Math.abs(s.y - centre) > height) { s.obj.visible = false; continue; }
      s.obj.visible = true;
      const away = Math.min(1, Math.abs(s.y - centre) / (height * 0.55));
      s.spread += (away - s.spread) * Math.min(1, dt * 6);
      const gap = s.size * (0.17 + 0.3 * s.spread);
      s.slabs.forEach((slab, n) => { slab.position.y = (n - (LAYERS - 1) / 2) * gap; });
      s.obj.rotation.set(0.5, 0.75 + Math.sin(t * 0.35 + s.phase) * 0.18 + turn, 0);
    }
    if (stacks.length) renderer.render(scene, camera);
    canvas.dataset.ready = '1';
    play();
  };
  const play = () => {
    if (!raf && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()), { signal });

  signal.addEventListener('abort', () => {
    stop();
    themeWatch.disconnect();
    sizeWatch.disconnect();
    box.dispose();
    edges.dispose();
    fill.dispose();
    fillAccent.dispose();
    line.dispose();
    lineAccent.dispose();
    renderer.dispose();
  });

  play();
}
