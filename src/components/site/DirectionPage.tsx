import type { ReactNode } from "react";
import { ArrowRight, Check, Compass, Footprints, X } from "lucide-react";
import { SET_INTEREST_EVENT, type Product, type Step } from "@/lib/site-data";
import { ProductCard } from "./ProductCard";
import { OffersBlock, type OffersBlockProps, type OfferCard } from "./OffersBlock";
import { Eyebrow, NotFitText, RequestSection, StepsList, StoryBlock, type NotFitItem } from "./blocks";

export type DirectionPageProps = {
  tone: "explore" | "decide" | "create";
  number: string;
  label?: string;
  title: string;
  quote?: string;
  subtitle: string;
  heroFacts?: string[];
  fitFor: string[];
  notFit: NotFitItem[];
  products: Product[];
  outcome?: string;
  steps?: Step[];
  afterFit?: ReactNode;
  afterSteps?: ReactNode;
  extra?: ReactNode;
  formInterest: string;
  heroVideo?: string;
  offers?: OffersBlockProps;
  showStory?: boolean;
  heroCta?: string;
};

export function DirectionPage({
  tone,
  number,
  label,
  title,
  quote,
  subtitle,
  heroFacts,
  fitFor,
  notFit,
  products,
  outcome,
  steps,
  afterFit,
  afterSteps,
  extra,
  formInterest,
  heroVideo,
  offers,
  showStory = false,
  heroCta = "Записатися",
}: DirectionPageProps) {
  const autoOffers: OffersBlockProps | undefined =
    offers ??
    (products.length > 0 && products.length <= 3
      ? {
          eyebrow: "Формати співпраці",
          heading:
            products.length === 1
              ? "Що входить у програму"
              : "Обери формат підтримки, який підходить тобі зараз",
          subtitle: "",
          cards: products.map((p, i) => {
            const terms = p.terms ?? [];
            let pi = terms.length - 1;
            terms.forEach((x, k) => {
              if (x.includes("$")) pi = k;
            });
            const rest = terms.slice(0, Math.max(pi, 0));
            const lead = p.promise ?? p.subtitle ?? p.description;
            const card: OfferCard = {
              product: p,
              tone: i === 0 ? "cream" : "blue",
              badge: p.status ?? "",
              title: p.title,
              lead,
              body: lead !== p.description ? p.description : undefined,
              bullets: p.outcomes,
              price: terms[pi] ?? "",
              note: p.termsNote ?? p.afterOutcomes,
              image: p.title === "Точка рішення" ? "/offer-map.webp" : p.title === "ЗМІСТ індивідуально" ? "/offer-clipboard.webp" : i === 0 ? "/offer-yarn-arrow.webp" : "/offer-bubbles.webp",
              cta: p.action,
            };
            if (rest.length === 1 && !p.promise) card.priceLead = rest[0];
            else if (rest.length) card.meta = rest.join(" · ");
            return card;
          }),
        }
      : undefined);
  return (
    <main id="main-content" className={`direction-page tone-${tone}`}>
      <section className="direction-hero">
        <video
          className="direction-hero-video"
          src={heroVideo ?? "https://res.cloudinary.com/dset5uqua/video/upload/v1797622233/gemini_generated_video_c0eda51f_wjybcr.mp4"}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <span className="direction-hero-veil" aria-hidden="true" />
        <div className="direction-hero-inner">
          <Eyebrow>{label ?? `Стан ${number}`}</Eyebrow>
          <h1 style={{ whiteSpace: "pre-line" }}>{title.replace(/, /g, ",\n")}</h1>
          {quote ? <p className="direction-quote">{quote}</p> : null}
          <svg className="hand-underline" viewBox="0 0 220 14" aria-hidden="true">
            <path d="M2 9 C 40 2, 80 13, 120 6 S 190 3, 218 8" />
          </svg>
          <p className="direction-lead">
            {subtitle.split("\n").map((line, index) => (
              <span key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </span>
            ))}
          </p>
          {heroFacts ? (
            <ul className="hero-facts">
              {heroFacts.map((f) => (
                <li key={f} className={/\$/.test(f) ? "is-price" : undefined}>{f}</li>
              ))}
            </ul>
          ) : null}
          <a
            className="button button-primary hero-cta"
            href="#request"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent(SET_INTEREST_EVENT, { detail: { interest: formInterest } }),
              )
            }
          >
            {heroCta}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="fit-section">
        <div className="fit-card">
          <span className="card-icon" aria-hidden="true">
            <Compass size={20} />
          </span>
          <h2>Це про тебе, якщо</h2>
          <ul className="icon-list">
            {fitFor.map((f) => (
              <li key={f}>
                <Check size={16} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="fit-card fit-not">
          <span className="card-icon" aria-hidden="true">
            <Footprints size={20} />
          </span>
          <h2>Це не твій формат, якщо</h2>
          <ul className="icon-list">
            {notFit.map((item) => (
              <li key={item.text}>
                <X size={16} aria-hidden="true" />
                <span>
                  <NotFitText item={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {afterFit}

      {showStory ? <StoryBlock /> : null}

      {autoOffers ? (
        <OffersBlock
          {...autoOffers}
          outcome={autoOffers.cards.some((c) => c.bullets?.length) ? undefined : outcome}
        />
      ) : (
        <section className="products-section" id="programs">
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard product={p} key={p.title} />
          ))}
        </div>
        {outcome ? (
          <p className="section-outcome">
            <strong>З чим виходиш:</strong> {outcome}
          </p>
        ) : null}
      </section>
      )}

      {steps ? (
        <section className="steps-section">
          <div className="section-intro">
            <h2>Як проходить</h2>
          </div>
          <StepsList steps={steps} />
        </section>
      ) : null}

      {afterSteps}

      {extra}

      <RequestSection interest={formInterest} />
    </main>
  );
}
