/**
 * What every dot effect on the home page shares. Plain 2D canvas, no library.
 *
 * Each effect starts from words or drawings already in the page and only takes
 * them over while it can run: no script, no canvas or reduced motion leaves the
 * page complete. Nothing draws while it is off screen.
 */

/** 0 ink, then the four sources: Google SEO, Google Ads, Meta Ads, WhatsApp. */
export const DAY = ["#14171C", "#1D4A94", "#CF4019", "#7B4BC2", "#0E7A5A"];
export const NIGHT = ["#E2E8F2", "#7AA4F5", "#FF8058", "#B8A0FA", "#4CD0A4"];

export type Dot = { x: number; y: number; c: number };

export const clamp = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
export const ease = (t: number) => {
  const k = clamp(t);
  return k * k * (3 - 2 * k);
};
/** The same "random" number for the same dot every time, 0 to 1. */
export const rnd = (i: number, salt = 0) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** The share of customers each colour gets where it is only an illustration. */
export const source = (q: number) => (q < 0.4 ? 1 : q < 0.64 ? 2 : q < 0.82 ? 3 : 4);

export const calm = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(forced-colors: active)").matches;

/** Collects dots by colour, so a frame costs one fill per colour. */
export class Brush {
  private paths = new Map<string, Path2D>();
  dot(colour: string, x: number, y: number, r: number) {
    if (r < 0.15) return;
    let p = this.paths.get(colour);
    if (!p) this.paths.set(colour, (p = new Path2D()));
    p.moveTo(x + r, y);
    p.arc(x, y, r, 0, 6.2832);
  }
  fill(g: CanvasRenderingContext2D, alpha = 1) {
    g.globalAlpha = alpha;
    this.paths.forEach((p, colour) => {
      g.fillStyle = colour;
      g.fill(p);
    });
    g.globalAlpha = 1;
    this.paths.clear();
  }
}

/** Sizes the canvas to its box and returns a pen that works in CSS pixels. */
export function pen(cv: HTMLCanvasElement) {
  const g = cv.getContext("2d");
  if (!g) return null;
  const k = Math.min(2, devicePixelRatio || 1),
    w = cv.clientWidth,
    h = cv.clientHeight,
    W = Math.round(w * k),
    H = Math.round(h * k);
  if (cv.width !== W || cv.height !== H) {
    cv.width = W;
    cv.height = H;
  }
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, w, h);
  return { g, w, h };
}

/**
 * Runs `frame` once a display refresh while the element is on screen, and stops
 * when `frame` returns false. `wake` starts it again.
 */
export function loop(el: Element, frame: (seconds: number, step: number) => boolean) {
  let raf = 0,
    last = 0,
    time = 0,
    seen = false,
    want = false;
  const tick = (now: number) => {
    const step = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    time += step;
    want = frame(time, step);
    raf = want && seen ? requestAnimationFrame(tick) : 0;
    if (!raf) last = 0;
  };
  const wake = () => {
    want = true;
    if (!raf && seen) raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && want) wake();
  });
  io.observe(el);
  return {
    wake,
    stop: () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      raf = 0;
      seen = false;
    },
  };
}

/** Calls back once, the first time this much of the element is on screen. */
export function arrive(el: Element, share: number, then: () => void) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      then();
    },
    { threshold: share },
  );
  io.observe(el);
  return () => io.disconnect();
}

export type Mask = { x: number; y: number; w: number; h: number; ink: (x: number, y: number) => number };

/**
 * The shape of a word exactly where the browser drew it. `ink` says how solid a
 * point is, 0 to 1. Canvas cannot set Archivo to 116% wide in every browser, so
 * the word is drawn plain and stretched to the width it has on the page.
 */
export function mask(word: HTMLElement, within: HTMLElement): Mask {
  const a = word.getBoundingClientRect(),
    b = within.getBoundingClientRect(),
    css = getComputedStyle(word),
    size = parseFloat(css.fontSize),
    k = 2,
    cv = document.createElement("canvas"),
    text = word.textContent!.trim();
  cv.width = Math.ceil(a.width * k);
  cv.height = Math.ceil(a.height * k);
  const g = cv.getContext("2d", { willReadFrequently: true })!;
  g.font = `${css.fontWeight} ${size}px ${css.fontFamily}`;
  try {
    g.fontStretch = "semi-expanded";
  } catch {
    /* Older browsers: the stretch below covers it. */
  }
  const m = g.measureText(text),
    rise = m.fontBoundingBoxAscent,
    fall = m.fontBoundingBoxDescent;
  g.scale((a.width * k) / m.width, k);
  g.fillText(text, 0, (a.height - rise - fall) / 2 + rise);
  const W = cv.width,
    H = cv.height,
    px = g.getImageData(0, 0, W, H).data;
  return {
    x: a.left - b.left,
    y: a.top - b.top,
    w: a.width,
    h: a.height,
    ink: (x, y) => {
      const i = Math.round(x * k),
        j = Math.round(y * k);
      return i < 0 || j < 0 || i >= W || j >= H ? 0 : px[(j * W + i) * 4 + 3] / 255;
    },
  };
}

/** The word as an even grid of dots. */
export function grid(m: Mask, gap: number) {
  const out: [number, number][] = [];
  for (let y = gap / 2; y < m.h; y += gap)
    for (let x = gap / 2; x < m.w; x += gap) if (m.ink(x, y) > 0.5) out.push([m.x + x, m.y + y]);
  return out;
}
