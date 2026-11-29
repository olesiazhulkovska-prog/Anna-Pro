import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, Quote } from "lucide-react";
import { SET_INTEREST_EVENT, siteLabels, waitlistStatuses, type Product } from "@/lib/site-data";

export function ProductCard({ product, interest }: { product: Product; interest?: string }) {
  if (product.hidden) return null;
  const calm = product.status ? waitlistStatuses.includes(product.status) : false;
  const formInterest = interest ?? product.interest;
  const tagline = product.subtitle ?? product.promise;

  const details = (
    <>
      <p className="product-description">{product.description}</p>
      {product.audience ? (
        <p className="product-audience">
          <strong>Для кого:</strong> {product.audience}
        </p>
      ) : null}
      {product.outcomes ? (
        <div className="product-outcomes">
          <h3>Який результат ти отримаєш</h3>
          <ul className="check-list">
            {product.outcomes.map((o) => (
              <li key={o}>
                <Check size={17} aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {product.afterOutcomes ? <p className="product-after-outcomes">{product.afterOutcomes}</p> : null}
      {product.methodology ? (
        <Link to="/" hash="methodology" className="inline-link product-method-link">
          Як працює методологія ЗМІСТ →
        </Link>
      ) : null}
      {product.testimonials?.length ? (
        <div className="product-testimonials">
          <h3>Відгуки учасниць</h3>
          {product.testimonials.map((t) => (
            <blockquote key={t.author}>
              <Quote size={16} aria-hidden="true" />
              <p>{t.quote}</p>
              <cite>— {t.author}</cite>
            </blockquote>
          ))}
        </div>
      ) : null}
    </>
  );

  return (
    <article className={`product-card product-featured${product.highlight ? " product-highlight" : ""}`}>
      {product.status ? (
        <span className={`status ${calm ? "status-calm" : ""}`}>{product.status}</span>
      ) : null}
      <h2>{product.title}</h2>
      {tagline ? <p className="product-promise">{tagline}</p> : null}
      {product.shortDescription ? (
        <>
          <p className="product-description">{product.shortDescription}</p>
          <details className="product-details">
            <summary>
              {siteLabels.productDetails}
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <div className="product-details-content">{details}</div>
          </details>
        </>
      ) : details}
      <p className="product-terms">{product.terms.join(" · ")}</p>
      {product.termsNote ? <p className="product-terms-note">{product.termsNote}</p> : null}
      {product.unavailable || product.purchaseLinkPending ? (
        <>
          <span className="button button-unavailable" aria-disabled="true">
            {product.action}
            <ArrowRight size={17} aria-hidden="true" />
          </span>
          {product.unavailableNote ? <p className="product-soon">{product.unavailableNote}</p> : null}
        </>
      ) : (
        <a
          className="button button-primary"
          href={product.externalUrl ?? "#request"}
          target={product.externalUrl ? "_blank" : undefined}
          rel={product.externalUrl ? "noreferrer" : undefined}
          onClick={() => {
            if (!product.externalUrl) {
              window.dispatchEvent(
                new CustomEvent(SET_INTEREST_EVENT, {
                  detail: { interest: formInterest, format: product.format },
                }),
              );
            }
          }}
        >
          {product.action}
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      )}
      {product.note ? <p className="product-note">{product.note}</p> : null}
    </article>
  );
}
