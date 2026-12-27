import { ArrowRight, RefreshCw } from "lucide-react";
import { meetingJourney } from "@/lib/site-data";

const BALL: Record<string, string> = {
  "З": "/ball-z.webp",
  "М": "/ball-m.webp",
  "І": "/ball-i.webp",
  "С": "/ball-s.webp",
  "Т": "/ball-t.webp",
};

// Фрази, які виділяємо жирним у текстах кроків.
const BOLD: Record<string, string> = {
  "З": "стало краще",
  "Т": "30 днів",
};

function withBold(text: string, phrase?: string) {
  if (!phrase || !text.includes(phrase)) return text;
  const [before, after] = text.split(phrase);
  return (
    <>
      {before}
      <strong>{phrase}</strong>
      {after}
    </>
  );
}

export function MeetingDiagram() {
  return (
    <figure className="meeting-journey">
      <figcaption>{meetingJourney.title}</figcaption>
      <ol className="meeting-journey-stops">
        <span className="meeting-journey-line" aria-hidden="true">
          <svg viewBox="0 0 100 48" preserveAspectRatio="none">
            <path d="M0 24 C 6 6, 14 42, 25 24 S 44 6, 55 24 S 78 42, 100 24" />
          </svg>
        </span>
        {meetingJourney.steps.map((step) => (
          <li key={step.letter}>
            <div className="meeting-journey-marker" aria-hidden="true">
              <img src={BALL[step.letter]} alt="" width={96} height={96} loading="lazy" />
            </div>
            <p className="meeting-journey-number">{meetingJourney.meetingLabel} {step.meeting}</p>
            <h4>{step.title}</h4>
            <p className="meeting-journey-description">{withBold(step.text, BOLD[step.letter])}</p>
          </li>
        ))}
      </ol>
      <div className="meeting-journey-practice">
        <RefreshCw size={30} aria-hidden="true" />
        <div className="meeting-journey-practice-text">
          <h4>{meetingJourney.practiceTitle}</h4>
          <p>{meetingJourney.practiceText}</p>
        </div>
        <div className="meeting-journey-cycle">
          {meetingJourney.practiceCycle.map((item, index) => (
            <span key={item}>
              {index > 0 ? <ArrowRight size={18} aria-hidden="true" /> : null}
              <b>{item}</b>
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
