"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/v2/MobileMenu";
import { DRAFT, HEX, KINDS, LANES, REPORTS, TABS } from "@/lib/home";
import { BRANDS } from "@/lib/logos";
import { SERVICES, serviceHref } from "@/lib/services";
import { SITE, WA } from "@/lib/site";
import { Engine, type Choice } from "./engine";
import "./home.css";

/**
 * The home page: "From plan to skyline".
 *
 * It sets the brand, not the funnel. Each service page does its own selling,
 * so there are no prices and no forms here, and few words. The dots are drawn
 * by engine.ts, which finds its places in this markup:
 *   [data-scene]  one per scene, in order
 *   [data-field]  the box inside a scene that the dots should fill
 *   .say          words that fade as the scene changes
 *
 * All words are in the server's HTML. The dots only ever repeat them.
 */

const TAGLINE = "We plan and build how a business is found, chosen and remembered.";
const IDLE = "#59626F";
const IDLE_NIGHT = "#9AA6BC";

const BELIEFS = [
  {
    title: "We prove what we say.",
    body: "We trace enquiries back to the channel that brought them in.",
    k: 2.1,
  },
  {
    title: "We build what we recommend.",
    body: "Our advice doesn’t stop at a report. We build the website, ads and booking system it calls for.",
    k: 1.7,
  },
  {
    title: "We start with what pays back first.",
    body: "Ads can bring enquiries early. SEO takes longer, then keeps growing.",
    k: 1.7,
  },
];

/* Sections that lived on the old home page. They moved to /services, and old
   links and bookmarks to them still have to arrive. The server never sees a
   hash, so this cannot be a redirect in next.config.ts. */
const MOVED = /^#(services|who|faq|fix|svc-.+)$/;

const scale = (k: number) => ({ "--k": k }) as React.CSSProperties;
const pct = (n: number) => `${n * 100}%`;

function Bar({ hidden = false }: { hidden?: boolean }) {
  const tab = hidden ? -1 : undefined;
  return (
    <header className="hm-bar">
      <Link className="hm-name" href="/" tabIndex={tab}>
        Blueprint
      </Link>
      <nav className="hm-nav" aria-label={hidden ? undefined : "Main"}>
        <Link className="door" href="/services" tabIndex={tab}>
          Services
        </Link>
        <a className="door" href="#think" tabIndex={tab}>
          How we think
        </a>
        <a className="door" href="#proof" tabIndex={tab}>
          Results
        </a>
        <a className="door" href="#contact" tabIndex={tab}>
          Contact
        </a>
      </nav>
    </header>
  );
}

