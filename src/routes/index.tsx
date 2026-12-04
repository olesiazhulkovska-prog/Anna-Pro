import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BadgeCheck, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import {
  about,
  clients,
  closingLine,
  contacts,
  exploreState,
  journey,
  methodology,
  methodologyBasis,
  methodologyFinal,
  methodologyIntro,
  SET_INTEREST_EVENT,
  authorRoles,
  stateGroups,
  siteLabels,
  statesIntro,
  story,
} from "@/lib/site-data";
import { certificates, heroPhotoUrl } from "@/lib/site-images";
import { Eyebrow, RequestSection } from "@/components/site/blocks";
import notebookAsset from "@/assets/site/methodology-notebook-desk.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Анна Саєнко — новий зміст у роботі для амбітних професіоналів" },
      {
        name: "description",
        content:
          "Допомагаю амбітним професіоналам знаходити новий зміст у роботі: екологічно будуємо кар'єрну стратегію, спираючись на свої сильні сторони",
      },
      { property: "og:title", content: "Допомагаю амбітним професіоналам знаходити новий зміст у роботі" },
      {
        property: "og:description",
        content:
          "Екологічно будувати кар'єрну стратегію, шукати свої «хочу» та «можу», виходити з глухих кутів і стабільно рости, спираючись на свої сильні сторони",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroPhotoUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroPhotoUrl },
    ],
  }),
  component: HomePage,
});

