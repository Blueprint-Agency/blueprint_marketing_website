"use client";

import { useEffect, useRef } from "react";
import { STEPS } from "@/lib/landing";
import { arrive, Brush, calm, clamp, DAY, ease, loop, pen, rnd } from "./dots";
import { BOX, FIGURES, paths, SIZE } from "./figures";

/**
 * Four steps, one set of dots. Each drawing is made from the one before it: the
 * message becomes a plan, the plan a building, the building a report.
 */
export default function Steps() {
  const root = useRef<HTMLOListElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ol = root.current!,
      cv = canvas.current!;
    if (calm() || !cv.getContext("2d")) return;
    const figs = [...ol.querySelectorAll<SVGElement>(".hp-fig")],
      due: (number | null)[] = figs.map(() => null),
      brush = new Brush();
    const here = new Set<number>();
    let last = -9;
    const run = loop(ol, (time) => {
      // Side by side they play in turn; stacked on a phone each waits to be seen
      [...here].sort().forEach((i) => (due[i] = last = Math.max(time, last + 0.7)));
      here.clear();
      const p = pen(cv);
      if (!p) return false;
      const own = cv.getBoundingClientRect(),
        box = figs.map((f) => f.getBoundingClientRect());
      let busy = false;
      due.forEach((t0, i) => {
        if (t0 === null || !figs[i].dataset.dots) return;
        const t = time - t0,
          z = box[i].width / BOX.w,
          before = FIGURES[i - 1],
          n = FIGURES[i].length;
        let home = 0;
        FIGURES[i].forEach((d, j) => {
          const k = (t - (j / n) * 0.55 - rnd(j, 11) * 0.3) / 0.95;
          if (k >= 1) home++;
          if (k <= 0) return;
          const e = ease(k),
            s = before?.[Math.floor(rnd(j, 12) * before.length)],
            zp = i ? box[i - 1].width / BOX.w : z,
            sx = s ? box[i - 1].left - own.left + s.x * zp : box[i].left - own.left + rnd(j, 13) * box[i].width,
            sy = s ? box[i - 1].top - own.top + s.y * zp : box[i].top - own.top + rnd(j, 14) * box[i].height,
            x = box[i].left - own.left + d.x * z,
            y = box[i].top - own.top + d.y * z;
          brush.dot(
            DAY[s && k < 0.55 ? s.c : d.c],
            sx + (x - sx) * e,
            sy + (y - sy) * e - Math.sin(clamp(k) * 3.14) * 34 * (rnd(j, 15) - 0.25),
            SIZE[i] * z * (s ? 1 : clamp(k * 3)),
          );
        });
        if (home === n) delete figs[i].dataset.dots;
        else busy = true;
      });
      if (busy) brush.fill(p.g);
      else p.g.clearRect(0, 0, p.w, p.h);
      return busy;
    });
    const stops = figs.map((f, i) =>
      arrive(f, 0.55, () => {
        here.add(i);
        run.wake();
      }),
    );
    figs.forEach((f) => (f.dataset.dots = "run"));
    return () => {
      stops.forEach((s) => s());
      run.stop();
      figs.forEach((f) => delete f.dataset.dots);
    };
  }, []);

  return (
    <ol ref={root} className="hp-four hp-steps hp-live">
      {STEPS.map(([title, body], i) => (
        <li key={title}>
          <svg className="hp-fig" viewBox={`0 0 ${BOX.w} ${BOX.h}`} aria-hidden="true">
            {paths(i).map(([c, d]) => (
              <path key={c} d={d} stroke={DAY[c]} strokeWidth={SIZE[i] * 2} strokeLinecap="round" />
            ))}
          </svg>
          <h3 className="hp-h3">
            {i + 1}. {title}
          </h3>
          <p>{body}</p>
        </li>
      ))}
      <li className="hp-over" aria-hidden="true">
        <canvas ref={canvas} />
      </li>
    </ol>
  );
}
