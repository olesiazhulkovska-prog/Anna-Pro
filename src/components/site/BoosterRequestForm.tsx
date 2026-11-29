import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { boosterFormCopy as copy } from "@/lib/site-data";
import { boosterRequestSchema } from "@/lib/booster-schema";
import { submitBoosterRequest } from "@/lib/booster.functions";

export function BoosterRequestForm({ program }: { program: "create" | "ceiling" }) {
  const submit = useServerFn(submitBoosterRequest);
  const id = useRef<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    id.current ??= crypto.randomUUID();
    const parsed = boosterRequestSchema.safeParse({
      id: id.current, name: fields.get("name"), contact: fields.get("contact"),
      task: fields.get("task"), program, consent: fields.get("consent") === "on",
      website: fields.get("website"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? copy.error);
      return;
    }
    setPending(true);
    setError("");
    try {
      const result = await submit({ data: parsed.data });
      if (result.ok) setSent(true);
      else setError(result.error ?? copy.error);
    } catch {
      setError(copy.error);
    } finally {
      setPending(false);
    }
  }

  return (
    <div id="booster-request" className="booster-request">
      <h3>{copy.title}</h3>
      {sent ? <div className="form-success" role="status"><span>{copy.success}</span><p>{copy.successText}</p></div> : (
        <form className="contact-form" onSubmit={onSubmit} aria-label={copy.title} aria-busy={pending}>
          <label>{copy.name}<input name="name" autoComplete="name" required maxLength={100} disabled={pending} /></label>
          <label>{copy.contact}<input name="contact" placeholder={copy.contactPlaceholder} required maxLength={255} disabled={pending} /></label>
          <label className="form-wide">{copy.task}<textarea name="task" placeholder={copy.taskPlaceholder} rows={5} required minLength={10} maxLength={2000} disabled={pending} /></label>
          <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
          <label className="form-wide booster-consent"><input type="checkbox" name="consent" required disabled={pending} /><span>{copy.consent} · <Link to="/privacy">{copy.privacy}</Link></span></label>
          {error ? <p className="form-wide booster-error" role="alert">{error}</p> : null}
          <button className="button button-primary" type="submit" disabled={pending}>{pending ? copy.submitting : copy.submit}<ArrowRight size={17} aria-hidden="true" /></button>
        </form>
      )}
    </div>
  );
}