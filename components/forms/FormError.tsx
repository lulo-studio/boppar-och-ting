import { CONTACT_EMAIL } from "@/lib/data/config";

/** Felrutan som visas om formuläret inte gick att skicka. */
export default function FormError({ show }: { show: boolean }) {
  return (
    <p className="form-error" hidden={!show}>
      Något gick fel – försök igen eller mejla <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
    </p>
  );
}
