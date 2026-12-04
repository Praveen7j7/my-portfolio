// A field of points that rolls like a slow wave behind the hero. Loaded on demand by page.ts,
// so Three.js is never part of the first paint.
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';

const COLS = 170;
const ROWS = 64;
const GAP = 0.28;

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uMax;
  varying float vFade;
  void main() {
    vec3 p = position;
    p.y = sin(p.x * 0.42 + uTime * 0.55) * 0.42 + sin(p.z * 0.6 + uTime * 0.38) * 0.36;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(uSize / -mv.z, uMax);
    // Points fade out with distance so the far edge melts into the page.
    vFade = smoothstep(24.0, 8.0, -mv.z);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.2, d) * vFade * uAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

export function mount(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const host = canvas.parentElement;
  if (!host) return;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch {
    return; // no WebGL: the hero simply keeps its plain background
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(52, 1, 0.1, 60);
  camera.position.set(0, 2.6, 9);
  camera.lookAt(0, 0.2, -4);

  const positions = new Float32Array(COLS * ROWS * 3);
  let i = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      positions[i++] = (c - (COLS - 1) / 2) * GAP;
      positions[i++] = 0;
      positions[i++] = 2 - r * GAP;
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));

  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 20 * dpr },
      uMax: { value: 2.6 * dpr },
      uColor: { value: new Color() },
      uAlpha: { value: 0.5 },
    },
  });
  scene.add(new Points(geometry, material));

  // Follow the page theme: lime on dark, the darker accent on light.
  const paint = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    const css = getComputedStyle(document.documentElement).getPropertyValue('--accent-text').trim();
    material.uniforms.uColor.value.set(css || (dark ? '#c4ef4a' : '#3d5f0c'));
    material.uniforms.uAlpha.value = dark ? 0.55 : 0.6;
  };
  paint();
  const themeWatch = new MutationObserver(paint);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(host);
  resize();

  // The camera drifts a little toward the pointer.
  let tx = 0;
  let ty = 0;
  host.addEventListener(
    'pointermove',
    (e) => {
      const r = host.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    },
    { signal, passive: true },
  );

  let raf = 0;
  let visible = true;
  let last = performance.now();
  let t = 0;
  const frame = (now: number) => {
    raf = 0;
    t += Math.min(now - last, 50) / 1000;
    last = now;
    material.uniforms.uTime.value = t;
    camera.position.x += (tx * 1.4 - camera.position.x) * 0.04;
    camera.position.y += (2.6 - ty * 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0.2, -4);
    renderer.render(scene, camera);
    canvas.dataset.ready = '1';
    play();
  };
  const play = () => {
    if (!raf && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // Only draw while the hero is on screen and the tab is in front.
  const viewWatch = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) play();
    else stop();
  });
  viewWatch.observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()), { signal });

  signal.addEventListener('abort', () => {
    stop();
    themeWatch.disconnect();
    sizeWatch.disconnect();
    viewWatch.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  });

  play();
}
