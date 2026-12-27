import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  packagingSession,
  selfStudy,
  siteLabels,
  story,
  SET_INTEREST_EVENT,
  type SelfStudyItem,
  type StatePath,
  type Step,
} from "@/lib/site-data";
import { ContactForm } from "./ContactForm";
import { BoosterRequestForm } from "./BoosterRequestForm";
import { MeetingDiagram } from "./MeetingDiagram";
import { portraitUrl } from "@/lib/site-images";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export type NotFitItem = { text: string; linkLabel: string; to: StatePath };

export function NotFitText({ item }: { item: NotFitItem }) {
  return (
    <>
      {item.text}{" "}
      <Link to={item.to} className="inline-link">
        {item.linkLabel}
      </Link>
    </>
  );
}

import { StepArt } from "./StepArt";

export function StepsList({ steps }: { steps: Step[] }) {
  return (
    <ol className="steps-list">
      {steps.map((step, i) => (
        <li key={step.title}>
          <span className="step-badge">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {step.diagram === "meetings" ? <MeetingDiagram /> : null}
          </div>
          <StepArt index={i} />
        </li>
      ))}
    </ol>
  );
}

export function RequestSection({ interest, compact = false }: { interest?: string; compact?: boolean }) {
  return (
    <section className="request-section request-section--home" id="request">
      <div className="request-copy">
        <h2>Не обов’язково вже знати, куди йти</h2>
        <div className="request-sub">{siteLabels.finalIntro}</div>
        <p>Кілька речень достатньо. Я відповім протягом 2 робочих днів</p>
      </div>
      <ContactForm defaultInterest={interest} compact={compact} />
    </section>
  );
}

export function DiagnosticSection({ interest }: { interest: string }) {
  return (
    <section className="extra-section diagnostic-section">
      <Eyebrow>Безкоштовна діагностика</Eyebrow>
      <h2>Діагностика: зрозуміємо, чи можу я тобі допомогти</h2>
      <p>
        Це не консультація і не пробна сесія. Це 40 хвилин, щоб разом подивитися на твою ситуацію і
        чесно вирішити, чи варто нам працювати разом
      </p>
      <h3 className="sub-heading">Що відбувається</h3>
      <StepsList
        steps={[
          {
            title: "Анкета",
            text: "До зустрічі ти заповнюєш коротку анкету, щоб не витрачати час на формальності",
          },
          {
            title: "Зустріч",
            text: "На зустрічі ми розбираємося, що зараз відбувається, що ти вже пробувала і чого хочеш через кілька місяців",
          },
          {
            title: "Наступний крок",
            text: "Наприкінці я чесно скажу, що бачу, і запропоную наступний крок",
          },
        ]}
      />
      <h3 className="sub-heading">З чим можна вийти</h3>
      <div className="outcome-cards">
        <div>
          <h4>Індивідуальна програма тобі підходить</h4>
          <p>Я покажу, як вона виглядатиме саме для твого запиту</p>
        </div>
        <div>
          <h4>Тобі краще підійде інший формат</h4>
          <p>Коротший, груповий чи самостійний — я підкажу який</p>
        </div>
        <div>
          <h4>Зараз не найкращий момент</h4>
          <p>І це теж чесна відповідь: скажу, що варто зробити спершу</p>
        </div>
      </div>
      <p>У будь-якому разі ти підеш з точнішим розумінням своєї ситуації</p>
      <a
        className="button button-primary"
        href="#request"
        onClick={() =>
          window.dispatchEvent(new CustomEvent(SET_INTEREST_EVENT, { detail: { interest } }))
        }
      >
        Записатися на діагностику
      </a>
    </section>
  );
}

function SelfStudyButton({ item }: { item: SelfStudyItem }) {
  if (!item.active || !item.url) {
    return (
      <>
        <button type="button" className="button button-unavailable" disabled>
          {item.action}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
        <p className="product-soon">{selfStudy.soonNote}</p>
      </>
    );
  }
  return (
    <a className="button button-primary" href={item.url} target="_blank" rel="noreferrer">
      {item.action}
      <ArrowRight size={17} aria-hidden="true" />
    </a>
  );
}

function SelfStudyCard({ item, highlight }: { item: SelfStudyItem; highlight?: boolean }) {
  return (
    <article
      className={`product-card product-featured selfstudy-card${highlight ? " product-highlight" : ""}`}
    >
      {item.badge ? <span className="status">{item.badge}</span> : null}
      <h3>{item.title}</h3>
      <p className="product-description">{item.description}</p>
      <p className="selfstudy-price">{item.price}</p>
      <SelfStudyButton item={item} />
    </article>
  );
}

export function SelfStudySection() {
  return (
    <section className="products-section selfstudy-section" id="self-study">
      <div className="section-intro">
        <Eyebrow>{selfStudy.eyebrow}</Eyebrow>
        <h2>{selfStudy.title}</h2>
        <p>{selfStudy.subtitle}</p>
      </div>
      <div className="selfstudy-grid">
        {selfStudy.items.map((item) => (
          <SelfStudyCard item={item} key={item.title} />
        ))}
        <SelfStudyCard item={selfStudy.bundle} highlight />
      </div>
      <p className="selfstudy-bundle-note">{selfStudy.bundleNote}</p>
    </section>
  );
}

export function StoryBlock() {
  return (
    <section className="steps-section personal-story">
      <div>
        <h2>{story.title}</h2>
        <p>{story.short}</p>
      </div>
      <img src={portraitUrl} alt="Анна Саєнко" loading="lazy" />
    </section>
  );
}

export function PackagingSection({
  variant,
}: {
  variant: keyof typeof packagingSession.text;
  interest?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <section className="steps-section packaging-section">
      <div className="section-intro">
        <Eyebrow>{packagingSession.eyebrow}</Eyebrow>
        <h2>{packagingSession.title}</h2>
      </div>
      <article className="product-card product-featured">
        <p className="product-description">
          {packagingSession.description}. {packagingSession.text[variant]}
        </p>
        <p className="product-terms">{packagingSession.terms}</p>
        <button
          type="button"
          className="button button-primary"
          aria-expanded={open}
          aria-controls="booster-request"
          onClick={() => setOpen((v) => !v)}
        >
          {packagingSession.action}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </article>
      {open ? <BoosterRequestForm program={variant} /> : null}
    </section>
  );
}
