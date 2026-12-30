"use client";

import { useEffect, useRef } from "react";
import { arrive, Brush, calm, ease, grid, loop, mask, NIGHT, pen, rnd } from "./dots";

/** Everyone from the page gathers into the name. Point at it and they step aside. */
export default function Name() {
  const root = useRef<HTMLParagraphElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!,
      cv = canvas.current!,
      still = calm(),
      brush = new Brush();
    if (matchMedia("(forced-colors: active)").matches || !cv.getContext("2d")) return;
    let seats: [number, number][] = [],
      gap = 4,
      width = 0,
      off = new Float32Array(0),
      go = still,
      t0 = -1,
      mx = -999,
      my = -999,
      dead = false;
    const measure = () => {
      width = el.clientWidth;
      gap = Math.max(2.5, width / 250);
      seats = grid(mask(word.current!, cv), gap);
      off = new Float32Array(seats.length * 2);
    };
    const run = loop(el, (time, step) => {
      const p = pen(cv);
      if (!p) return false;
      if (el.clientWidth !== width) measure();
      if (go && t0 < 0) t0 = time;
      const t = still ? 99 : go ? time - t0 : 0,
        follow = 1 - Math.exp(-step * 9),
        reach = Math.max(50, width * 0.075);
      let busy = !still && t < 3;
      seats.forEach(([x, y], i) => {
        const e = ease((t - rnd(i, 21) * 0.9 - (x / width) * 0.5) / 1.3),
          sx = rnd(i, 22) * p.w,
          sy = (rnd(i, 23) * 1.3 - 0.45) * p.h,
          dx = x - mx,
          dy = y - my,
          d = Math.hypot(dx, dy) || 1,
          k = d < reach ? (1 - d / reach) ** 2 * reach * 0.6 : 0;
        off[i * 2] += ((dx / d) * k - off[i * 2]) * follow;
        off[i * 2 + 1] += ((dy / d) * k - off[i * 2 + 1]) * follow;
        if (Math.abs(off[i * 2]) + Math.abs(off[i * 2 + 1]) > 0.05) busy = true;
        const q = rnd(i, 24);
        brush.dot(
          NIGHT[q < 0.64 ? 0 : q < 0.8 ? 1 : q < 0.88 ? 2 : q < 0.94 ? 3 : 4],
          sx + (x - sx) * e + off[i * 2],
          sy + (y - sy) * e + off[i * 2 + 1],
          gap * (0.2 + 0.26 * e),
        );
      });
      brush.fill(p.g);
      return busy;
    });
    const over = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
      run.wake();
    };
    const out = () => {
      mx = my = -999;
      run.wake();
    };
    const resized = new ResizeObserver(() => run.wake());
    const seen = arrive(el, 0.45, () => {
      go = true;
      run.wake();
    });
    document.fonts.ready.then(() => {
      if (dead) return;
      measure();
      el.dataset.dots = "run";
      run.wake();
      resized.observe(el);
      if (still) return;
      el.addEventListener("pointermove", over);
      el.addEventListener("pointerleave", out);
      el.addEventListener("pointercancel", out);
      el.addEventListener("pointerup", (e) => e.pointerType === "touch" && out());
    });
    return () => {
      dead = true;
      seen();
      run.stop();
      resized.disconnect();
      el.removeEventListener("pointermove", over);
      el.removeEventListener("pointerleave", out);
      el.removeEventListener("pointercancel", out);
      delete el.dataset.dots;
    };
  }, []);

  return (
    <p ref={root} className="hp-foot-name hp-live">
      <span ref={word}>Blueprint</span>
      <canvas ref={canvas} aria-hidden="true" />
    </p>
  );
}
