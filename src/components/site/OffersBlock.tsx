import { ArrowRight, Check, Clock } from "lucide-react";
import { SET_INTEREST_EVENT, type Product } from "@/lib/site-data";

export type OfferCard = {
  product: Product;
  tone: "cream" | "blue";
  badge: string;
  title: string;
  lead: string;
  bullets?: string[];
  priceLead?: string;
  price: string;
  priceNote?: string;
  image: string;
  cta?: string;
  body?: string;
  meta?: string;
  note?: string;
};

export type OffersBlockProps = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  cards: OfferCard[];
};

export function OffersBlock({
  eyebrow,
  heading,
  subtitle,
  cards,
  outcome,
}: OffersBlockProps & { outcome?: string }) {
  return (
    <section className="offers-block" id="programs">
      <div className="offers-inner">
        <div className="offers-head">
          <span className="offers-eyebrow">{eyebrow}</span>
          <h2 className="offers-title">{heading}</h2>
          {subtitle ? <p className="offers-sub">{subtitle}</p> : null}
          <svg
            className="offers-arc"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 100 C 14 58, 50 8, 100 0"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="9 9"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="offers-arc-dot" aria-hidden="true" />
        </div>
        <div className="offers-grid">
          {cards
            .filter((c) => !c.product.hidden)
            .map((c) => {
              const p = c.product;
              const priceEl = (
                <p className="offer-price">
                  {c.priceLead ? (
                    <>
                      <Clock size={22} aria-hidden="true" />
                      <span className="offer-price-lead">{c.priceLead}</span>
                      <span className="offer-slash">/</span>
                    </>
                  ) : null}
                  <strong>{c.price}</strong>
                  {c.priceNote ? (
                    <>
                      <span className="offer-slash">/</span>
                      <span className="offer-price-note">{c.priceNote}</span>
                    </>
                  ) : null}
                </p>
              );
              return (
                <article key={c.title} className={"offer-card offer-" + c.tone}>
                  <img
                    className="offer-art"
                    src={c.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="offer-main">
                    {c.badge ? <span className="offer-badge">{c.badge}</span> : null}
                    <h3>{c.title}</h3>
                    <p className="offer-lead">{c.lead}</p>
                    {c.body ? <p className="offer-body">{c.body}</p> : null}
                    {c.bullets ? (
                      <ul className="offer-list">
                        {c.bullets.map((b) => (
                          <li key={b}>
                            <Check size={17} aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {c.priceLead ? priceEl : null}
                  </div>
                  <div className="offer-foot">
                    {c.meta ? <p className="offer-meta">{c.meta}</p> : null}
                    {c.priceLead ? null : priceEl}
                    {c.note ? <p className="offer-note">{c.note}</p> : null}
                    {p.unavailable ? (
                      <span className="button button-primary" aria-disabled="true">
                        {c.cta ?? p.action}
                        <ArrowRight size={17} aria-hidden="true" />
                      </span>
                    ) : (
                      <a
                        className="button button-primary"
                        href={p.externalUrl ?? "#request"}
                        target={p.externalUrl ? "_blank" : undefined}
                        rel={p.externalUrl ? "noreferrer" : undefined}
                        onClick={() => {
                          if (!p.externalUrl) {
                            window.dispatchEvent(
                              new CustomEvent(SET_INTEREST_EVENT, {
                                detail: { interest: p.interest, format: p.format },
                              }),
                            );
                          }
                        }}
                      >
                        {c.cta ?? p.action}
                        <ArrowRight size={17} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
        </div>
        {outcome ? (
          <p className="offers-outcome">
            <strong>З чим виходиш:</strong> {outcome}
          </p>
        ) : null}
      </div>
    </section>
  );
}
