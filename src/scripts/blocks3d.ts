// Softly lit blocks that float at the edges of every page and drift past as the page scrolls.
// Loaded on demand by page.ts, so Three.js is never part of the first paint.
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Fog,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three';

const FOV = 50;
const K = Math.tan((FOV / 2) * (Math.PI / 180)); // half the visible height per unit of distance
const CAM_Z = 10;
// How far the camera travels for one screen of scrolling. Under 1 screen, so the blocks feel far away.
const TRAVEL = 2 * K * 16 * 0.5;

// A small seeded generator, so the layout is the same on every visit.
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mount(canvas: HTMLCanvasElement, signal: AbortSignal) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return; // no WebGL: the page simply keeps its plain background
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new Scene();
  const fog = new Fog(0x000000, 13, 30);
  scene.fog = fog;
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.z = CAM_Z;

  scene.add(new AmbientLight(0xffffff, 1.5));
  const sun = new DirectionalLight(0xffffff, 2.2);
  sun.position.set(-4, 6, 8);
  scene.add(sun);

  const box = new BoxGeometry(1, 1, 1);
  const edges = new EdgesGeometry(box);
  const fill = new MeshLambertMaterial();
  const line = new LineBasicMaterial({ transparent: true, opacity: 0.55 });
  const lineAccent = new LineBasicMaterial({ transparent: true, opacity: 0.9 });

  const group = new Group();
  scene.add(group);
  type Block = { obj: Group; y: number; spin: [number, number]; bob: number; phase: number };
  let blocks: Block[] = [];
  let span = 0;

  // Follow the page theme.
  const paint = () => {
    const css = getComputedStyle(document.documentElement);
    const get = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    const dark = document.documentElement.dataset.theme === 'dark';
    fog.color.set(get('--bg', dark ? '#0b0c0d' : '#f3f4f5'));
    // A little lighter than the dark surface, so the lit and shaded faces can be told apart.
    fill.color.set(dark ? '#2a2d32' : get('--surface', '#ffffff'));
    line.color.set(dark ? '#5d6166' : '#aab0b6');
    lineAccent.color.set(new Color(get('--accent-text', dark ? '#c4ef4a' : '#3d5f0c')));
  };
  paint();
  const themeWatch = new MutationObserver(paint);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let width = 0;
  let height = 0;
  let pageHeight = 0;

  // Lay the blocks out down the whole page, near the left and right edges so they stay off the text.
  const build = () => {
    group.clear();
    blocks = [];
    const screens = Math.max(1, pageHeight / height);
    span = (screens - 1) * TRAVEL;
    const narrow = width < 700;
    const count = Math.min(72, Math.round(screens * (narrow ? 2.5 : 5)) + 3);
    const rand = seeded(7);
    const aspect = width / height;
    for (let i = 0; i < count; i++) {
      const dist = 12 + rand() * 12;
      const halfW = aspect * K * dist;
      const side = i % 2 ? 1 : -1;
      const size = (narrow ? 0.45 : 0.6) + rand() * (narrow ? 0.7 : 1.3);
      const obj = new Group();
      obj.add(new Mesh(box, fill));
      obj.add(new LineSegments(edges, i % 4 === 0 ? lineAccent : line));
      obj.scale.setScalar(size);
      const y = K * 14 - ((i + rand()) / count) * (span + 2 * K * 14);
      obj.position.set(side * halfW * (0.7 + rand() * 0.34), y, CAM_Z - dist);
      obj.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      group.add(obj);
      blocks.push({ obj, y, spin: [0.05 + rand() * 0.12, 0.05 + rand() * 0.12], bob: 0.15 + rand() * 0.3, phase: rand() * 6.28 });
    }
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const ph = document.documentElement.scrollHeight;
    if (!w || !h) return;
    const sizeChanged = w !== width || Math.abs(h - height) > 120; // ignore mobile address-bar changes
    const pageChanged = Math.abs(ph - pageHeight) > 200;
    if (!sizeChanged && !pageChanged) return;
    if (sizeChanged) {
      width = w;
      height = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    pageHeight = ph;
    build();
  };
  const sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(document.documentElement);
  sizeWatch.observe(document.body);
  resize();

  let px = 0;
  let py = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
    },
    { signal, passive: true },
  );

  let raf = 0;
  let last = performance.now();
  let t = 0;
  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(now - last, 50) / 1000;
    last = now;
    t += dt;
    const max = Math.max(1, pageHeight - height);
    const target = -(Math.min(window.scrollY, max) / max) * span;
    camera.position.y += (target - camera.position.y) * 0.1;
    camera.position.x += (px * 0.8 - camera.position.x) * 0.05;
    camera.rotation.x += (-py * 0.03 - camera.rotation.x) * 0.05;
    for (const b of blocks) {
      b.obj.rotation.x += b.spin[0] * dt;
      b.obj.rotation.y += b.spin[1] * dt;
      b.obj.position.y = b.y + Math.sin(t * 0.4 + b.phase) * b.bob;
    }
    renderer.render(scene, camera);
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
    line.dispose();
    lineAccent.dispose();
    renderer.dispose();
  });

  play();
}
