/**
 * The home page's particle engine.
 *
 * One sticky WebGL canvas holds every dot and one 2D canvas above it holds the
 * labels. Each scene is a function that says where all N dots should be; the
 * page's scroll position says which two scenes to blend. Nothing is ever
 * created or destroyed between sections, which is the whole idea: the person
 * scanned in the film is the same dot that ends up in the last letter.
 *
 * Scenes, in page order, matching the [data-scene] sections in Home.tsx:
 *   0 film and scan · 1 the street stands up · 2 client logos
 *   3 streams into the website · 4 plan · 5 building · 6 skyline
 *   7 report · 8 the name
 *
 * With prefers-reduced-motion there is no loop to follow: every scene is
 * drawn once, still, in its own section. Without WebGL it draws in 2D with a
 * third of the dots.
 */
import { DAY, HEX, KINDS, LANES, NIGHT, REPORTS, ROOMS, TAGS } from "@/lib/home";

export type Choice = { kind: number; lane: number; client: number };
export type Parts = {
  root: HTMLElement;
  probe: HTMLElement;
  film: HTMLVideoElement;
  gl: HTMLCanvasElement;
  pen: HTMLCanvasElement;
  sheet: HTMLElement;
  pale: HTMLElement;
  blue: HTMLElement;
  say: HTMLElement;
  shot: HTMLElement;
  logos: HTMLElement;
};

/** Seven numbers a dot: x, y, radius, red, green, blue, alpha. */
type Dots = Float32Array;
type Pen = CanvasRenderingContext2D;
type Point = [number, number, number];
type Field = { x: number; y: number; w: number; h: number; el: HTMLElement | null };
type Lens = { fw: number; fh: number; k: number; at: (u: number, v: number, h: number) => Point };
type Letters = { at: number[][]; n: number; g: number };
type Pin = {
  a: number;
  name: string;
  col: number;
  s: Point;
  hi: Point;
  lx: number;
  ly: number;
  tw: number;
  th: number;
  bw: number;
  bh: number;
  fs: number;
};
/** The film as a grid, 2 bits a cell, plus the people followed through it. */
type Crowd = {
  w: number;
  h: number;
  f: number;
  d: Uint8Array;
  mark: Uint8Array;
  tr: { s: number; n: number; p: number[] }[];
};

const FULL = 26000;
const SMALL = 9000;

export class Engine {
  private raf = 0;
  private dead = false;
  private mq: MediaQueryList;
  private font: string;
  private secs: HTMLElement[];
  private crowd: Crowd | null = null;
  private t0: number;
  private last: number;
  private mode = "";
  private live = true;
  private small = false;
  private readonly M = FULL;
  private N = FULL;
  private u: Dots;
  private v: Dots;
  private w: Dots;
  private q: Dots;
  private A = new Float32Array(FULL * 7);
  private B = new Float32Array(FULL * 7);
  private S = new Float32Array(FULL * 7);
  private O = new Float32Array(FULL * 7);
  private D = new Float32Array(FULL * 7);
  private prev = new Float32Array(FULL * 7);
  private mx = -1e4;
  private my = -1e4;
  private px = 0;
  private py = 0;
  private sp: number | undefined;
  private d0: number | undefined;
  private d3: number | undefined;
  private n = 0;
  private st = 1;
  private pick: string | undefined;
  private rk = "";
  private wait = 0;
  private seen = 0;
  private stage = 0;
  private hold = false;
  private ft: number | undefined;
  private drawn = 0;
  private drawn2 = "";
  private pal: number[][] = [];
  private wq = -1;
  private said = 0;
  private met = 0;
  private shown = 0;
  private bk = "";
  private bp: number[][] = [];
  private bg = 0;
  private lit: Record<number, number> = {};
  private la: Record<string, number> = {};
  private pins: Pin[] = [];
  private tagLow = 0;
  private gm = 0;
  private G = { x: new Float32Array(0), y: new Float32Array(0), z: new Float32Array(0), b: new Int8Array(0) };
  private mess = 0;
  private pk = "";
  private pc: number[][] = [];
  private gap = 0;
  private lk = "";
  private ls: Letters | null = null;
  private rl = "";
  private near = -1;
  private glow = [1, 0, 0, 0];
  private r0 = 0;
  private R: { g: WebGLRenderingContext; s: WebGLUniformLocation | null } | null | undefined;