/** A choice set in the sentence itself: underlined when it is the one picked. */
function Pick({
  on,
  color,
  className = "",
  onClick,
  children,
}: {
  on: boolean;
  color: string;
  className?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={`pick ${className}`}
      aria-pressed={on}
      style={{ color }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <span className="hm-note">{children}</span>;
}

export default function Home() {
  const [choice, setChoice] = useState<Choice>({ kind: 0, lane: 0, tab: 0, client: 0 });
  const [playing, setPlaying] = useState(false);
  const pick = (part: Partial<Choice>) => setChoice((c) => ({ ...c, ...part }));

  const root = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const gl = useRef<HTMLCanvasElement>(null);
  const pen = useRef<HTMLCanvasElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const pale = useRef<HTMLDivElement>(null);
  const blue = useRef<HTMLDivElement>(null);
  const say = useRef<HTMLParagraphElement>(null);
  const shot = useRef<HTMLDivElement>(null);
  const logos = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);

  useEffect(() => {
    if (MOVED.test(window.location.hash)) {
      window.location.replace(`/services${window.location.hash}`);
      return;
    }
    const e = new Engine(
      {
        root: root.current!,
        probe: probe.current!,
        film: film.current!,
        gl: gl.current!,
        pen: pen.current!,
        sheet: sheet.current!,
        pale: pale.current!,
        blue: blue.current!,
        say: say.current!,
        shot: shot.current!,
        logos: logos.current!,
      },
      { kind: 0, lane: 0, tab: 0, client: 0 },
      setPlaying,
    );
    engine.current = e;
    return () => {
      e.destroy();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    engine.current?.choose(choice);
  }, [choice]);

  const kind = KINDS[choice.kind];
  const lane = LANES[choice.lane];
  const tone = choice.lane === 4 ? HEX[0] : HEX[choice.lane + 1];
  const tab = TABS[choice.tab];
  const report = REPORTS[choice.client];
  const letter = "ABCD"[choice.client];
  const { w, h, cut } = report.geo;

  return (
    <div className="hm" ref={root}>
      <div className="hm-probe" ref={probe} aria-hidden="true" />
      <div className="hm-sky" aria-hidden="true">
        <div className="lay">
          <canvas ref={gl} />
          <canvas ref={pen} />
        </div>
      </div>

      {/* Phones only. The bar's links do not fit beside the name there. */}
      <div className="hm-menu">
        <MobileMenu />
      </div>

      <main id="main">
        <section id="top" data-scene className="sec" style={scale(2.1)}>
          <div className="hm-film">
            <div className="stage">
              <video
                ref={film}
                poster="/home/poster.webp"
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="People walking across a wide city crossing, seen from above. A scan line turns each person into dots, coloured and labelled by how they found the business."
              >
                <source media="(max-width: 760px)" src="/home/film-small.mp4" type="video/mp4" />
                <source src="/home/film.mp4" type="video/mp4" />
              </video>
              <div className="hm-shade" />
              <div className="hm-sheet" ref={sheet} />
            </div>
          </div>
          <div className="stage">
            <div className="say hm-fill">
              {/* The same words twice, white on the film and blue on the
                  scanned side. The scan line decides how much of each shows. */}
              <div className="hm-fill hm-pale" ref={pale}>
                <Bar />
                <p className="hm-title" aria-hidden="true">
                  Thought through.
                </p>
              </div>
              <div className="hm-fill hm-blue" ref={blue}>
                <div aria-hidden="true">
                  <Bar hidden />
                </div>
                <h1 className="hm-title">Thought through.</h1>
              </div>
              <button
                type="button"
                className="hm-play"
                aria-label={playing ? "Pause the film" : "Play the film"}
                onClick={() => (playing ? engine.current?.pause() : engine.current?.play())}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                  <path d={playing ? "M4 2h3.5v14H4zM10.5 2H14v14h-3.5z" : "M4 1.8v14.4L16 9z"} />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <section data-scene className="sec" style={scale(1.8)}>
          <div className="stage hm-tagline">
            <div className="say">
              <p className="hm-say" ref={say}>
                {TAGLINE.split(" ").flatMap((word, i) => [i ? " " : "", <span key={i}>{word}</span>])}
              </p>
              <ul className="key" aria-label="One colour for every source">
                {LANES.slice(0, 4).map((l, i) => (
                  <li key={l.name}>
                    <i style={{ background: HEX[i + 1] }} />
                    {l.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Logos only, in one ink. The client photo collage was tried and
            turned down. The dots form each mark first, then it takes over. */}
        <section id="clients" data-scene className="sec" style={scale(1.5)}>
          <div className="stage hm-chosen">
            <h2 className="big say">The businesses that chose us.</h2>
            <div className="say hm-wall">
              <div ref={logos}>
                <ul data-field>
                  {BRANDS.filter((b) => b.logo).map((b) => {
                    const mark = (
                      <Image
                        src={b.logo!}
                        alt={b.name}
                        width={480}
                        height={160}
                        sizes="280px"
                        loading="eager"
                      />
                    );
                    return (
                      <li key={b.slug}>
                        {b.href ? (
                          <a href={b.href} target="_blank" rel="noopener noreferrer">
                            {mark}
                          </a>
                        ) : (
                          mark
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="business" data-scene className="sec" style={scale(1.5)}>
          <div className="stage hm-business">
            <div className="say hm-column">
              <div className="hm-sentence">
                <h2>I run a</h2>
                <div role="group" aria-label="Type of business" className="pickrow">
                  {KINDS.map((k, i) => (
                    <Pick
                      key={k.name}
                      className="pick-kind"
                      on={i === choice.kind}
                      color={i === choice.kind ? HEX[0] : "#78818F"}
                      onClick={() => pick({ kind: i })}
                    >
                      {k.name}
                    </Pick>
                  ))}
                </div>
                <p className="answer" aria-live="polite" style={{ color: tone }}>
                  {lane.line.replace("{who}", kind.who).replace("{ready}", kind.ready)}
                </p>
              </div>
              <div className="hm-links" style={{ color: tone }}>
                {lane.links.map(([name, id]) => (
                  <Link className="go" key={id} href={serviceHref(id)}>
                    See {name}
                  </Link>
                ))}
              </div>
              <div data-field className="hm-streams">
                {LANES.slice(0, 4).map((l, i) => (
                  <div className="lane" key={l.name} style={{ top: `${i * 25}%` }}>
                    <Pick
                      className="pick-lane"
                      on={i === choice.lane}
                      color={i === choice.lane ? HEX[i + 1] : IDLE}
                      onClick={() => pick({ lane: i })}
                    >
                      {l.name}
                    </Pick>
                  </div>
                ))}
                <button
                  type="button"
                  className="hm-site"
                  aria-pressed={choice.lane === 4}
                  style={{ color: choice.lane === 4 ? HEX[0] : IDLE }}
                  onClick={() => pick({ lane: 4 })}
                >
                  {kind.site}
                </button>
              </div>
              <p className="hm-small">
                {DRAFT ? (
                  <Note>Example mix. To be replaced with real data.</Note>
                ) : (
                  "Example mix, for illustration. Every business has its own."
                )}
              </p>
            </div>
          </div>
        </section>

        {BELIEFS.map((b, i) => (
          <section key={b.title} id={i ? undefined : "think"} data-scene className="sec" style={scale(b.k)}>
            <div className="stage two">
              <div className="say">
                <h2 className="big">{b.title}</h2>
                <p className="hm-body">{b.body}</p>
              </div>
              <div data-field aria-hidden="true" />
            </div>
          </section>
        ))}

        <section id="proof" data-scene className="dark hm-proof">
          <h2 className="up say">
            Don’t trust the dots. <br className="hint" />
            Read the report.
          </h2>
          {TABS.length > 1 && (
            <div className="up say hm-tabs" role="group" aria-label="Choose a service">
              {TABS.map((t, i) => (
                <Pick
                  key={t.name}
                  on={i === choice.tab}
                  color={i === choice.tab ? "#FFFFFF" : IDLE_NIGHT}
                  onClick={() => pick({ tab: i })}
                >
                  {t.name}
                </Pick>
              ))}
            </div>
          )}
          {/* The screenshot's own header sits above; its chart is the field the
              dots fill, so the two line up to the pixel. On phones the chart is
              drawn wider than the screen and swipes. */}
          <div className="report say" data-empty={tab.wait ? "" : undefined}>
            <div ref={shot} className="hm-shot">
              <div className="hm-white" />
              <div className="hm-crop" style={{ paddingTop: `calc(var(--z) * ${pct(cut / w)})` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={report.img}
                  width={w}
                  height={h}
                  loading="lazy"
                  alt={`Google Search Console screenshot: ${report.total} clicks in total, ${report.when}`}
                />
              </div>
              <div
                className="swipe"
                tabIndex={0}
                role="group"
                aria-label="Chart from the report, scrolls sideways on small screens"
              >
                <div
                  data-field
                  className="hm-crop hm-chart"
                  style={{ paddingTop: `calc(var(--z) * ${pct((h - cut) / w)})` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={report.img}
                    width={w}
                    height={h}
                    loading="lazy"
                    alt=""
                    style={{ top: `-${pct(cut / (h - cut))}` }}
                  />
                </div>
              </div>
            </div>
            {tab.wait && (
              <div className="hm-wait">
                <Note>{tab.wait}</Note>
              </div>
            )}
          </div>
          <div className="up say hm-reading">
            <div>
              <p className="hm-read" aria-live="polite">
                {!tab.wait &&
                  `From ${report.from} to ${report.to} visits a day from Google, over ${report.span}.`}
              </p>
              {!tab.wait && (
                <p className="hm-source">
                  Google Search Console, {report.when}. Original screenshot, client name withheld. Daily
                  figures are approximate four-week averages.{" "}
                  <span className="hint">Swipe the chart to see the full period.</span>
                </p>
              )}
            </div>
            <div>
              {!tab.wait && (
                <div className="hm-clients" role="group" aria-label="Choose a client">
                  {REPORTS.map((r, i) => (
                    <Pick
                      key={r.img}
                      on={i === choice.client}
                      color={i === choice.client ? "#FFFFFF" : IDLE_NIGHT}
                      onClick={() => pick({ client: i })}
                    >
                      Client {"ABCD"[i]}
                    </Pick>
                  ))}
                </div>
              )}
              {!tab.wait && report.who && <p className="hm-who">{report.who}</p>}
              {DRAFT && (tab.wait || !report.who) && (
                <p className="hm-who">
                  <Note>
                    {tab.wait ? `${tab.name} results needed` : `Client ${letter}: business type to come`}
                  </Note>
                </p>
              )}
            </div>
          </div>
        </section>

        <footer id="contact" data-scene className="dark hm-end">
          <div data-field role="img" aria-label="Blueprint" className="hm-word" />
          <nav className="up say hm-index" aria-label="Services">
            {SERVICES.map((s) => (
              <Link className="door" key={s.id} href={serviceHref(s.id)}>
                {s.name}
              </Link>
            ))}
            <Link className="door" href="/services#faq">
              FAQ
            </Link>
          </nav>
          <div className="up say hm-base">
            <a className="go hm-wa" href={WA.general} target="_blank" rel="noopener noreferrer">
              WhatsApp {SITE.whatsappDisplay}
            </a>
            <span>Malaysia and Singapore</span>
            <span>
              © {new Date().getFullYear()} {SITE.legalName}
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}
