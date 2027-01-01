import Image from "next/image";
import type { CSSProperties } from "react";
import type { Content } from "../content/types";
import { Frame } from "./frame";
import { Gallery } from "./gallery";
import { ArrowRight, ArrowUpRight } from "./icons";

type W = Content["work"];

// Home page: the two newest client projects as cards
export function WorkCards({ w }: { w: W }) {
  return (
    <section id={w.id} className="section" aria-labelledby="work-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="sec-label">{w.label}</p>
          <h2 id="work-title">{w.title}</h2>
          <p>{w.text}</p>
        </header>

        <div className="pgrid">
          {w.items.slice(0, 2).map((p, i) => {
            const shot = p.gallery.items[0];
            return (
              <article key={p.id} className="card spot pcard" data-reveal style={{ "--d": `${i * 90}ms` } as CSSProperties}>
                <div className="pcard-media w-media" style={{ background: shot.bg }}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1240px) 600px, (min-width: 760px) 50vw, 100vw"
                  />
                </div>
                <div className="pcard-body">
                  <p className="pcard-meta">
                    {p.link && <span className="live" aria-hidden="true" />}
                    {p.badge} · {p.date}
                  </p>
                  <h3>{p.title}</h3>
                  <p className="pcard-text">{p.subtitle}</p>
                  <a className="text-link" href={`${w.path}#${p.id}`} aria-label={`${w.more}: ${p.title}`}>
                    {w.more}
                    <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="w-all" data-reveal>
          <a className="btn btn-ghost" href={w.path}>
            {w.all} ({w.items.length})
            <ArrowRight />
          </a>
        </p>
      </div>
    </section>
  );
}

// The client work page: every project in full
export function WorkPage({ c, otherPath }: { c: Content; otherPath: string }) {
  const w = c.work;
  const home = c.lang === "tr" ? "/" : "/en/";
  return (
    <Frame c={c} ui={{ ...c.ui, other: { ...c.ui.other, href: otherPath } }} home={home} current={w.id}>
      <div className="wrap w-page" id="top">
        <header className="sec-head">
          <a className="w-back" href={`${home}#${w.id}`}>
            <ArrowRight size={16} />
            {w.back}
          </a>
          <p className="sec-label">{w.label}</p>
          <h1>{w.title}</h1>
          <p>{w.text}</p>
        </header>

        <nav className="filters" aria-label={w.jump}>
          {w.items.map((p) => (
            <a key={p.id} className="chip-btn" href={`#${p.id}`}>
              {p.title}
            </a>
          ))}
        </nav>

        {w.items.map((p) => (
          <article key={p.id} id={p.id} className="card spot featured w-item" data-reveal>
            <div className="f-copy">
              <p className="f-eyebrow">
                <span className="badge badge-live">
                  {p.link && <span className="live" aria-hidden="true" />}
                  {p.badge}
                </span>
                {p.date}
              </p>
              <h2 className="w-title">{p.title}</h2>
              <p className="w-sub">{p.subtitle}</p>
              <p className="f-lead">{p.lead}</p>
              <p className="f-tech">{p.tech}</p>
              {p.link ? (
                <a className="text-link" href={p.link.href}>
                  {p.link.label}
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <p className="w-note">{p.linkNote}</p>
              )}
            </div>

            <Gallery g={p.gallery} />

            <div className="w-points">
              <h3 className="sr">{p.pointsLabel}</h3>
              <dl>
                {p.points.map((x) => (
                  <div key={x.title}>
                    <dt>{x.title}</dt>
                    <dd>{x.text}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {p.review && (
              <figure className="w-review">
                <h3>{p.review.label}</h3>
                <div>
                  <blockquote>{p.review.quote}</blockquote>
                  <figcaption>
                    <b>{p.review.name}</b>
                    <span>{p.title}</span>
                    <time dateTime={p.review.isoDate}>{p.review.date}</time>
                    {p.review.note && <span>{p.review.note}</span>}
                  </figcaption>
                </div>
              </figure>
            )}
          </article>
        ))}
      </div>
    </Frame>
  );
}
