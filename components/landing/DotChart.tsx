/** A number as dots, 25 to a row. `rows` keeps two charts side by side in step;
    `back` marks the chart Money.tsx fills. */
export default function DotChart({ count, colour, rows = 0, back }: { count: number; colour: string; rows?: number; back?: boolean }) {
  const used = Math.ceil(count / 25);
  return (
    <svg className={back ? "hp-dots back" : "hp-dots"} viewBox={`0 0 550 ${Math.max(rows, used) * 22}`} aria-hidden="true">
      <g stroke={colour} strokeWidth="14" strokeLinecap="round" strokeDasharray="0 22" fill="none">
        {Array.from({ length: used }, (_, i) => (
          <path key={i} d={`M11 ${11 + i * 22}H${(11 + 22 * (Math.min(25, count - i * 25) - 1) + 0.1).toFixed(1)}`} />
        ))}
      </g>
    </svg>
  );
}