  constructor(
    private el: Parts,
    private state: Choice,
    private onPlay: (playing: boolean) => void,
  ) {
    this.font = getComputedStyle(el.root).fontFamily;
    this.secs = [...el.root.querySelectorAll<HTMLElement>("[data-scene]")];
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647,
      arr = () => Float32Array.from({ length: FULL }, rnd);
    this.u = arr();
    this.v = arr();
    this.w = arr();
    this.q = arr();
    this.mq = matchMedia("(prefers-reduced-motion: reduce)");
    this.mq.addEventListener("change", this.sync);
    this.sync();
    addEventListener("pointermove", this.move, { passive: true });
    el.gl.addEventListener("webglcontextlost", this.lost);
    el.gl.addEventListener("webglcontextrestored", this.found);
    fetch("/home/crowd.json")
      .then((r) => r.json())
      .then((c: Omit<Crowd, "d" | "mark"> & { d: string }) => {
        const b = atob(c.d),
          d = new Uint8Array(b.length);
        for (let i = 0; i < b.length; i++) d[i] = b.charCodeAt(i);
        this.crowd = { ...c, d, mark: new Uint8Array(c.w * c.h) };
        this.drawn = 0;
      })
      .catch(() => {
        /* The film still plays; only its dots are missing. */
      });
    this.t0 = this.last = performance.now();
    const loop = (now: number) => {
      if (this.dead) return;
      this.frame(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  destroy() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.mq.removeEventListener("change", this.sync);
    removeEventListener("pointermove", this.move);
    this.el.gl.removeEventListener("webglcontextlost", this.lost);
    this.el.gl.removeEventListener("webglcontextrestored", this.found);
  }

  /** The visitor chose a business, channel, report or client. */
  choose(next: Choice) {
    this.state = next;
  }

  /** The channel under the pointer brightens before it is chosen. -1 for none. */
  aim(lane: number) {
    this.near = lane;
  }
  /** Which stream is at this point on the screen: 0 to 3, 4 for the website, -1 for none. */
  laneAt(x: number, y: number, el: HTMLElement): number {
    const r = el.getBoundingClientRect(),
      R = this.road({ x: r.left, y: r.top, w: r.width, h: r.height, el });
    if (Math.hypot(x - R.nx, y - R.ny) < R.nr + 8) return 4;
    const reach = r.height * 0.11;
    let best = -1,
      far = 1;
    for (let l = 0; l < 4; l++) {
      const half = Math.max(reach, Math.abs(R.at(l, 0, 0.5)[1] - R.at(l, 0, -0.5)[1]) / 2 + 6);
      for (let s = 0; s <= 1; s += 0.02) {
        const q = R.at(l, s, 0),
          d = Math.hypot((x - q[0]) / Math.max(half, 24), (y - q[1]) / half);
        if (d < far) {
          far = d;
          best = l;
        }
      }
    }
    return best;
  }

  play() {
    const v = this.el.film;
    v.muted = true;
    v.play()
      .then(() => this.onPlay(true))
      .catch(() => this.onPlay(false));
  }
  pause() {
    this.el.film.pause();
    this.onPlay(false);
  }

  private sync = () => {
    if (this.mq.matches) this.pause();
    else this.play();
  };
  private move = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    this.mx = e.clientX;
    this.my = e.clientY;
  };
  // Phones drop the context when a tab sleeps. Allow it back, then rebuild.
  private lost = (e: Event) => e.preventDefault();
  private found = () => {
    this.R = undefined;
    this.drawn = 0;
  };

  private c01(t: number): number {
    return t < 0 ? 0 : t > 1 ? 1 : t;
  }
  private ease(t: number): number {
    t = this.c01(t);
    return t * t * (3 - 2 * t);
  }

  // Fixed addresses for every dot in the building: outline of the plot, walls floor by floor, roofs
  private survey(M: number) {
    if (this.gm === M) return;
    this.gm = M;
    const G = (this.G = {
        x: new Float32Array(M),
        y: new Float32Array(M),
        z: new Float32Array(M),
        b: new Int8Array(M),
      }),
      A: number[][] = [];
    const ring = (x0: number, x1: number, z0: number, z1: number, n: number, y: number, b: number) => {
      const a = x1 - x0,
        c = z1 - z0,
        P = 2 * (a + c);
      for (let i = 0; i < n; i++) {
        let t = (i / n) * P,
          x: number,
          z: number;
        if (t < a) {
          x = x0 + t;
          z = z0;
        } else if ((t -= a) < c) {
          x = x1;
          z = z0 + t;
        } else if ((t -= c) < a) {
          x = x1 - t;
          z = z1;
        } else {
          x = x0;
          z = z1 - (t - a);
        }
        A.push([x, y, z, b]);
      }
    };
    ring(-5.8, 5.8, -4.8, 4.8, Math.round(M * 0.05), 0, -1);
    for (let x = 0; x <= 20; x++)
      for (let z = 0; z <= 16; z++) A.push([-5.8 + x * 0.58, 0, -4.8 + z * 0.6, -1]);
    const left = M - A.length;
    ROOMS.forEach(({ x0, x1, z0, z1, floors: fl, share }, b) => {
      const n = Math.floor(left * share),
        a = x1 - x0,
        c = z1 - z0,
        top = Math.round(n * 0.24),
        g = Math.sqrt((a * c) / top),
        nx = Math.max(2, Math.floor(a / g)),
        nz = Math.max(2, Math.floor(c / g)),
        per = Math.floor((n - nx * nz) / (fl + 1));
      for (let x = 0; x < nx; x++)
        for (let z = 0; z < nz; z++)
          A.push([x0 + ((x + 0.5) * a) / nx, 1.0001, z0 + ((z + 0.5) * c) / nz, b]);
      for (let y = 0; y <= fl; y++) ring(x0, x1, z0, z1, per, y / fl, b);
    });
    for (let i = 0; i < M; i++) {
      const q = A[(i * 7919) % M] || [0, 0, 0, -2];
      G.x[i] = q[0];
      G.y[i] = q[1];
      G.z[i] = q[2];
      G.b[i] = q[3];
    }
  }

  private frame(now: number) {
    const { root, gl: cv, pen } = this.el;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const calm = this.mq.matches,
      live = !calm,
      H = this.el.probe.offsetHeight,
      mode = live + "|" + H;
    if (mode !== this.mode) {
      this.mode = mode;
      this.live = live;
      this.sp = undefined;
      this.drawn = 0;
    }
    const W = root.clientWidth,
      st = this.state,
      t = now / 1000;
    this.small = W < 760;
    const secs = this.secs,
      box = secs.map((e) => e.getBoundingClientRect());
    if (!live) {
      const key = [st.kind, st.lane, st.client, this.near, W, !!this.crowd].join();
      if (key === this.drawn2 && this.drawn && now - this.drawn < 1000) return;
      this.drawn2 = key;
      this.drawn = now;
      return this.still(secs, box, W, H, root, 3);
    }
    // Position in the story, as one number: 2.5 is half-way from scene 2 to scene 3
    let at = 0;
    for (let i = 0; i < box.length; i++) if (box[i].top <= 0.5) at = i;
    const T = at + 1 < box.length ? this.c01((H - box[at + 1].top) / H) : 0,
      goal = at + T,
      k = 1 - Math.exp(-dt * 9);
    if (this.sp === undefined || Math.abs(goal - this.sp) > 1.6) this.sp = goal;
    else this.sp += (goal - this.sp) * k;
    if (Math.abs(goal - this.sp) < 0.0015) this.sp = goal;
    const dwell = (i: number) => (box[i].height > H + 2 ? this.c01(-box[i].top / (box[i].height - H)) : 0);
    this.d0 = this.d0 === undefined ? dwell(0) : this.d0 + (dwell(0) - this.d0) * k;
    this.d3 = this.d3 === undefined ? dwell(4) : this.d3 + (dwell(4) - this.d3) * k;
    this.low(secs[1]);
    const tx = this.mx > -1e3 ? this.mx / W - 0.5 : 0,
      ty = this.my > -1e3 ? this.my / H - 0.5 : 0;
    this.px += (tx - this.px) * k * 0.5;
    this.py += (ty - this.py) * k * 0.5;
    const i0 = Math.min(box.length - 1, Math.floor(this.sp)),
      e = this.ease((this.sp - i0 - 0.08) / 0.84),
      n = (this.n = this.ease((this.sp - 6.42) / 0.24));
    root.style.backgroundColor = `rgb(${[238, 241, 243].map((c, i) => Math.round(c + ([11, 15, 23][i] - c) * n))})`;
    this.shade(n);
    secs.forEach((el, i) => {
      const o =
        i < at
          ? 0
          : i === at
            ? 1 - this.c01((T - 0.06) / (i ? 0.4 : 0.22))
            : i === at + 1
              ? this.c01((T - 0.5) / 0.35)
              : 0;
      el.querySelectorAll<HTMLElement>(".say").forEach((q) => {
        q.style.opacity = String(o);
      });
    });
    // The promise lights up by itself once it arrives. Tied to scroll it could
    // be left half lit wherever a swipe happened to stop.
    if (this.sp < 0.4) this.said = 0;
    else if (this.sp > 0.72) this.said = Math.min(1, this.said + dt / 1.2);
    this.words(this.said);
    // Real logos take over from the dots, and hand back as the scene leaves
    if (this.sp < 1.3) this.met = 0;
    else if (this.sp > 1.85) this.met = Math.min(1, this.met + dt / 0.9);
    this.shown =
      this.ease((this.met - 0.3) / 0.7) *
      this.c01((this.sp - 1.75) / 0.1) *
      (1 - this.c01((this.sp - 2.04) / 0.16));
    this.el.logos.style.opacity = String(this.shown);
    // Real report takes over from the dots
    const key = st.client + "|" + W,
      sc = root.querySelector(".swipe")!;
    if (key !== this.rk) {
      this.rk = key;
      this.wait = 0;
      sc.scrollLeft = sc.scrollWidth;
    }
    // On a phone the chart starts below the fold: the dots wait there to be seen
    if (this.sp > 6.8 && this.sp < 7.6 && sc.getBoundingClientRect().top < H * 0.72) this.wait += dt;
    this.seen = this.ease((this.wait - 1.5) / 0.8);
    this.el.shot.style.opacity = String(this.seen);

    const dpr = Math.min(2, devicePixelRatio || 1),
      N = (this.N = this.small ? 9000 : this.M),
      g = this.sheetOf(pen, W, H, dpr);
    const X = this.scan(now, W, this.d0);
    this.hold = this.sp > 1.02;
    const f = (i: number) => this.anchor(secs[i], H, W, !(i === 2 || i === 3 || i > 6));
    const fill = (o: Dots, i: number, p: number) => this.scene(o, N, i, p, f(i), t, W, H, X);
    let out: Dots;
    const fam = i0 === 0 ? 0 : i0 === 4 || i0 === 5 ? 4 : -1;
    if (fam === 0) {
      fill(this.A, 0, e);
      out = this.A;
    } else if (fam === 4) {
      this.stage = i0 - 4 + e;
      fill(this.A, 4, this.stage);
      out = this.A;
    } else {
      this.stage = i0 < 4 ? 0 : 2;
      fill(this.A, i0, i0 === 1 ? 1 : this.stage);
      out = this.A;
      if (e > 0 && i0 + 1 < box.length) {
        fill(this.B, i0 + 1, this.stage);
        this.blend(this.O, this.A, this.B, N, e, W, H);
        out = this.O;
      }
    }
    // Changing a choice re-routes the crowd instead of redrawing it
    const pick = [st.kind, st.lane, st.client].join();
    if (this.pick !== undefined && pick !== this.pick) {
      this.S.set(this.prev);
      this.st = 0;
    }
    this.pick = pick;
    if (this.st < 1) {
      this.st = Math.min(1, this.st + dt / 0.9);
      const D = this.D;
      this.blend(D, this.S, out, N, this.ease(this.st), 0, 0);
      out = D;
    }
    this.prev.set(out);
    if (this.sp < 6.6 || this.sp > 7.7) this.push(out, N);
    this.paint(cv, out, N, W, H, dpr, null, true);
    this.notes(g, i0, e, f, t, W, H, X);
  }

  // A still version of every scene, for the overview and for people who switch motion off
  private still(secs: HTMLElement[], box: DOMRect[], W: number, H: number, root: HTMLElement, t: number) {
    const cv = this.el.gl,
      pen = this.el.pen,
      r = root.getBoundingClientRect(),
      N = (this.N = this.small ? 5000 : 14000);
    this.px = this.py = 0;
    this.seen = this.shown = 1;
    this.el.logos.style.opacity = "1";
    this.el.shot.style.opacity = "1";
    this.words(1);
    this.d3 = 1;
    this.hold = false;
    root.style.backgroundColor = "#EEF1F3";
    root.querySelectorAll<HTMLElement>(".say").forEach((q) => {
      q.style.opacity = "1";
    });
    this.low(secs[1]);
    const g = this.sheetOf(pen, W, r.height, 1),
      X = this.scan(null, W, 0);
    secs.forEach((el, i) => {
      const b = box[i],
        y = b.top - r.top;
      this.shade(i > 6 ? 1 : 0);
      this.n = i > 6 ? 1 : 0;
      this.stage = this.c01((i - 4) / 2) * 2;
      const f = this.anchor(el, H, W, true),
        p = i === 1 ? 1 : i === 0 ? 0 : this.stage;
      this.scene(this.A, N, i, p, f, t, W, H, X);
      for (let q = 0; q < N; q++) {
        this.A[q * 7 + 1] += y;
      }
      this.paint(cv, this.A, N, W, r.height, 1, [0, r.height - y - b.height, W, b.height], i === 0);
      g.save();
      g.beginPath();
      g.rect(0, y, W, b.height);
      g.clip();
      g.translate(0, y);
      this.notes(g, i, i === 0 ? 0 : 0, () => f, t, W, H, X);
      g.restore();
    });
  }

  // Where a scene draws. Pinned scenes ignore the scroll offset; the rest follow their element.
  private anchor(sec: HTMLElement, H: number, W: number, pin: boolean): Field {
    const el = sec.querySelector<HTMLElement>("[data-field]");
    if (!el) return { x: 0, y: 0, w: W, h: H, el };
    const r = el.getBoundingClientRect(),
      s = pin ? (el.closest(".stage") || sec).getBoundingClientRect().top : 0;
    return { x: r.left, y: r.top - s, w: r.width, h: r.height, el };
  }
  private low(s: HTMLElement) {
    this.tagLow =
      s.querySelector(".key")!.getBoundingClientRect().bottom -
      s.querySelector(".stage")!.getBoundingClientRect().top +
      12;
  }
  private shade(n: number) {
    this.pal = DAY.map((c, i) => c.map((v, j) => (v + (NIGHT[i][j] - v) * n) / 255));
  }
  private put(o: Dots, i: number, x: number, y: number, r: number, c: number, a: number) {
    const k = i * 7,
      p = this.pal[c];
    o[k] = x;
    o[k + 1] = y;
    o[k + 2] = r;
    o[k + 3] = p[0];
    o[k + 4] = p[1];
    o[k + 5] = p[2];
    o[k + 6] = a;
  }
  private blend(o: Dots, a: Dots, b: Dots, N: number, e: number, W: number, H: number) {
    const wide = W ? 0.45 : 0.3;
    for (let i = 0; i < N; i++) {
      const m = this.ease(e * (1 + wide) - this.w[i] * wide),
        k = i * 7,
        z = Math.sin(m * 3.1416),
        sw = W ? (this.v[i] - 0.5) * W * 0.16 * z : 0;
      for (let j = 0; j < 7; j++) o[k + j] = a[k + j] + (b[k + j] - a[k + j]) * m;
      o[k] += sw;
      o[k + 1] += W ? (this.u[i] - 0.5) * H * 0.2 * z : 0;
      if (W) o[k + 2] = Math.max(o[k + 2], z * 1.1 * (this.q[i] < 0.6 ? 1 : 0));
    }
  }
  private push(o: Dots, N: number) {
    if (this.mx < 0) return;
    // Gentler over the streams: there the pointer is choosing one, not playing
    const by = 34 * (1 - 0.88 * this.c01(1 - Math.abs((this.sp || 0) - 3) * 2.5)),
      R = 120;
    for (let i = 0; i < N; i++) {
      const k = i * 7,
        dx = o[k] - this.mx,
        dy = o[k + 1] - this.my,
        d = dx * dx + dy * dy;
      if (d < R * R && d > 1) {
        const l = Math.sqrt(d),
          f = 1 - l / R;
        o[k] += (dx / l) * f * f * by;
        o[k + 1] += (dy / l) * f * f * by;
      }
    }
  }
  private sheetOf(c: HTMLCanvasElement, w: number, h: number, dpr: number) {
    const cw = Math.round(w * dpr),
      ch = Math.round(h * dpr);
    if (c.width !== cw || c.height !== ch) {
      c.width = cw;
      c.height = ch;
      c.style.width = w + "px";
      c.style.height = h + "px";
    }
    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    return g;
  }

  private paint(
    c: HTMLCanvasElement,
    o: Dots,
    N: number,
    w: number,
    h: number,
    dpr: number,
    clip: [number, number, number, number] | null,
    clear: boolean,
  ) {
    const cw = Math.round(w * dpr),
      ch = Math.round(h * dpr);
    if (c.width !== cw || c.height !== ch) {
      c.width = cw;
      c.height = ch;
      c.style.width = w + "px";
      c.style.height = h + "px";
    }
    if (this.R === undefined) {
      const g = c.getContext("webgl", { alpha: true, antialias: false, preserveDrawingBuffer: false });
      this.R = null;
      if (g) {
        const sh = (k: number, s: string) => {
            const q = g.createShader(k)!;
            g.shaderSource(q, s);
            g.compileShader(q);
            return q;
          },
          p = g.createProgram();
        g.attachShader(
          p,
          sh(
            g.VERTEX_SHADER,
            "attribute vec3 p;attribute vec4 c;uniform vec3 s;varying vec4 k;varying float z;void main(){gl_Position=vec4(p.x/s.x*2.-1.,1.-p.y/s.y*2.,0.,p.z<.2?0.:1.);z=max(p.z,.5)*2.*s.z+1.;gl_PointSize=z;k=c;}",
          ),
        );
        g.attachShader(
          p,
          sh(
            g.FRAGMENT_SHADER,
            "precision mediump float;varying vec4 k;varying float z;void main(){float d=length(gl_PointCoord-.5)*z;float a=clamp(z*.5-d,0.,1.)*k.a;gl_FragColor=vec4(k.rgb*a,a);}",
          ),
        );
        g.linkProgram(p);
        if (g.getProgramParameter(p, g.LINK_STATUS)) {
          g.useProgram(p);
          g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
          g.bufferData(g.ARRAY_BUFFER, this.M * 28, g.DYNAMIC_DRAW);
          const a = g.getAttribLocation(p, "p"),
            b = g.getAttribLocation(p, "c");
          g.enableVertexAttribArray(a);
          g.enableVertexAttribArray(b);
          g.vertexAttribPointer(a, 3, g.FLOAT, false, 28, 0);
          g.vertexAttribPointer(b, 4, g.FLOAT, false, 28, 12);
          g.enable(g.BLEND);
          g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
          this.R = { g, s: g.getUniformLocation(p, "s") };
        }
      }
    }
    if (this.R) {
      const g = this.R.g;
      g.viewport(0, 0, cw, ch);
      g.disable(g.SCISSOR_TEST);
      if (clear) {
        g.clearColor(0, 0, 0, 0);
        g.clear(g.COLOR_BUFFER_BIT);
      }
      if (clip) {
        g.enable(g.SCISSOR_TEST);
        {
          const [x, y, cw2, ch2] = clip.map((v) => Math.round(v * dpr));
          g.scissor(x, y, cw2, ch2);
        }
      }
      g.uniform3f(this.R.s, w, h, dpr);
      g.bufferSubData(g.ARRAY_BUFFER, 0, o.subarray(0, N * 7));
      g.drawArrays(g.POINTS, 0, N);
      return;
    }
    const g = c.getContext("2d");
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (clear) g.clearRect(0, 0, w, h);
    for (let i = 0; i < N; i += 3) {
      const k = i * 7,
        r = o[k + 2];
      if (r < 0.2) continue;
      g.fillStyle = `rgba(${(o[k + 3] * 255) | 0},${(o[k + 4] * 255) | 0},${(o[k + 5] * 255) | 0},${o[k + 6]})`;
      g.fillRect(o[k] - r, o[k + 1] - r, r * 2, r * 2);
    }
  }

  private scan(now: number | null, W: number, p: number) {
    const intro = now === null ? 0.56 : 0.44 * this.ease((now - this.t0 - 900) / 2200),
      e = intro + (1 - intro) * this.ease(p / 0.85),
      X = W * e;
    this.el.blue.style.clipPath = "inset(0 " + (W - X) + "px 0 0)";
    this.el.pale.style.clipPath = "inset(0 0 0 " + X + "px)";
    this.el.sheet.style.width = X + "px";
    return X;
  }
  private words(q: number) {
    if (q === this.wq || !this.el.say) return;
    this.wq = q;
    const ws = this.el.say.children,
      n = ws.length;
    for (let i = 0; i < n; i++)
      (ws[i] as HTMLElement).style.opacity = String(this.c01(Math.max(0.14, (q * (n + 2) - i) / 2)));
  }

  private scene(
    o: Dots,
    N: number,
    i: number,
    p: number,
    f: Field,
    t: number,
    W: number,
    H: number,
    X: number,
  ): void {
    if (i < 2) return this.people(o, N, p, W, H, i === 0 && p < 0.02 ? X : W + 60);
    if (i === 2) return this.clients(o, N, f);
    if (i === 3) return this.rivers(o, N, f, t);
    if (i < 7) return this.building(o, N, f, p, t);
    if (i === 7) return this.report(o, N, f);
    return this.name(o, N, f, t);
  }

  // The filmed street, first from above, then tipped back until people stand up from it
  private lens(p: number, W: number, H: number): Lens {
    const k = Math.max(W / 16, H / 9),
      th = p * 1.12,
      cs = Math.cos(th),
      sn = Math.sin(th),
      D = H * 1.25,
      zoom = 1 + p * 0.75,
      cx = W / 2,
      cy = H / 2,
      fw = 16 * k,
      fh = 9 * k,
      oy = (H - fh) * 0.6;
    const yaw = this.px * 0.22 * p,
      cw = Math.cos(yaw),
      sw = Math.sin(yaw);
    return {
      fw,
      fh,
      k,
      at: (u: number, v: number, h: number) => {
        const x0 = (u - 0.5) * fw * zoom,
          y0 = (oy + v * fh - cy) * zoom,
          x = x0 * cw - y0 * sw,
          y = x0 * sw + y0 * cw,
          d = y * sn + h * cs * p,
          s = D / Math.max(80, D - d);
        return [cx + x * s, cy + p * H * 0.2 + (y * cs - h * sn) * s, s];
      },
    };
  }
  private people(o: Dots, N: number, p: number, W: number, H: number, X: number): void {
    const d = this.crowd,
      v = this.el.film;
    let n = 0;
    if (d) {
      if (!this.hold || this.ft === undefined) this.ft = ((((v && v.currentTime) || 0) / 12) * d.f) % d.f;
      const f = this.ft,
        f0 = f | 0,
        f1 = (f0 + 1) % d.f,
        m = f - f0,
        L = this.lens(p, W, H),
        cell = L.fw / d.w,
        sz = d.w * d.h,
        top = this.el.blue.querySelector("h1")!.offsetTop,
        end = top + (H + 300 - top) * this.c01(p * 3),
        tl = p > 0.03 ? 1 : 0,
        seen = this.lit[tl],
        keep = N / Math.max(N, (seen || 0) * 1.03),
        step = cell * 1.5;
      this.walkers(d, f / d.f, L, p, X, W, H, top);
      let lit = 0;
      const x0 = p < 0.02 ? Math.max(0, Math.floor((0 - (W - L.fw) / 2) / cell)) : 0,
        x1 = p < 0.02 ? Math.min(d.w, Math.ceil((X - (W - L.fw) / 2) / cell)) : d.w;
      for (let y = 0; y < d.h; y++)
        for (let x = x0; x < x1; x++) {
          const i = y * d.w + x,
            q0 = f0 * sz + i,
            q1 = f1 * sz + i,
            z = ((d.d[q0 >> 2] >> ((q0 & 3) * 2)) & 3) * (1 - m) + ((d.d[q1 >> 2] >> ((q1 & 3) * 2)) & 3) * m;
          if (z < 0.5) continue;
          const mk = d.mark[i],
            lay = p > 0.03 ? Math.ceil(z) + (mk ? 2 : 0) : 1;
          lit += lay;
          if (keep < 1 && !mk && ((x * 7919 + y * 104729) % 997) / 997 > keep) continue;
          for (let h = 0; h < lay && n < N; h++) {
            const s = L.at((x + 0.5) / d.w, (y + 0.5) / d.h, h * step * p);
            if (s[0] < -8 || s[0] > X || s[1] > H + 10) continue;
            const fade = Math.min(1, (s[1] - 60) / 70, (end - s[1]) / 130),
              far = 1 - p + p * this.c01((s[2] - 0.5) / 0.3),
              r = cell * 0.47 * Math.sqrt(Math.min(3, z) / 3) * Math.max(0, fade) * (1 - 0.3 * p) * s[2];
            if (r > 0.3) this.put(o, n++, s[0], s[1], r, mk, (mk ? 1 : 0.86 - 0.32 * p) * far);
          }
        }
      this.lit[tl] = lit;
      if (seen === undefined && lit > N) return this.people(o, N, p, W, H, X);
    }
    for (; n < N; n++) this.put(o, n, this.u[n] * W, H * (0.5 + this.v[n] * 0.5), 0, 0, 0);
  }
  // Follow the tracked people; colour each one by where they came from
  private walkers(d: Crowd, t: number, L: Lens, p: number, X: number, W: number, H: number, top: number) {
    const small = W < 700,
      fs = small ? 13 : 15,
      used: number[][] = [],
      g = this.el.pen.getContext("2d")!,
      out: Pin[] = (this.pins = []);
    d.mark.fill(0);
    g.font = "600 " + fs + "px " + this.font;
    const low = this.tagLow;
    d.tr.forEach((q, i) => {
      for (let w = 0; w < 2; w++) {
        const k = (((((t - q.s) % 1) + 1) % 1) + w) * 240,
          id = i + "." + w,
          last = q.p.length / 2 - 1,
          j = Math.floor(k / 8);
        let show = k < q.n - 6 && k / 8 < last,
          u = 0,
          v = 0;
        if (k / 8 < last) {
          const m = k / 8 - j;
          u = q.p[j * 2] * (1 - m) + q.p[j * 2 + 2] * m;
          v = q.p[j * 2 + 1] * (1 - m) + q.p[j * 2 + 3] * m;
        } else show = false;
        const [name, col] = TAGS[i % TAGS.length],
          a0 = this.la[id] || 0;
        let s: Point = [0, 0, 1],
          hi: Point = [0, 0, 1];
        if (show || a0 > 0) {
          s = L.at(u, v, 0);
          hi = L.at(u, v, p * H * 0.13);
        }
        const tw = g.measureText(name).width + 16,
          th = fs + 12,
          bw = L.fw * 0.0125,
          bh = L.fh * 0.045,
          lx = p > 0.3 ? hi[0] - tw / 2 : s[0] + bw + 5,
          ly = p > 0.3 ? hi[1] - th : s[1] - bh - 2,
          floor = p > 0.3 ? H - 30 : top - 34,
          roof = p > 0.3 ? low : 84;
        if (
          show &&
          (s[0] > X - bw ||
            lx + tw > Math.min(X, W) - 4 ||
            lx < 10 ||
            ly < roof ||
            s[1] + bh * (p > 0.3 ? 0 : 1) > floor)
        )
          show = false;
        if (
          show &&
          used.some(
            (z) =>
              lx < z[0] + z[2] + 10 &&
              lx + tw + 10 > z[0] - (p > 0.3 ? 0 : bw * 2) &&
              Math.abs(ly - z[1]) < th + 10,
          )
        )
          show = false;
        if (show) used.push([lx, ly, tw]);
        const a = (this.la[id] = this.live ? this.c01(a0 + (show ? 0.07 : -0.14)) : show ? 1 : 0);
        if (a <= 0 || !u) continue;
        if (a > 0.5) {
          const cx = Math.round(u * d.w),
            cy = Math.round(v * d.h),
            rx = 4,
            ry = 7;
          for (let y = Math.max(0, cy - ry); y <= Math.min(d.h - 1, cy + ry); y++)
            for (let x = Math.max(0, cx - rx); x <= Math.min(d.w - 1, cx + rx); x++)
              d.mark[y * d.w + x] = col;
        }
        out.push({ a, name, col, s, hi, lx, ly, tw, th, bw, bh, fs });
      }
    });
  }

  private road(f: Field) {
    const small = this.small,
      mix = KINDS[this.state.kind].mix,
      nr = small ? 34 : Math.min(120, f.h * 0.24),
      nx = f.x + f.w - nr - (small ? 0 : 30),
      ny = f.y + f.h * 0.5,
      // clear of the buttons: .lane in home.css, plus a gap
      sx = f.x + (small ? 0 : Math.max(168, Math.min(212, f.w * 0.155)) + 18);
    return {
      mix,
      sx,
      nr,
      nx,
      ny,
      at: (l: number, s: number, v: number) => {
        const e = this.ease((s - 0.3) / 0.7),
          y0 = f.y + (f.h * (l + (small ? 0.74 : 0.5))) / 4,
          th = Math.max(0.1, mix[l]) * f.h * (small ? 0.27 : 0.42);
        return [sx + s * (nx - nr * 0.8 - sx), y0 + (ny - y0) * e + v * th * (1 - 0.5 * e)];
      },
    };
  }
  private rivers(o: Dots, N: number, f: Field, t: number) {
    const R = this.road(f),
      sel = this.state.lane,
      small = this.small,
      core = Math.round(N * 0.2),
      cum: number[] = [];
    R.mix.reduce((a, m, i) => (cum[i] = a + m), 0);
    const lane = (z: number) => {
        let l = 0;
        while (l < 3 && z > cum[l]) l++;
        return l;
      },
      ry = t * 0.25 + this.px,
      cr = Math.cos(ry),
      sr = Math.sin(ry),
      glow = this.glow;
    for (let l = 0; l < 4; l++) {
      const to = sel === 4 || sel === l ? 1 : this.near === l || this.near === 4 ? 0.55 : 0;
      glow[l] = this.live ? glow[l] + (to - glow[l]) * 0.16 : to;
    }
    for (let i = 0; i < N; i++) {
      if (i < core) {
        // the website: a globe made of everyone who arrived, in the colours they arrived in
        const y = 1 - (2 * (i + 0.5)) / core,
          r = Math.sqrt(1 - y * y),
          a = i * 2.39996,
          x = Math.cos(a) * r,
          z = Math.sin(a) * r,
          x1 = x * cr - z * sr,
          z1 = x * sr + z * cr,
          l = lane(this.q[i]);
        this.put(
          o,
          i,
          R.nx + x1 * R.nr,
          R.ny + y * R.nr,
          (small ? 1 : 1.75) * (1 + 0.35 * z1),
          l + 1,
          0.12 + 0.23 * glow[l] + (0.22 + 0.38 * glow[l]) * this.c01(z1 + 0.5),
        );
        continue;
      }
      const l = lane(this.q[i]),
        s = (this.u[i] + t * (0.035 + this.w[i] * 0.02)) % 1,
        a = this.v[i] * 6.2832 + s * 5 + t * 0.35 + l,
        rad = 0.5 * Math.sqrt(0.25 + 0.75 * this.w[i]),
        z = Math.cos(a),
        q = R.at(l, s, Math.sin(a) * rad);
      this.put(
        o,
        i,
        q[0],
        q[1],
        (small ? 0.95 : 1.45) * (1 + 0.4 * z) * Math.min(1, s * 12, (1 - s) * 14),
        l + 1,
        0.2 + 0.3 * glow[l] + (0.1 + 0.3 * glow[l]) * z,
      );
    }
  }

  // stage 0 plan, 1 built, 2 skyline
  private view(f: Field, s: number, t: number) {
    const s1 = this.ease(s),
      s2 = this.ease(s - 1),
      ph = (66 - 32 * s1 - 17 * s2) * 0.01745,
      ps = -0.42 + 0.95 * s1 + 0.25 * s2 + this.px * 0.5 + (this.live ? Math.sin(t * 0.2) * 0.05 : 0),
      S = Math.min(f.w / (this.small ? 13.4 : 14.2), f.h / 10.5),
      cx = f.x + f.w * (this.small ? 0.5 : 0.48),
      cy = f.y + f.h * (0.5 + 0.08 * s1 + 0.2 * s2),
      c = Math.cos(ps),
      n = Math.sin(ps),
      sp = Math.sin(ph),
      cp = Math.cos(ph);
    const up = ROOMS.map(
      (r, i) =>
        r.built * s1 +
        (r.later - r.built) * (i === 4 ? this.ease((s - 1) / 0.45) : this.ease((s - 1.35) / 0.65)),
    );
    return {
      S,
      up,
      at: (x: number, y: number, z: number) => {
        const a = x * c - z * n,
          b = x * n + z * c,
          d = b * cp + y * sp,
          k = 1 / (1 - d * 0.032);
        return [cx + a * S * k, cy + (b * sp - y * cp) * S * k, k];
      },
    };
  }
  private building(o: Dots, N: number, f: Field, s: number, t: number) {
    this.survey(N);
    const G = this.G,
      V = this.view(f, s, t),
      mess = s < 1 ? 1 - this.ease((this.d3 ?? 0) / 0.8) : 0,
      r0 = (this.small ? 0.075 : 0.036) * V.S;
    this.mess = mess;
    for (let i = 0; i < N; i++) {
      const b = G.b[i];
      if (b < -1) {
        this.put(o, i, f.x + f.w / 2, f.y + f.h / 2, 0, 0, 0);
        continue;
      }
      let x = G.x[i],
        z = G.z[i],
        y = b < 0 ? 0 : G.y[i] * V.up[b];
      const m = mess > 0 ? this.ease(mess * 1.9 - ((x + 5.8) / 11.6) * 0.5 - this.q[i] * 0.4) : 0;
      if (m > 0) {
        x += ((this.u[i] - 0.5) * 6.4 + 0.7) * m + Math.sin(t * 0.7 + this.v[i] * 20) * 0.12 * m;
        z += (this.w[i] - 0.5) * 9 * m;
        y += this.v[i] * 2.4 * m;
      }
      const p = V.at(x, y, z),
        roof = b >= 0 && G.y[i] > 1;
      this.put(
        o,
        i,
        p[0],
        p[1],
        r0 * p[2] * (b < 0 ? 0.8 : 1),
        b < 0 ? 0 : ROOMS[b].colour,
        b < 0 ? 0.4 : (roof ? 0.95 : 0.62) * this.c01(0.62 + (p[2] - 0.85) * 1.6),
      );
    }
  }

  // Every client's logo, sampled from the real image so the two line up exactly
  private clients(o: Dots, N: number, f: Field) {
    const imgs = [...f.el!.querySelectorAll("img")],
      key = [
        Math.round(f.w),
        Math.round(f.h),
        N,
        imgs.filter((m) => m.complete && m.naturalWidth).length,
      ].join();
    if (key !== this.bk) {
      const c = document.createElement("canvas"),
        r = f.el!.getBoundingClientRect();
      c.width = Math.ceil(f.w);
      c.height = Math.ceil(f.h);
      const g = c.getContext("2d", { willReadFrequently: true })!;
      for (const m of imgs) {
        if (!m.complete || !m.naturalWidth) continue;
        const b = m.getBoundingClientRect();
        g.drawImage(m, b.left - r.left, b.top - r.top, b.width, b.height);
      }
      const d = g.getImageData(0, 0, c.width, c.height).data;
      let p = this.small ? 1.6 : 2;
      do {
        p += 0.2;
        this.bp = [];
        for (let y = p / 2; y < c.height; y += p)
          for (let x = p / 2; x < c.width; x += p)
            if (d[((y | 0) * c.width + (x | 0)) * 4 + 3] > 110) this.bp.push([x, y]);
      } while (this.bp.length > N * 0.97);
      // Shuffled, so the crowd arrives everywhere at once instead of row by row
      for (let i = this.bp.length - 1; i > 0; i--) {
        const j = (i * 7919 + 13) % (i + 1);
        [this.bp[i], this.bp[j]] = [this.bp[j], this.bp[i]];
      }
      this.bg = p;
      this.bk = key;
    }
    const L = this.bp,
      a = 1 - this.shown;
    for (let i = 0; i < N; i++) {
      if (i < L.length) this.put(o, i, f.x + L[i][0], f.y + L[i][1], this.bg * 0.46, 0, a);
      else this.put(o, i, f.x + this.u[i] * f.w, f.y + this.v[i] * f.h, 0, 0, 0);
    }
  }
  private report(o: Dots, N: number, f: Field) {
    const sc = f.el!.parentElement!.getBoundingClientRect(),
      left = sc.left,
      right = sc.right,
      small = this.small;
    let c: number[][],
      n = 0;
    const k = REPORTS[this.state.client],
      { w, base: y0, roof: y1, left: x0, right: xe, cut } = k.geo,
      top = k.top,
      z = f.w / w,
      X0 = x0 * z,
      PW = (xe - x0) * z,
      Y0 = f.y + (y0 - cut) * z,
      PH = (y0 - y1) * z,
      key = [this.state.client, Math.round(f.w), N].join();
    if (this.pk === key) c = this.pc;
    else {
      let g = small ? 4 : 5;
      do {
        g += 0.5;
        c = [];
        for (let x = g / 2; x < PW; x += g) {
          const X = X0 + x;
          if (X < f.w - sc.width || X > f.w) continue;
          const q = (x / PW) * k.weeks.length - 0.5,
            a = Math.max(0, Math.min(k.weeks.length - 1, Math.floor(q))),
            b = Math.min(k.weeks.length - 1, a + 1),
            m = Math.max(0, q - a),
            v = ((k.weeks[a] * (1 - m) + k.weeks[b] * m) / 7 / top) * PH;
          for (let y = g / 2; y < Math.max(v, g); y += g) c.push([X, y]);
        }
      } while (c.length > N);
      this.gap = g;
      this.pk = key;
      this.pc = c;
    }
    const r = this.gap * 0.36 * (1 - this.seen);
    for (; n < c.length; n++) {
      const x = f.x + c[n][0];
      this.put(o, n, x, Y0 - c[n][1], x < left || x > right ? 0 : r, 1, 1);
    }
    for (; n < N; n++)
      this.put(o, n, left + this.u[n] * sc.width, f.y + f.h * (0.4 + this.v[n] * 0.5), 0, 1, 0);
  }
  private name(o: Dots, N: number, f: Field, t: number) {
    const L = this.letters(f.w, f.h, Math.round(N * 0.92)),
      mv = this.live ? 1 : 0;
    for (let i = 0; i < N; i++) {
      if (i < L.n) {
        const [x, y] = L.at[i],
          z = Math.sin(x * 0.006 + t * 0.7) * Math.cos(y * 0.012 + t * 0.4) * mv,
          q = this.q[i];
        this.put(
          o,
          i,
          f.x + x + this.px * 26 * z,
          f.y + y + z * 5,
          L.g * (0.46 + 0.03 * z),
          q < 0.72 ? 0 : q < 0.84 ? 1 : q < 0.91 ? 2 : q < 0.96 ? 3 : 4,
          1,
        );
      } else
        this.put(
          o,
          i,
          f.x + ((this.u[i] + t * 0.006 * this.w[i]) % 1) * f.w,
          f.y + f.h * (this.v[i] * 1.5 - 0.25),
          1,
          1 + (i & 3),
          i % 9 ? 0 : 0.45,
        );
    }
  }
  private letters(w: number, h: number, N: number): Letters {
    const ready = document.fonts && document.fonts.check("600 40px " + this.font),
      key = Math.round(w) + "|" + N + "|" + ready;
    if (this.lk === key && this.ls) return this.ls;
    const c = document.createElement("canvas");
    c.width = Math.ceil(w);
    c.height = Math.ceil(h);
    const g = c.getContext("2d", { willReadFrequently: true })!,
      font = (s: number) => {
        g.font = "600 " + s + "px " + this.font;
        try {
          g.fontStretch = "expanded";
        } catch (e) {}
      };
    font(100);
    const fs = Math.min((100 * w * 0.985) / g.measureText("Blueprint").width, h * 0.98);
    font(fs);
    g.fillText("Blueprint", 0, h * 0.76);
    const d = g.getImageData(0, 0, c.width, c.height).data;
    let p = this.small ? 2.4 : 4.2,
      s: number[][];
    do {
      p += 0.2;
      s = [];
      for (let y = p / 2; y < h; y += p)
        for (let x = p / 2; x < w; x += p) if (d[((y | 0) * c.width + (x | 0)) * 4 + 3] > 120) s.push([x, y]);
    } while (s.length > N);
    for (let i = s.length - 1; i > 0; i--) {
      const j = (i * 7919 + 13) % (i + 1);
      [s[i], s[j]] = [s[j], s[i]];
    }
    this.lk = key;
    return (this.ls = { at: s, n: s.length, g: p });
  }

  // Labels, stalks and the scan line
  private tag(g: Pen, text: string, x: number, y: number, col: number, a: number, fs: number, stalk: number) {
    if (a <= 0.01) return;
    g.globalAlpha = a;
    g.font = "600 " + fs + "px " + this.font;
    g.textBaseline = "middle";
    const tw = g.measureText(text).width + 18,
      th = fs + 13,
      W = this.el.root.clientWidth,
      lx = Math.max(8, Math.min(W - tw - 8, x - tw / 2));
    g.fillStyle = HEX[col];
    if (stalk) g.fillRect(x - 0.75, y, 1.5, stalk);
    g.fillRect(lx, y - th, tw, th);
    g.fillStyle = "#fff";
    g.fillText(text, lx + 9, y - th / 2 + 1);
    g.globalAlpha = 1;
    return [lx, y - th, tw, th];
  }
  private notes(
    g: Pen,
    i: number,
    e: number,
    f: (i: number) => Field,
    t: number,
    W: number,
    H: number,
    X: number,
  ) {
    const fs = this.small ? 13 : 16;
    if (i < 2 && this.pins && (i === 0 || e < 0.25)) {
      const p = i === 0 ? e : 1,
        out = i === 0 ? 1 : 1 - e * 4;
      for (const q of this.pins) {
        g.globalAlpha = q.a * out;
        g.strokeStyle = g.fillStyle = HEX[q.col];
        g.lineWidth = 1.5;
        if (p <= 0.3) {
          g.beginPath();
          for (const [cx, cy] of [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ]) {
            const x = q.s[0],
              y = q.s[1];
            g.moveTo(x + cx * q.bw, y + cy * (q.bh - 6));
            g.lineTo(x + cx * q.bw, y + cy * q.bh);
            g.lineTo(x + cx * (q.bw - 6), y + cy * q.bh);
          }
          g.stroke();
        } else {
          g.fillRect(q.s[0] - 0.75, q.hi[1], 1.5, q.s[1] - q.hi[1]);
          g.beginPath();
          g.ellipse(q.s[0], q.s[1], 9 * q.s[2], 4 * q.s[2], 0, 0, 6.2832);
          g.stroke();
        }
        g.font = "600 " + q.fs + "px " + this.font;
        g.textBaseline = "middle";
        g.fillRect(q.lx, q.ly, q.tw, q.th);
        g.fillStyle = "#fff";
        g.fillText(q.name, q.lx + 8, q.ly + q.th / 2 + 1);
      }
      g.globalAlpha = 1;
      if (i === 0 && X < W - 1) {
        const w = g.createLinearGradient(X - 90, 0, X, 0);
        w.addColorStop(0, "rgba(29,74,148,0)");
        w.addColorStop(1, "rgba(29,74,148,.14)");
        g.fillStyle = w;
        g.fillRect(X - 90, 0, 90, H);
        g.fillStyle = "#1D4A94";
        g.fillRect(X - 1.5, 0, 3, H);
      }
    }
    if ((i === 3 && e < 0.2) || (i === 2 && e > 0.96)) this.ride(g, f(3), t, fs);
    const s = i === 4 ? e : i === 5 ? 1 + e : i === 6 ? 2 : i === 3 && e > 0.9 ? 0 : -1,
      gone = i === 6 ? 1 - e * 5 : i === 3 ? (e - 0.9) * 10 : 1;
    if (s < 0 || gone <= 0) return;
    const F = f(i === 3 ? 4 : i),
      V = this.view(F, s, t),
      m = this.mess,
      a0 = (1 - this.c01(s * 4)) * gone;
    if (a0 > 0) {
      const p = V.at(-3.9, 0, 0.3),
        q = V.at(3.9, 0, -2.5);
      this.tag(g, "Guesswork", p[0], p[1] - 40, 0, a0 * this.c01((m - 0.35) * 5), fs, 40);
      this.tag(g, "Google Ads", p[0], p[1] - 40, 2, a0 * this.c01((0.12 - m) * 9), fs, 40);
      this.tag(g, "Google SEO", q[0], q[1] - 40, 1, a0 * this.c01((0.3 - m) * 6), fs, 40);
    }
    const a1 = this.c01(1 - Math.abs(s - 1) * 3.2) * gone,
      a2 = gone;
    ROOMS.forEach((r, b) => {
      const p = V.at((r.x0 + r.x1) / 2, V.up[b], (r.z0 + r.z1) / 2),
        late = b === 4 ? this.c01((s - 1.35) * 5) : b === 5 ? this.c01((s - 1.8) * 6) : 0,
        len = (this.small ? [30, 12, 34, 8, 26, 44] : [54, 22, 62, 16, 44, 70])[b];
      if (a1 > 0) this.tag(g, r.name, p[0], p[1] - len, r.colour, a1 * (1 - late), fs, len);
      if (late > 0)
        this.tag(
          g,
          b === 4 ? "Ads first" : "SEO keeps growing",
          p[0],
          p[1] - 26,
          r.colour,
          a2 * late,
          fs,
          26,
        );
    });
  }
  // One person carries a label along the chosen route, so the stream reads as a journey
  private ride(g: Pen, f: Field, t: number, fs: number) {
    const lane = this.state.lane,
      K = KINDS[this.state.kind],
      L = LANES[lane],
      R = this.road(f),
      key = lane + "|" + this.state.kind;
    if (this.rl !== key) {
      this.rl = key;
      this.r0 = t;
    }
    const s = this.live ? ((t - this.r0) / 8.5) % 1.18 : 0.3,
      k = s < 0.45 ? 0 : s < 0.9 ? 1 : 2,
      q = R.at(lane === 4 ? 0 : lane, Math.min(s, 1), 0),
      a = this.c01(Math.min(s * 12, (1.18 - s) * 12, Math.abs(s - 0.45) * 40, Math.abs(s - 0.9) * 40)),
      col = lane === 4 ? 0 : lane + 1;
    if (k < 2) {
      g.globalAlpha = a;
      g.fillStyle = "#EEF1F3";
      g.beginPath();
      g.arc(q[0], q[1], fs * 0.55, 0, 6.2832);
      g.fill();
      g.fillStyle = HEX[col];
      g.beginPath();
      g.arc(q[0], q[1], fs * 0.38, 0, 6.2832);
      g.fill();
    }
    g.font = "600 " + fs + "px " + this.font;
    let text = k === 2 ? K.end : L.steps[k].replace("{ask}", K.ask);
    // Where the full label would run into its own button, the search says enough
    if (this.small && k === 0 && lane < 2 && g.measureText(text).width + 18 > f.w - 118) text = K.ask;
    const half = g.measureText(text).width / 2 + 9,
      x = Math.max(
        this.small ? f.x + half + (k === 0 ? 122 : 0) : R.sx + half,
        Math.min(f.x + f.w - half, k === 2 ? R.nx : q[0]),
      ),
      y = k === 2 ? R.ny - R.nr - 10 : q[1] - 16;
    this.tag(g, text, x, y, col, a, fs, 0);
  }
}
