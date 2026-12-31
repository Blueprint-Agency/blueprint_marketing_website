"use client";

import { useState } from "react";

const ACROSS = 40;
const DEEP = 13;
const FIELDS = [
  { key: "leads", label: "WhatsApp enquiries a month", min: 20, max: 2000, step: 10 },
  { key: "after", label: "Sent outside opening hours", min: 0, max: 80, step: 5, unit: "%" },
  { key: "lost", label: "Of those, never reply the next day", min: 0, max: 80, step: 5, unit: "%" },
  { key: "value", label: "What one booking is worth", min: 20, max: 2000, step: 10, unit: "RM" },
] as const;

const count = (n: number) => Math.round(n).toLocaleString("en-MY");

/** The reader's own estimate, one dot for each enquiry (or five, for big numbers). */
export default function Leak() {
  const [v, setV] = useState({ leads: 300, after: 40, lost: 25, value: 150 });
  const late = (v.leads * v.after) / 100,
    lost = (late * v.lost) / 100,
    each = v.leads > ACROSS * DEEP ? 5 : 1,
    groups: [string, string, number][] = [
      ["Answered in opening hours", "#1D4A94", v.leads - late],
      ["Waited overnight, still replied", "#7E97C4", late - lost],
      ["Lost to a slow reply", "#CF4019", lost],
    ];
  let from = 0;
  const runs = groups.map(([name, colour, n], i) => {
    const start = from,
      end = i === 2 ? Math.round(v.leads / each) : Math.round((groups.slice(0, i + 1).reduce((s, g) => s + g[2], 0)) / each);
    from = end;
    return { name, colour, start, end };
  });

  return (
    <div className="sp-leak">
      <div>
        {FIELDS.map((f) => {
          const unit = "unit" in f ? f.unit : "";
          return (
            <label key={f.key}>
              <span>
                {f.label}
                <strong>
                  {unit === "RM" && "RM"}
                  {count(v[f.key])}
                  {unit === "%" && "%"}
                </strong>
              </span>
              <input
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={v[f.key]}
                onChange={(e) => setV({ ...v, [f.key]: Number(e.target.value) })}
              />
            </label>
          );
        })}
      </div>
      <div>
        <div aria-live="polite">
          <p>Revenue lost to slow replies each month</p>
          <p className="hp-money big">RM{count(lost * v.value)}</p>
        </div>
        <svg className="hp-dots" viewBox={`0 0 ${ACROSS * 22} ${DEEP * 22}`} aria-hidden="true">
          {runs.map((r) => (
            <g key={r.name} fill={r.colour}>
              {Array.from({ length: Math.max(0, r.end - r.start) }, (_, k) => {
                const i = r.start + k;
                return <circle key={i} cx={(i % ACROSS) * 22 + 11} cy={Math.floor(i / ACROSS) * 22 + 11} r="7.5" />;
              })}
            </g>
          ))}
        </svg>
        <ul className="sp-key">
          {groups.map(([name, colour, n]) => (
            <li key={name}>
              <i style={{ background: colour }} aria-hidden="true" />
              {name}
              <strong>{count(n)}</strong>
            </li>
          ))}
        </ul>
        <p className="hp-note">
          Your own estimate. Each dot is {each === 1 ? "one enquiry" : "five enquiries"}.
        </p>
      </div>
    </div>
  );
}
