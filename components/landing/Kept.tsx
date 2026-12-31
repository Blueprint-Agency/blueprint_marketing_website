import "./kept.css";

/**
 * A section brought back from the earlier service pages because the user chose it
 * (the plans are listed in DESIGN.landing.md). Its content and drawings are as they
 * were; kept.css gives plain.css's classes the home page's type and colours.
 */
export default function Kept({
  id,
  ground = "paper",
  className = "",
  children,
}: {
  id?: string;
  ground?: "paper" | "white" | "pale" | "night" | "blue";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`kept hp-${ground} ${className}`.trim()}>
      <div className="hp-wrap hp-band">{children}</div>
    </section>
  );
}
