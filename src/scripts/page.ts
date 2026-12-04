// Interactions for every page. Runs on astro:page-load (first load and each client-side navigation).
import { navigate } from 'astro:transitions/client';

const EMAIL = 'praveenj811@gmail.com'; // keep in step with src/data/profile.ts
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let globalBound = false;
let pageAbort: AbortController | null = null;

function store(key: string, value?: string): string | null {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the page still works, the choice just is not remembered */
  }
  return null;
}

function toast(msg: string) {
  const el = document.querySelector<HTMLElement>('[data-toast]');
  if (!el) return;
  el.textContent = msg;
  el.style.opacity = '1';
  el.style.transform = 'translate(-50%, 0)';
  window.setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translate(-50%, 1rem)';
  }, 1800);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast('Email address copied');
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    store('theme', next);
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduceMotion()) doc.startViewTransition(apply);
  else apply();
}

/* ---------- Command palette ---------- */
function palette() {
  const dlg = document.querySelector<HTMLDialogElement>('[data-palette]');
  const input = document.querySelector<HTMLInputElement>('[data-palette-input]');
  if (!dlg || !input) return { open: () => {} };
  const items = () => [...dlg.querySelectorAll<HTMLElement>('[data-item]')].filter((i) => !i.hidden);
  const status = dlg.querySelector<HTMLElement>('[data-palette-status]');
  let active = 0;

  const setActive = (n: number) => {
    const list = items();
    if (!list.length) return;
    active = (n + list.length) % list.length;
    list.forEach((el, i) => {
      el.setAttribute('aria-selected', String(i === active));
      if (i === active) {
        el.id = 'palette-active';
        el.scrollIntoView({ block: 'nearest' });
      } else el.removeAttribute('id');
    });
    input.setAttribute('aria-activedescendant', 'palette-active');
  };

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    dlg.querySelectorAll<HTMLElement>('[data-item]').forEach((el) => {
      const label = el.dataset.label ?? '';
      el.hidden = !terms.every((t) => label.includes(t));
    });
    dlg.querySelectorAll<HTMLElement>('[data-group]').forEach((g) => {
      g.hidden = !g.querySelector('[data-item]:not([hidden])');
    });
    const count = items().length;
    const empty = dlg.querySelector<HTMLElement>('[data-empty]');
    if (empty) empty.hidden = count > 0;
    if (status) status.textContent = `${count} result${count === 1 ? '' : 's'}`;
    setActive(0);
  };

  const run = (el: HTMLElement) => {
    const { href, action, external } = el.dataset;
    dlg.close();
    if (action === 'copy-email') return copyEmail();
    if (action === 'theme') return toggleTheme();
    if (!href) return;
    if (external) window.open(href, '_blank', 'noopener');
    else navigate(href);
  };

  const open = () => {
    if (dlg.open) return;
    input.value = '';
    filter();
    dlg.showModal();
    input.focus();
  };

  if (!dlg.dataset.bound) {
    dlg.dataset.bound = '1';
    input.addEventListener('input', filter);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const el = items()[active];
        if (el) run(el);
      }
    });
    dlg.addEventListener('click', (e) => {
      const item = (e.target as HTMLElement).closest<HTMLElement>('[data-item]');
      if (item) return run(item);
      if (e.target === dlg) dlg.close(); // backdrop click
    });
    dlg.addEventListener('mousemove', (e) => {
      const item = (e.target as HTMLElement).closest<HTMLElement>('[data-item]');
      if (item) setActive(items().indexOf(item));
    });
  }
  return { open };
}

/* ---------- Scroll reveal ---------- */
function reveal(signal: AbortSignal) {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
  signal.addEventListener('abort', () => io.disconnect());
}

/* ---------- Sticky nav border once the page has scrolled ---------- */
function stuckNav(signal: AbortSignal) {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;pointer-events:none';
  document.body.prepend(sentinel);
  const io = new IntersectionObserver(([e]) => {
    if (nav) nav.toggleAttribute('data-stuck', !e.isIntersecting);
  });
  io.observe(sentinel);
  signal.addEventListener('abort', () => {
    io.disconnect();
    sentinel.remove();
  });
}

/* ---------- Edge light that follows the pointer on project cards ---------- */
function spotlight(signal: AbortSignal) {
  if (!matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('.spot').forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      },
      { signal, passive: true },
    );
  });
}

