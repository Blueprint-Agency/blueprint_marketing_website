"use client";

import { useEffect, useRef } from "react";
import { Brush, calm, clamp, DAY, ease, grid, loop, mask, type Mask, pen, rnd, source } from "./dots";

/**
 * The headline does what it says. "traffic" is people in the four source
 * colours, moving through the letters; they pour down and fill "revenue".
 * Then it rests. Scrolling or pointing at it gets the traffic moving again.
 *
 * On a service page the same thing happens to that page's own two words. `search`
 * is for SEO: everyone is searching (ink), and some of them find you (blue).
 */
type Props = { before: string; from: string; between: string; to: string; after?: string; search?: boolean };

export default function Headline({ before, from: start, between, to: end, after, search }: Props) {
  const root = useRef<HTMLHeadingElement>(null);
  const from = useRef<HTMLSpanElement>(null);
  const to = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const h = root.current!,
      cv = canvas.current!,
      still = calm(),
      brush = new Brush();
    if (matchMedia("(forced-colors: active)").matches || !cv.getContext("2d")) return;
    const who = search ? (q: number) => (q < 0.5 ? 1 : 0) : source;
    let T: Mask,
      gap = 3,
      seats: [number, number][] = [],
      origin: [number, number][] = [],
      road = 0,
      push = 0,
      t0 = -1,
      filled = still,
      width = 0,
      mx = -999,
      my = -999,
      dead = false;

    const measure = () => {
      width = h.clientWidth;
      const size = parseFloat(getComputedStyle(h).fontSize);
      gap = Math.max(1.9, size * 0.036);
      T = mask(from.current!, cv);
      seats = grid(mask(to.current!, cv), gap);
      origin = grid(T, gap);
    };

    /** Lanes of people. Each only shows where the word is. */
    const traffic = () => {
      const r = gap * (search ? 0.6 : 0.5),
        n = Math.ceil(T.w / gap);
      for (let row = 0, y = gap / 2; y < T.h; row++, y += gap) {
        const pace = 0.65 + rnd(row, 3) * 0.7,
          shift = road * pace;
        for (let i = 0; i < n; i++) {
          const x = (((i * gap + shift) % T.w) + T.w) % T.w,
            ink = T.ink(x, y);
          if (ink < 0.2) continue;
          let px = T.x + x,
            py = T.y + y;
          const dx = px - mx,
            dy = py - my,
            d = Math.hypot(dx, dy) || 1;
          if (d < 46) {
            const k = (1 - d / 46) ** 2 * 15;
            px += (dx / d) * k;
            py += (dy / d) * k;
          }
          brush.dot(DAY[who(rnd(i + row * 97, 1))], px, py, r * clamp((ink - 0.1) / 0.5));
        }
      }
    };

    /** The ones who become revenue: down from their letter, into their seat. */
    const pour = (t: number) => {
      let home = 0;
      for (let i = 0; i < seats.length; i++) {
        const leave = 0.35 + rnd(i, 5) * 1.5 + (seats[i][0] - T.x) * 0.0012,
          k = (t - leave) / (0.75 + rnd(i, 6) * 0.35);
        if (k <= 0) continue;
        if (k >= 1) home++;
        const a = origin[Math.floor(rnd(i, 7) * origin.length)] || seats[i],
          e = ease(k),
          drop = clamp(k) ** 2 * 0.65 + e * 0.35,
          x = a[0] + (seats[i][0] - a[0]) * e + Math.sin(k * 3.14) * (rnd(i, 8) - 0.5) * 60 * (1 - clamp(k)),
          y = a[1] + (seats[i][1] - a[1]) * drop;
        brush.dot(DAY[k > 0.93 ? 1 : who(rnd(i, 9))], x, y, gap * (0.5 + 0.2 * Math.sin(clamp(k) * 3.14)));
      }
      return home === seats.length;
    };

    const draw = (time: number, step: number) => {
      const p = pen(cv);
      if (!p) return false;
      if (h.clientWidth !== width) measure();
      if (t0 < 0) t0 = time;
      const t = time - t0,
        opening = still || filled ? 0 : 1;
      push *= Math.exp(-step * 1.6);
      const pace = still ? 0 : Math.max(opening * 34, push);
      road += pace * step;
      traffic();
      if (!filled && pour(t)) {
        filled = true;
        push = 34;
        h.dataset.dots = "done";
      }
      brush.fill(p.g);
      return !filled || pace > 0.6;
    };
    const run = loop(h, draw);

    const over = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const b = cv.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
      push = Math.max(push, 40);
      run.wake();
    };
    const out = () => {
      mx = my = -999;
      run.wake();
    };
    let sy = scrollY;
    const scrolled = () => {
      push = Math.min(150, push + Math.abs(scrollY - sy) * 0.9);
      sy = scrollY;
      run.wake();
    };
    const resized = new ResizeObserver(() => {
      if (h.clientWidth === width) return;
      measure();
      run.wake();
    });

    document.fonts.ready.then(() => {
      if (dead) return;
      measure();
      // On a slow connection the headline is already being read: leave it whole
      if (performance.now() > 4000) filled = true;
      h.dataset.dots = filled ? "done" : "run";
      run.wake();
      resized.observe(h);
      if (still) return;
      h.addEventListener("pointermove", over);
      h.addEventListener("pointerleave", out);
      addEventListener("scroll", scrolled, { passive: true });
    });
    return () => {
      dead = true;
      run.stop();
      resized.disconnect();
      h.removeEventListener("pointermove", over);
      h.removeEventListener("pointerleave", out);
      removeEventListener("scroll", scrolled);
      delete h.dataset.dots;
    };
  }, [search]);

  return (
    <h1 ref={root} className="hp-live">
      {before}{" "}
      <span ref={from} className="from">
        {start}
      </span>{" "}
      {between}{" "}
      <span ref={to} className="to">
        {end}
      </span>
      {after && ` ${after}`}
      <canvas ref={canvas} aria-hidden="true" />
    </h1>
  );
}
