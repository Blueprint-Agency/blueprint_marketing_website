"use client";

import { useEffect, useRef } from "react";
import { arrive, Brush, calm, clamp, ease, loop, pen, rnd } from "./dots";

/** One dot on the results charts is 22 units of a 550 wide drawing. */
const CELL = 22;
const SPENT = [238, 106, 60];
const WAS = [152, 168, 196];
const BACK = [92, 141, 232];

/**
 * A result. The first time it is read, each orange dot of ad spend splits into
 * the blue dots it brought back. The drawings underneath are the real charts;
 * this only plays the step between them. `visits` is the same drawing for Google
 * visits: the first month's grow into the last month's.
 */
export default function Money({ spent, back, visits, children }: { spent: number; back: number; visits?: boolean; children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!,
      cv = canvas.current!;
    if (calm() || !cv.getContext("2d")) return;
    const [a, b] = el.querySelectorAll<SVGElement>(".hp-dots"),
      brush = new Brush(),
      from = visits ? WAS : SPENT,
      each = back / spent;
    let t0 = -1;
    const at = (box: DOMRect, own: DOMRect, i: number) => {
      const z = box.width / (25 * CELL);
      return [
        box.left - own.left + ((i % 25) + 0.5) * CELL * z,
        box.top - own.top + (Math.floor(i / 25) + 0.5) * CELL * z,
      ];
    };
    const run = loop(el, (time) => {
      const p = pen(cv);
      if (!p) return false;
      if (t0 < 0) t0 = time;
      const t = time - t0,
        own = cv.getBoundingClientRect(),
        A = a.getBoundingClientRect(),
        B = b.getBoundingClientRect(),
        r = (7 * B.width) / (25 * CELL);
      let landed = 0;
      for (let i = 0; i < back; i++) {
        const parent = Math.min(spent - 1, Math.floor(i / each)),
          leave = 0.15 + (parent / spent) * 1.5 + rnd(i, 2) * 0.35,
          k = (t - leave) / 0.95;
        if (k <= 0) continue;
        if (k >= 1) landed++;
        const s = at(A, own, parent),
          d = at(B, own, i),
          e = ease(k),
          mix = clamp((k - 0.25) / 0.5),
          tone = Math.round(mix * 12) / 12;
        brush.dot(
          `rgb(${from.map((c, j) => Math.round(c + (BACK[j] - c) * tone)).join()})`,
          s[0] + (d[0] - s[0]) * e,
          s[1] + (d[1] - s[1]) * e - Math.sin(clamp(k) * 3.14) * 16 * (0.4 + rnd(i, 4)),
          r * (0.55 + 0.45 * e),
        );
      }
      if (landed === back) {
        delete el.dataset.dots;
        p.g.clearRect(0, 0, p.w, p.h);
        return false;
      }
      brush.fill(p.g);
      return true;
    });
    // Hold the blue dots back only once the chart is about to be read
    const first = arrive(b, 0.01, () => (el.dataset.dots = "run"));
    const then = arrive(b, 0.6, run.wake);
    return () => {
      first();
      then();
      run.stop();
      delete el.dataset.dots;
    };
  }, [spent, back, visits]);

  return (
    <article ref={root} className="hp-live">
      {children}
      <canvas ref={canvas} aria-hidden="true" />
    </article>
  );
}