/* ---------- Hero screenshots tilt slightly toward the pointer ---------- */
function heroParallax(signal: AbortSignal) {
  const stage = document.querySelector<HTMLElement>('[data-parallax]');
  if (!stage || reduceMotion() || !matchMedia('(hover: hover)').matches) return;
  let raf = 0;
  stage.addEventListener(
    'pointermove',
    (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty('--px', x.toFixed(3));
        stage.style.setProperty('--py', y.toFixed(3));
      });
    },
    { signal, passive: true },
  );
  stage.addEventListener('pointerleave', () => {
    stage.style.setProperty('--px', '0');
    stage.style.setProperty('--py', '0');
  }, { signal });
}

/* ---------- Stack map in the hero: hover, tap or tab to a layer ---------- */
function systemMap(signal: AbortSignal) {
  const map = document.querySelector<HTMLElement>('[data-map]');
  if (!map) return;
  const caption = map.querySelector<HTMLElement>('[data-map-caption]');
  const layer = map.querySelector<HTMLElement>('[data-map-layer]');
  const tpl = map.querySelector<HTMLTemplateElement>('[data-map-details]');
  const details = new Map<string, { title: string; sub: string; text: string }>();
  tpl?.content.querySelectorAll<HTMLElement>('[data-key]').forEach((el) =>
    details.set(el.dataset.key!, { title: el.dataset.title!, sub: el.dataset.sub!, text: el.textContent ?? '' }),
  );
  const intro = caption?.textContent ?? '';
  let pinned: string | null = null;
  const show = (key: string | null) => {
    map.querySelectorAll('.node').forEach((n) => n.classList.toggle('on', (n as HTMLElement).dataset.node === key));
    map.classList.toggle('dim', !!key);
    const d = key ? details.get(key) : null;
    if (caption) caption.innerHTML = d ? `<strong class="text-ink font-medium">${d.title}.</strong> ${d.text}` : intro;
    if (layer) layer.textContent = d ? d.sub : 'tour';
  };
  map.querySelectorAll<SVGGElement>('.node').forEach((n) => {
    const key = n.dataset.node!;
    n.addEventListener('pointerenter', () => show(key), { signal });
    n.addEventListener('pointerleave', () => show(pinned), { signal });
    n.addEventListener('focus', () => show(key), { signal });
    n.addEventListener('blur', () => show(pinned), { signal });
    n.addEventListener('click', () => { pinned = pinned === key ? null : key; show(pinned ?? key); }, { signal });
    n.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pinned = pinned === key ? null : key; show(pinned ?? key); }
    }, { signal });
  });
  // Packets only move while the map is on screen (CSS already stops them for reduced motion).
  map.classList.add('paused');
  const io = new IntersectionObserver(([e]) => map.classList.toggle('paused', !e.isIntersecting));
  io.observe(map);
  signal.addEventListener('abort', () => io.disconnect());
}

/* ---------- Skills with receipts ---------- */
function skills(signal: AbortSignal) {
  const root = document.querySelector<HTMLElement>('[data-skills]');
  if (!root) return;
  const panel = root.querySelector<HTMLElement>('[data-skill-panel]');
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-skill]');
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const key = b.dataset.skill;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      root.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => {
        const on = p.dataset.panel === key;
        p.hidden = !on;
        if (on && !reduceMotion()) p.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.16,1,0.3,1)' });
      });
      // On narrow screens the panel sits above the chips; bring it into view.
      if (panel && window.innerWidth < 1024) {
        const r = panel.getBoundingClientRect();
        if (r.top < 64 || r.bottom > window.innerHeight) panel.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' });
      }
    }, { signal }),
  );
}

/* ---------- Primary call to action leans toward the pointer ---------- */
function magnetic(signal: AbortSignal) {
  if (reduceMotion() || !matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }, { signal, passive: true });
    el.addEventListener('pointerleave', () => (el.style.transform = ''), { signal });
  });
}

/* ---------- Hero light follows the pointer ---------- */
function heroGlow(signal: AbortSignal) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || reduceMotion() || !matchMedia('(hover: hover)').matches) return;
  let raf = 0;
  hero.addEventListener('pointermove', (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--hx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--hy', `${e.clientY - r.top}px`);
    });
  }, { signal, passive: true });
}

