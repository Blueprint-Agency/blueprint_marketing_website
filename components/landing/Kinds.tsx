"use client";

/** One choice out of a few. The page's examples all start with it. */
export function Kinds({
  names,
  pick,
  onPick,
  label = "Choose your kind of business",
  lead = "I run a",
}: {
  names: string[];
  pick: number;
  onPick: (i: number) => void;
  label?: string;
  lead?: string;
}) {
  return (
    <div role="group" aria-label={label} className="hp-kinds">
      {lead && <span className="hp-irun">{lead}</span>}
      {names.map((name, i) => (
        <button key={name} type="button" className="hp-pill" aria-pressed={i === pick} onClick={() => onPick(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}

/** Every example in one cell, so choosing another never moves the page. */
export function Stack<T>({ items, pick, children }: { items: T[]; pick: number; children: (item: T) => React.ReactNode }) {
  return (
    <div className="sp-stack">
      {items.map((item, i) => (
        <div key={i} data-off={i !== pick || undefined}>
          {children(item)}
        </div>
      ))}
    </div>
  );
}

export function Tick() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r="13" fill="#0E7A5A" />
      <path d="M7.5 13.4l3.7 3.7 7.3-7.6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Glass() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M8.5 2.5a6 6 0 100 12 6 6 0 000-12zM13 13l5 5" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
