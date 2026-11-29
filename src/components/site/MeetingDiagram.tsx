import { ArrowRight, RefreshCw } from "lucide-react";
import { meetingJourney } from "@/lib/site-data";

export function MeetingDiagram() {
  return (
    <figure className="meeting-journey">
      <figcaption>{meetingJourney.title}</figcaption>
      <ol className="meeting-journey-stops">
        {meetingJourney.steps.map((step) => (
          <li key={step.letter}>
            <div className="meeting-journey-marker" aria-hidden="true">{step.letter}</div>
            <p className="meeting-journey-number">{meetingJourney.meetingLabel} {step.meeting}</p>
            <h4>{step.title}</h4>
            <p className="meeting-journey-description">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="meeting-journey-practice">
        <RefreshCw size={22} aria-hidden="true" />
        <div>
          <h4>{meetingJourney.practiceTitle}</h4>
          <p>{meetingJourney.practiceText}</p>
          <div className="meeting-journey-cycle">
            {meetingJourney.practiceCycle.map((item, index) => (
              <span key={item}>
                {index > 0 ? <ArrowRight size={16} aria-hidden="true" /> : null}
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}