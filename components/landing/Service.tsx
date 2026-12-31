import Link from "next/link";
import { archivo } from "@/lib/fonts";
import { structured, type Question, type ServicePage } from "@/lib/service-page";
import Crowd from "./Crowd";
import { Bar, Chat, Foot } from "./Shell";
import "./service.css";

/** The parts every service page shares. Notes in DESIGN.landing.md. */

/** `accent` colours the drawings in the Kept sections (kept.css). */
export function Page({ page, accent, children }: { page: ServicePage; accent?: string; children: React.ReactNode }) {
  return (
    <div className={archivo.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured(page)).replace(/</g, "\\u003c") }}
      />
      <div className="hp">
        <Bar />
        <main id="main" className={accent}>
          {children}
        </main>
        <Foot />
      </div>
    </div>
  );
}

export function Hero({
  name,
  headline,
  lead,
  actions,
  claim,
  after,
  children,
}: {
  /** Leave out on /services itself. */
  name?: string;
  headline: React.ReactNode;
  lead: React.ReactNode;
  actions: React.ReactNode;
  claim?: React.ReactNode;
  after?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="hp-wrap hp-hero">
      <div>
        {name && (
          <nav aria-label="Breadcrumb" className="sp-crumb">
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
        )}
        {headline}
        <p className="hp-lead sp-lead">{lead}</p>
        <div className="hp-actions">{actions}</div>
        {claim && <p className="hp-claim">{claim}</p>}
        {after}
      </div>
      {children}
    </section>
  );
}

/** Short points under their own headings, three or four to a row. */
export function Points({ items, across = 3, level = 3 }: { items: [string, React.ReactNode][]; across?: 2 | 3 | 4; level?: 3 | 4 }) {
  const H = `h${level}` as "h3" | "h4";
  return (
    <ul className="sp-points" data-across={across}>
      {items.map(([name, line]) => (
        <li key={name}>
          <H className="hp-h3">{name}</H>
          <p>{line}</p>
        </li>
      ))}
    </ul>
  );
}

export function Questions({ title, items, href }: { title: string; items: Question[]; href: string }) {
  return (
    <section id="faq" className="hp-wrap hp-band hp-faq">
      <div>
        <h2 className="hp-h2 blue">{title}</h2>
        <Chat className="hp-ghost mid" href={href}>
          Ask on WhatsApp
        </Chat>
      </div>
      <div>
        {items.map((f, i) => (
          <details key={f.q} open={i < 1}>
            <summary>
              <h3>{f.q}</h3>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path className="v" d="M9 2v14" />
                <path d="M2 9h14" />
              </svg>
            </summary>
            <p>
              {f.a}
              {f.more && (
                <>
                  {" "}
                  <Link href={f.more[1]}>{f.more[0]}</Link>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Close({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id="contact" className="hp-close">
      <Crowd />
      <div className="hp-wrap hp-band">
        <h2>{title}</h2>
        {lead && <p className="hp-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
