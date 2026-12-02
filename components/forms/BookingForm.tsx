"use client";

// Bokningsformuläret på produktsidan.

import { PICKUP } from "@/lib/data/config";
import type { Product } from "@/lib/types";
import FormError from "./FormError";
import { useFormSubmit } from "./useFormSubmit";

export default function BookingForm({ product: p, noun }: { product: Product; noun: string }) {
  const { onSubmit, validated, sending, error } = useFormSubmit("booking");

  return (
    <form className={`form-card${validated ? " was-validated" : ""}`} noValidate onSubmit={onSubmit}>
      <h2>Boka {noun}</h2>
      <p className="muted small">
        Fyll i dina uppgifter så reserveras {noun} direkt i ditt namn. Bokningen gäller i 7 dagar.
      </p>
      <input type="hidden" name="produkt" value={p.id} />
      <input type="hidden" name="_subject" value={`Ny bokning: ${p.name}`} />

      <div className="field-row">
        <label className="field">
          <span>Namn</span>
          <input type="text" name="namn" autoComplete="name" placeholder="Sara Lindqvist" required />
        </label>
        <label className="field">
          <span>Telefon</span>
          <input type="tel" name="telefon" autoComplete="tel" placeholder="070-123 45 67" required />
        </label>
      </div>
      <label className="field">
        <span>E-post</span>
        <input type="email" name="epost" autoComplete="email" placeholder="sara@exempel.se" required />
      </label>

      <fieldset className="field">
        <legend>Var vill du hämta?</legend>
        <div className="choice-row">
          {Object.entries(PICKUP).map(([key, o], i) => (
            <label key={key} className="choice">
              <input type="radio" name="hamtning" value={key} defaultChecked={i === 0} required />
              <span className="choice-body">
                <strong>{o.label}</strong>
                <small>{o.hint}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>Meddelande (valfritt)</span>
        <textarea name="meddelande" rows={3} placeholder="Något Anne behöver veta?"></textarea>
      </label>

      <label className="check">
        <input type="checkbox" name="godkannande" required />
        <span>Jag godkänner att mina uppgifter sparas för bokningen.</span>
      </label>

      <FormError show={error} />
      <button type="submit" className="btn btn-dark btn-block" disabled={sending}>
        {sending ? "Skickar …" : `Boka ${p.name}`}
      </button>
      <p className="form-note">Ingen betalning nu – du Swishar när du hämtar</p>
    </form>
  );
}
