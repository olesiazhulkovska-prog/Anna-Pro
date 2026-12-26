import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { contacts, formatOptions, interestOptions, SET_INTEREST_EVENT } from "@/lib/site-data";

export function ContactForm({
  defaultInterest = "",
  defaultFormat = "",
  compact = false,
}: {
  defaultInterest?: string | undefined;
  defaultFormat?: string | undefined;
  compact?: boolean;
}) {
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState(defaultInterest);
  const [format, setFormat] = useState(defaultFormat);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qInterest = params.get("interest");
    if (qInterest && interestOptions.includes(qInterest)) setInterest(qInterest);
    const qFormat = params.get("format");
    if (qFormat && formatOptions.includes(qFormat)) setFormat(qFormat);
    const onSet = (e: Event) => {
      const detail = (e as CustomEvent<{ interest: string; format?: string }>).detail;
      setInterest(detail.interest);
      if (detail.format) setFormat(detail.format);
    };
    window.addEventListener(SET_INTEREST_EVENT, onSet);
    return () => window.removeEventListener(SET_INTEREST_EVENT, onSet);
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span>Запит отримано</span>
        <p>Дякую! Я отримала твій запит і відповім протягом 2 робочих днів у Telegram або на пошту</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        Ім’я
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Telegram або email
        <input name="contact" placeholder="@username або email" required />
      </label>
      {compact ? null : (
        <>
      <label>
        З чим приходиш
        <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
          <option value="">Обери варіант</option>
          {interestOptions.map((o) => (
            <option value={o} key={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
      <label>
        Формат
        <select name="format" value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="">Обери варіант</option>
          {formatOptions.map((o) => (
            <option value={o} key={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
        </>
      )}
      <label className="form-wide">
        Що зараз відбувається? <span>(необов’язково)</span>
        <textarea name="comment" rows={4} />
      </label>
      <button className="button button-primary" type="submit">
        Надіслати запит
      </button>
      <p className="form-consent">
        {compact ? (
          <>
            Або одразу{" "}
            <a href={contacts.telegram} target="_blank" rel="noreferrer">
              <strong>напиши в Telegram</strong>
            </a>
            .{" "}
          </>
        ) : null}
        Надсилаючи форму, ти погоджуєшся з <Link to="/privacy">політикою конфіденційності</Link>
      </p>
    </form>
  );
}