/* ---------- 3D: the point field behind the hero and the blocks behind every page ---------- */
// Both scenes wait until the browser is idle, so they never compete with the first paint.
function whenIdle(signal: AbortSignal, run: () => void) {
  const start = () => { if (!signal.aborted) run(); };
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 2500 });
  else window.setTimeout(start, 600);
}
function allow3d() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !reduceMotion() && !conn?.saveData;
}
function hero3d(signal: AbortSignal) {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero3d]');
  if (!canvas || !allow3d()) return;
  whenIdle(signal, () => {
    import('./hero3d').then((m) => { if (!signal.aborted) m.mount(canvas, signal); }).catch(() => {});
  });
}
function blocks3d(signal: AbortSignal) {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-blocks3d]');
  // The résumé is a document to read and print, so it stays plain.
  if (!canvas || !allow3d() || /\/resume\/?$/.test(location.pathname)) return;
  whenIdle(signal, () => {
    import('./blocks3d').then((m) => { if (!signal.aborted) m.mount(canvas, signal); }).catch(() => {});
  });
}

/* ---------- Step lists: end the connecting line at the last circle ---------- */
function flowLines(signal: AbortSignal) {
  document.querySelectorAll<HTMLElement>('[data-flow]').forEach((list) => {
    const items = list.querySelectorAll<HTMLElement>(':scope > li');
    const circle = items[items.length - 1]?.querySelector<HTMLElement>('span');
    if (!circle) return;
    const measure = () => {
      const l = list.getBoundingClientRect();
      const c = circle.getBoundingClientRect();
      if (l.height) list.style.setProperty('--flow-end', `${Math.round(l.bottom - (c.top + c.height / 2))}px`);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(list);
    signal.addEventListener('abort', () => watch.disconnect());
  });
}

/* ---------- Shipment journey on the logistics card ---------- */
function journey(signal: AbortSignal) {
  document.querySelectorAll<HTMLElement>('[data-journey]').forEach((root) => {
    const steps = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];
    if (!steps.length) return;
    let current = Math.max(0, steps.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
    const show = (i: number) => {
      current = i;
      steps.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
      panels.forEach((p, n) => p.toggleAttribute('data-active', n === i));
    };
    // Walks through the steps on its own while on screen, and stops for good once someone picks a step.
    let auto = !reduceMotion();
    let inView = false;
    let hover = false;
    let timer = 0;
    const sync = () => {
      window.clearInterval(timer);
      timer = 0;
      if (auto && inView && !hover) timer = window.setInterval(() => show((current + 1) % steps.length), 2800);
    };
    steps.forEach((b, i) =>
      b.addEventListener('click', () => { auto = false; sync(); show(i); }, { signal }),
    );
    root.addEventListener('pointerenter', () => { hover = true; sync(); }, { signal });
    root.addEventListener('pointerleave', () => { hover = false; sync(); }, { signal });
    root.addEventListener('focusin', () => { auto = false; sync(); }, { signal });
    const watch = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.6 });
    watch.observe(root);
    signal.addEventListener('abort', () => { window.clearInterval(timer); watch.disconnect(); });
  });
}

/* ---------- More-work filter ---------- */
function archiveFilter(signal: AbortSignal) {
  const root = document.querySelector<HTMLElement>('[data-archive]');
  if (!root) return;
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-filter]');
  buttons.forEach((b) =>
    b.addEventListener(
      'click',
      () => {
        const f = b.dataset.filter;
        buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        root.querySelectorAll<HTMLElement>('[data-tile]').forEach((t) => {
          t.hidden = f !== 'all' && t.dataset.tile !== f;
        });
      },
      { signal },
    ),
  );
}

export function initPage() {
  pageAbort?.abort();
  pageAbort = new AbortController();
  const { signal } = pageAbort;
  const p = palette();

  // Show the right shortcut label for the platform.
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  document.querySelectorAll('[data-kbd]').forEach((k) => (k.textContent = mac ? '⌘K' : 'Ctrl K'));

  document.querySelectorAll<HTMLElement>('[data-open-palette]').forEach((b) => b.addEventListener('click', p.open, { signal }));
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((b) => b.addEventListener('click', toggleTheme, { signal }));
  document.querySelectorAll<HTMLElement>('[data-copy-email]').forEach((b) =>
    b.addEventListener('click', (e) => { e.preventDefault(); copyEmail(); }, { signal }),
  );

  reveal(signal);
  stuckNav(signal);
  spotlight(signal);
  heroParallax(signal);
  archiveFilter(signal);
  systemMap(signal);
  skills(signal);
  magnetic(signal);
  heroGlow(signal);
  hero3d(signal);
  blocks3d(signal);
  journey(signal);
  flowLines(signal);

  if (!globalBound) {
    globalBound = true;
    document.addEventListener('keydown', (e) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        palette().open();
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        palette().open();
      }
    });
    // Follow the system theme while the visitor has not picked one.
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!store('theme')) document.documentElement.dataset.theme = e.matches ? 'dark' : 'light';
    });
  }
}