function StatesSection() {
  return (
    <section className="states-section" id="states">
      <div className="section-intro">
        <h2>Що з тобою зараз?</h2>
        <p>{statesIntro}</p>
      </div>
      <div className="state-groups">
        {stateGroups.map((group, gi) => (
          <div className="state-group" key={group.title}>
            <div className="state-group-head">
              <span className="state-group-index">0{gi + 1}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="state-group-cards" data-count={group.states.length}>
              {group.states.map((state) => (
                <Link to={state.to} className="state-card" key={state.id}>
                  <span className="state-card-front" aria-hidden="true" />
                  <span className="state-card-title">
                    <span className="state-card-name">{state.name}</span>
                    {state.note ? <span className="state-card-note">{state.note}</span> : null}
                  </span>
                  <p className="state-card-quote">{state.quote}</p>
                  <p className="state-card-description">{state.panelText}</p>
                  <span className="state-card-footer">
                    <span className="state-card-price">
                      {state.price}
                      {state.priceNote ? (
                        <span className="state-card-price-note">{state.priceNote}</span>
                      ) : null}
                    </span>
                    <span className="state-card-link">
                      <span className="state-link-label">Детальніше</span>{" "}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Link to={exploreState.to} className="explore-band">
        <span className="explore-band-label">Можна прийти з будь-якого стану</span>
        <span className="explore-band-main">
          <span className="state-card-name">{exploreState.name}</span>
          <span className="explore-band-quote">{exploreState.quote}</span>
        </span>
        <p className="explore-band-text">{exploreState.panelText}</p>
        <span className="state-card-footer">
          <span className="state-card-price">{exploreState.price}</span>
          <span className="state-card-link">
            Детальніше <ArrowRight size={16} aria-hidden="true" />
          </span>
        </span>
      </Link>
      <p className="states-fallback">
        Не впізнала себе?{" "}
        <a
          className="inline-link"
          href="#request"
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent(SET_INTEREST_EVENT, {
                detail: { interest: "Не знаю, допоможи обрати" },
              }),
            )
          }
        >
          Напиши — розберемося разом
        </a>
      </p>
    </section>
  );
}

const revealedOnce = new Set<string>();

/* Scroll reveal that survives re-renders: once a block has been shown it stays shown (no hide/replay flicker). */
function reveal(selector: string, threshold: number): (() => void) | undefined {
  if (typeof window === "undefined" || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
  let io: IntersectionObserver | undefined;
  let watched: Element | null = null;
  const apply = () => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    if (!el.classList.contains("anim-ready")) el.classList.add("anim-ready");
    if (revealedOnce.has(selector)) {
      if (!el.classList.contains("is-in")) el.classList.add("is-in");
      return;
    }
    if (el === watched) return;
    io?.disconnect();
    watched = el;
    io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        revealedOnce.add(selector);
        el.classList.add("is-in");
        io?.disconnect();
      }
    }, { threshold });
    io.observe(el);
  };
  apply();
  const mo = new MutationObserver(apply);
  mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  return () => { mo.disconnect(); io?.disconnect(); };
}

function HomePage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => { const tl = document.querySelector<HTMLElement>(".methodology-timeline"); if (!tl) return undefined; let timer: number | undefined; let frozen = false; const onScroll = () => { if (!frozen) { frozen = true; const held = tl.querySelector<HTMLElement>(".methodology-step:hover") ?? tl.querySelector<HTMLElement>(".methodology-step"); held?.classList.add("is-held"); tl.classList.add("is-freezing"); } window.clearTimeout(timer); timer = window.setTimeout(() => { frozen = false; tl.classList.remove("is-freezing"); tl.querySelectorAll(".is-held").forEach((el) => el.classList.remove("is-held")); }, 160); }; window.addEventListener("scroll", onScroll, { passive: true }); return () => { window.removeEventListener("scroll", onScroll); window.clearTimeout(timer); }; }, []);
  useEffect(() => {
    const stops = [reveal(".methodology-stands", 0.35), reveal(".journey-timeline", 0.3), reveal(".journey-cards", 0.2)];
    return () => stops.forEach((stop) => stop?.());
  }, []);
  const scroll = (dir: number) => {
    const track = trackRef.current;
    if (!track) return;
    const item = track.querySelector<HTMLElement>(".certificate-item");
    track.scrollBy({ left: dir * (item ? item.offsetWidth + 14 : 260), behavior: "smooth" });
  };
  const featured = certificates.slice(0, 4);
  const rest = certificates.slice(4);

  return (
    <main id="main-content" className="editorial-home">
      <section className="home-hero">
        <div className="hero-copy">
          <Eyebrow>{about.heroEyebrow}</Eyebrow>
          <h1>Допомагаю амбітним професіоналам знаходити <span className="hero-paper-phrase">новий зміст у роботі</span></h1>
          <p>
            Екологічно будувати кар'єрну стратегію, шукати свої «хочу» та «можу», виходити з глухих
            кутів, перепридумувати себе та стабільно рости, спираючись на свої сильні сторони
          </p>
          <a className="button button-primary" href="#states">
            Знайти свою точку <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-image-wrap">
          <img src={heroPhotoUrl} alt="Анна Саєнко, кар’єрна консультантка та коуч" />
          <div className="hero-caption">
            <div className="hero-caption-paper">
            <span>Анна Саєнко</span>
            <p>{about.heroRole}</p>
            </div>
          </div>
        </div>
      </section>

      <StatesSection />

      <section className="methodology-section" id="methodology">
        <figure className="methodology-editorial-photo" aria-hidden="true">
          <img src={notebookAsset.url} alt="" loading="lazy" />
        </figure>
        <div className="methodology-title">
          <Eyebrow>Авторська методологія</Eyebrow>
          <h2>ЗМІСТ: п'ять кроків, з яких складається зміна</h2>
          {methodologyIntro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ol className="methodology-timeline">
          {methodology.map((step) => (
            <li className="methodology-step" key={step.title}>
              <span className="methodology-letter">{step.letter}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="methodology-stands">
          <div className="methodology-basis">
          <h3 className="methodology-basis-title">{methodologyBasis.title}</h3>
          <div className="methodology-basis-grid">
            {methodologyBasis.items.map((item) => (
              <div className="methodology-basis-item" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="methodology-final">
          <p>{methodologyFinal}</p>
          <a className="button button-secondary" href="#states">
            Дізнатися більше <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-stage">
          <div className="about-image">
            <img src="/about-anna.jpg" alt="Портрет Анни Саєнко" />
          </div>
          <div className="about-copy">
            <Eyebrow>Про мене</Eyebrow>
            <h2>{about.name}</h2>
            <p className="about-role">{about.role}</p>
            <p className="about-lead">{about.lead}</p>
            <blockquote>{about.quote}</blockquote>
          </div>
          <div className="journey-section">
            <div className="journey-copy">
              <h2>{story.title}</h2>
              <div className="journey-cards">
                {[[0, 1], [2], [3]].map((indexes, n) => (
                  <article className="journey-card" key={n}>
                    <span className="journey-card-photo">
                      <img src={`/about-story-${n + 1}.jpg`} alt="" loading="lazy" />
                    </span>
                    <div className="journey-card-text">
                      {indexes.map((idx) => (
                        <p key={idx}>{story.paragraphs[idx]}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
              {story.paragraphs.slice(4).map((p) => (
                <p className="journey-note" key={p}>{p}</p>
              ))}
            </div>
            <ol className="journey-timeline">
              {journey.map((j) => (
                <li key={j.title}>
                  <h3>{j.title}</h3>
                  <p>{j.caption}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <section className="clients-section">
          <h2>{clients.title}</h2>
          <p className="clients-text">{clients.text}</p>
          <blockquote className="clients-closing">
            {closingLine.split("\n").map((line) => <span key={line}>{line}</span>)}
          </blockquote>
        </section>

        <p className="journey-link">
          <Link to="/uperlasia-v-steliu" className="inline-link">
            <span>{about.formatLabel}</span>
            <span className="journey-link-destination">{about.formatName} <ArrowRight size={18} aria-hidden="true" /></span>
          </Link>
        </p>
        <div className="stats-row stats-four">
          <div>
            <strong>16</strong>
            <span>років досвіду</span>
          </div>
          <div>
            <strong>700+</strong>
            <span>годин консультацій</span>
          </div>
          <div>
            <strong>80 тис.</strong>
            <span>читачів блогу</span>
          </div>
          <div className="stats-roles">
            {authorRoles.map((role) => (
              <p className="author-role" key={role}>
                <span className="author-role-mark" aria-hidden="true" />
                {role}
              </p>
            ))}
          </div>
        </div>
        <div className="certificates-row">
          <div className="certificates-head">
            <p className="certificates-label">
              <BadgeCheck size={16} aria-hidden="true" />
              Освіта і сертифікати
            </p>
            <button
              type="button"
              className="button button-text certificates-toggle"
              aria-expanded={showAll}
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "Згорнути" : "Показати всі"}{" "}
              <ChevronDown
                size={17}
                aria-hidden="true"
                style={{ transform: showAll ? "rotate(180deg)" : undefined }}
              />
            </button>
          </div>
          <div className="certificates-featured">
            {featured.map((c) => (
              <figure className="certificate-item" key={c.alt}>
                <img src={c.src} alt={c.alt} loading="lazy" />
                <figcaption>
                  <strong>{c.title}</strong>
                  <span>{c.issuer}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          {showAll ? (
            <div className="certificates-carousel">
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Попередні сертифікати"
                onClick={() => scroll(-1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <div className="certificates-track" ref={trackRef}>
                {rest.map((c) => (
                  <figure className="certificate-item" key={c.alt}>
                    <img src={c.src} alt={c.alt} loading="lazy" />
                    <figcaption>
                      <strong>{c.title}</strong>
                      <span>{c.issuer}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Наступні сертифікати"
                onClick={() => scroll(1)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className="final-cta">
        <Eyebrow>Почати можна звідси</Eyebrow>
        <h2>Не обов’язково вже знати, куди йти</h2>
        <p>{siteLabels.finalIntro}</p>
        <div className="cta-actions">
          <a className="button button-primary" href="#request">
            Розкажи, де ти зараз <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={contacts.telegram} target="_blank" rel="noreferrer">
            Поставити запитання в Telegram <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <RequestSection interest="Не знаю, допоможи обрати" />
    </main>
  );
}
