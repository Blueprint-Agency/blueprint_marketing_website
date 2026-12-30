"use client";

import { useEffect, useRef, useState } from "react";
import { Brush, calm, clamp, loop, pen } from "./dots";

type Film = { w: number; h: number; f: number; d: Uint8Array };

/**
 * The crowd from the brand film, walking behind the last question. It is only
 * fetched when the end of the page is near, and can be paused.
 */
export default function Crowd() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const hold = useRef(false);
  const wake = useRef<() => void>(() => {});
  const [state, setState] = useState<"none" | "playing" | "paused">("none");

  useEffect(() => {
    const cv = canvas.current!,
      brush = new Brush(),
      soft = new Brush();
    if (matchMedia("(forced-colors: active)").matches || !cv.getContext("2d")) return;
    hold.current = calm();
    let film: Film | null = null,
      at = 20,
      dead = false;
    const run = loop(cv, (_, step) => {
      const p = pen(cv);
      if (!p || !film) return false;
      const { w, h, f, d } = film,
        cell = Math.max(p.w / w, p.h / h),
        ox = (p.w - w * cell) / 2,
        oy = (p.h - h * cell) / 2,
        size = w * h;
      if (!hold.current) at = (at + (step * f) / 12) % f;
      const a = Math.floor(at),
        b = (a + 1) % f,
        m = at - a,
        x0 = Math.max(0, Math.floor(-ox / cell)),
        y0 = Math.max(0, Math.floor(-oy / cell));
      for (let y = y0; y < h - y0; y++)
        for (let x = x0; x < w - x0; x++) {
          const i = y * w + x,
            q0 = a * size + i,
            q1 = b * size + i,
            v = ((d[q0 >> 2] >> ((q0 & 3) * 2)) & 3) * (1 - m) + ((d[q1 >> 2] >> ((q1 & 3) * 2)) & 3) * m;
          if (v < 0.5) continue;
          (v > 1.6 ? brush : soft).dot(
            "#fff",
            ox + (x + 0.5) * cell,
            oy + (y + 0.5) * cell,
            cell * 0.45 * Math.sqrt(clamp(v / 3)),
          );
        }
      soft.fill(p.g, 0.5);
      brush.fill(p.g, 0.85);
      return !hold.current;
    });
    wake.current = run.wake;
    const resized = new ResizeObserver(() => film && run.wake());
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        fetch("/landing/crowd.json")
          .then((r) => r.json())
          .then((c: Omit<Film, "d"> & { d: string }) => {
            if (dead) return;
            film = { ...c, d: Uint8Array.from(atob(c.d), (s) => s.charCodeAt(0)) };
            setState(hold.current ? "paused" : "playing");
            resized.observe(cv);
            run.wake();
          })
          .catch(() => {
            /* The section reads the same without it. */
          });
      },
      { rootMargin: "900px" },
    );
    near.observe(cv);
    return () => {
      dead = true;
      near.disconnect();
      resized.disconnect();
      run.stop();
    };
  }, []);

  const playing = state === "playing";
  return (
    <div className="hp-crowd">
      <canvas ref={canvas} aria-hidden="true" />
      {state !== "none" && (
        <button
          type="button"
          aria-label={playing ? "Pause the crowd" : "Play the crowd"}
          onClick={() => {
            hold.current = playing;
            setState(playing ? "paused" : "playing");
            wake.current();
          }}
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M4 2h3.5v14H4zM10.5 2H14v14h-3.5z" : "M4 1.8v14.4L16 9z"} />
          </svg>
        </button>
      )}
    </div>
  );
}
