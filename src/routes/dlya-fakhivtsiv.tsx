import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { Eyebrow, RequestSection } from "@/components/site/blocks";
import { pageDescriptions, pageMeta, products, siteLabels, specialistsCoursesNote } from "@/lib/site-data";
import { portraitUrl } from "@/lib/site-images";

export const Route = createFileRoute("/dlya-fakhivtsiv")({
  head: () => ({
    meta: pageMeta(`${siteLabels.experts} — курси Анни Саєнко`, pageDescriptions.specialists),
  }),
  component: SpecialistsPage,
});

function SpecialistsPage() {
  return (
    <main id="main-content" className="direction-page tone-create">
      <section className="direction-hero">
        <div className="direction-hero-inner">
          <Eyebrow>ЗМІСТ для роботи з клієнтами</Eyebrow>
          <h1 className="school-title">{siteLabels.experts}</h1>
          <svg className="hand-underline" viewBox="0 0 220 14" aria-hidden="true">
            <path d="M2 9 C 40 2, 80 13, 120 6 S 190 3, 218 8" />
          </svg>
          <p className="direction-lead">{pageDescriptions.specialists}</p>
          <p className="script-note">
            почнімо з того, де ти зараз{" "}
            <svg viewBox="0 0 60 30" aria-hidden="true">
              <path d="M2 4 C 20 4, 40 10, 50 24 M 42 22 L 51 25 L 52 15" />
            </svg>
          </p>
          <a className="button button-primary" href="#request">
            Повідомити про старт
          </a>
        </div>
      </section>
      <section className="products-section">
        <div className="products-grid">
          <ProductCard product={products.specialistsOps} />
          <ProductCard product={products.specialistsContent} />
        </div>
        <p className="section-outcome">{specialistsCoursesNote}</p>
      </section>
      <section className="steps-section">
        <div className="section-intro">
          <Eyebrow>Авторка</Eyebrow>
          <h2>Хто веде</h2>
        </div>
        <div className="authors-grid">
          <article className="author-card">
            <img src={portraitUrl} alt="Анна Саєнко" loading="lazy" />
            <h3>Анна Саєнко</h3>
            <p>
              Я сама пройшла шлях від поліції до ІТ і знаю, як це — змінювати кар'єру, коли вже багато
              чого досягла. Зараз я Senior Talent Success Lead у SoftServe, кар'єрна консультантка і
              коуч за стандартами ICF
            </p>
          </article>
        </div>
      </section>
      <section className="bridge-row">
        <p>
          Не впевнена, чи власна практика — це твоє? Почни з{" "}
          <Link to="/khochu-stvoryty" className="inline-link">
            безкоштовної діагностики
          </Link>
          
        </p>
      </section>
      <RequestSection interest="Курси для фахівців" />
    </main>
  );
}
