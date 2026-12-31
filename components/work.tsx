import type { Content } from "../content/types";
import { Gallery } from "./gallery";
import { ArrowUpRight } from "./icons";

export function Work({ w }: { w: Content["work"] }) {
  return (
    <section id={w.id} className="section" aria-labelledby="work-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="sec-label">{w.label}</p>
          <h2 id="work-title">{w.title}</h2>
          <p>{w.text}</p>
        </header>

        {w.items.map((p) => (
          <article key={p.id} className="card spot featured" data-reveal>
            <div className="f-copy">
              <p className="f-eyebrow">
                <span className="badge badge-live">
                  <span className="live" aria-hidden="true" />
                  {p.badge}
                </span>
                {p.date}
              </p>
              <h3 className="w-title">{p.title}</h3>
              <p className="w-sub">{p.subtitle}</p>
              <p className="f-lead">{p.lead}</p>
              <p className="f-tech">{p.tech}</p>
              <a className="text-link" href={p.link.href}>
                {p.link.label}
                <ArrowUpRight size={16} />
              </a>
            </div>

            <Gallery g={p.gallery} />

            <div className="w-points">
              <h4 className="sr">{p.pointsLabel}</h4>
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
                <h4>{p.review.label}</h4>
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
    </section>
  );
}
