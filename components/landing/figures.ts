/**
 * The four drawings beside "How we work", as dots: a message, a plan, the thing
 * built, and a report. The plan and the building are the ones on /our-brand
 * (ROOMS), and the report is a real one, so nothing here is made up.
 * Worked out the same way on the server and in the browser.
 */
import { REPORTS, ROOMS } from "@/lib/home";
import type { Dot } from "./dots";

export const BOX = { w: 280, h: 190 };
const tidy = (n: number) => Math.round(n * 10) / 10;

function message(): Dot[] {
  const out: Dot[] = [],
    g = 6.6,
    [x0, y0, w, h, r] = [46, 20, 185, 118, 32],
    middle = [3 + 20.5 * g, 3 + 11.5 * g]; // between dots, so the three holes come out round
  const inside = (x: number, y: number) => {
    const dx = Math.max(x0 + r - x, 0, x - (x0 + w - r)),
      dy = Math.max(y0 + r - y, 0, y - (y0 + h - r));
    const body = x >= x0 && x <= x0 + w && y >= y0 && y <= y0 + h && Math.hypot(dx, dy) <= r;
    const tail = y > y0 + h - 12 && y < y0 + h + 30 && x > x0 + 26 && x < x0 + 62 - (y - y0 - h) * 1.05;
    const typing = [-6, 0, 6].some((d) => Math.hypot(x - middle[0] - d * g, y - middle[1]) < 1.7 * g);
    return (body || tail) && !typing;
  };
  for (let y = 3; y < BOX.h; y += g) for (let x = 3; x < BOX.w; x += g) if (inside(x, y)) out.push({ x, y, c: 4 });
  return out;
}

type Solid = { x: number; y: number; z: number; c: number };

/** The brand page's camera, held still, then sized to the box. */
function shoot(all: Solid[], built: number): Dot[] {
  const tilt = ((62 - 30 * built) * Math.PI) / 180,
    turn = -0.42 + 0.95 * built,
    [c, n, sp, cp] = [Math.cos(turn), Math.sin(turn), Math.sin(tilt), Math.cos(tilt)],
    flat = all.map(({ x, y, z, c: colour }) => {
      const b = x * n + z * c,
        k = 1 / (1 - (b * cp + y * sp) * 0.032);
      return { x: (x * c - z * n) * k, y: (b * sp - y * cp) * k, c: colour };
    }),
    xs = flat.map((d) => d.x),
    ys = flat.map((d) => d.y),
    [l, r, t, m] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)],
    S = Math.min((BOX.w - 8) / (r - l), (BOX.h - 12) / (m - t));
  return flat.map((d) => ({
    x: BOX.w / 2 + (d.x - (l + r) / 2) * S,
    y: BOX.h / 2 + (d.y - (t + m) / 2) * S,
    c: d.c,
  }));
}

function edge(x0: number, x1: number, z0: number, z1: number, gap: number) {
  const out: [number, number][] = [],
    side = (ax: number, az: number, bx: number, bz: number) => {
      const n = Math.round(Math.hypot(bx - ax, bz - az) / gap);
      for (let i = 0; i < n; i++) out.push([ax + ((bx - ax) * i) / n, az + ((bz - az) * i) / n]);
    };
  side(x0, z0, x1, z0);
  side(x1, z0, x1, z1);
  side(x1, z1, x0, z1);
  side(x0, z1, x0, z0);
  return out;
}

const plot = (gap: number): Solid[] => edge(-5.8, 5.8, -4.8, 4.8, gap).map(([x, z]) => ({ x, y: 0, z, c: 0 }));

function plan(): Dot[] {
  const out = plot(0.36);
  for (const r of ROOMS) out.push(...edge(r.x0, r.x1, r.z0, r.z1, 0.25).map(([x, z]) => ({ x, y: 0, z, c: r.colour })));
  return shoot(out, 0);
}

const tall = (built: number) => built * 1.5;

/** Is there a room between this point and the camera? */
function hidden(p: Solid): boolean {
  const tilt = (32 * Math.PI) / 180,
    way = [Math.sin(0.53) * Math.cos(tilt), Math.sin(tilt), Math.cos(0.53) * Math.cos(tilt)],
    from = [p.x + way[0] * 0.02, p.y + way[1] * 0.02, p.z + way[2] * 0.02];
  return ROOMS.some((r) => {
    let near = 0,
      far = 99;
    [
      [r.x0, r.x1],
      [0, tall(r.built)],
      [r.z0, r.z1],
    ].forEach(([lo, hi], i) => {
      near = Math.max(near, (lo - from[i]) / way[i]);
      far = Math.min(far, (hi - from[i]) / way[i]);
    });
    return far - near > 0.01;
  });
}

function building(): Dot[] {
  const out = plot(0.3);
  for (const r of ROOMS) {
    const top = tall(r.built),
      floors = Math.round(top / 0.3),
      nx = Math.round((r.x1 - r.x0) / 0.19),
      nz = Math.round((r.z1 - r.z0) / 0.19);
    // The two walls that face the camera, floor by floor
    for (let f = 0; f < floors; f++) {
      const y = (top * f) / floors;
      for (let i = 0; i <= nx; i++) out.push({ x: r.x0 + ((r.x1 - r.x0) * i) / nx, y, z: r.z1, c: r.colour });
      for (let i = 0; i < nz; i++) out.push({ x: r.x1, y, z: r.z0 + ((r.z1 - r.z0) * i) / nz, c: r.colour });
    }
    out.push(...edge(r.x0, r.x1, r.z0, r.z1, 0.13).map(([x, z]) => ({ x, y: top, z, c: r.colour })));
  }
  return shoot(
    out.filter((p) => !hidden(p)),
    1,
  );
}

/** The family clinic's year in Search Console, one column of dots a week or so. */
function report(): Dot[] {
  const weeks = REPORTS[0].weeks,
    out: Dot[] = [],
    g = 6.6,
    cols = 34,
    x0 = (BOX.w - (cols - 1) * g) / 2,
    peak = Math.max(...weeks);
  for (let i = 0; i < cols; i++) {
    const v = weeks[Math.round((i / (cols - 1)) * (weeks.length - 1))] / peak,
      n = Math.max(1, Math.round(v * 20));
    for (let j = 0; j < n; j++) out.push({ x: x0 + i * g, y: 164 - j * g, c: 1 });
  }
  return out;
}

export const FIGURES = [message(), plan(), building(), report()].map((f) =>
  f.map((d) => ({ x: tidy(d.x), y: tidy(d.y), c: d.c })),
);
/** Radius of a dot in each drawing, in its own units. */
export const SIZE = [2.3, 1.45, 1.2, 2.3];

/** One path per colour: a zero-length line with a round end is a dot. */
export function paths(i: number) {
  const by = new Map<number, string>();
  for (const d of FIGURES[i]) by.set(d.c, `${by.get(d.c) ?? ""}M${d.x} ${d.y}h0`);
  return [...by];
}
