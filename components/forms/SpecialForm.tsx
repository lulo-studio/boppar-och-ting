"use client";

// Formuläret på Specialbeställning.

import ColorStudio from "./ColorStudio";
import Dropzone from "./Dropzone";
import FormError from "./FormError";
import { useFormSubmit } from "./useFormSubmit";

export default function SpecialForm() {
  const { onSubmit, validated, sending, error } = useFormSubmit("special");

  return (
    <form
      className={`form-card${validated ? " was-validated" : ""}`}
      noValidate
      encType="multipart/form-data"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="_subject" value="Ny specialbeställning" />

      <div className="field-row">
        <label className="field">
          <span>Namn</span>
          <input type="text" name="namn" autoComplete="name" placeholder="Förnamn Efternamn" required />
        </label>
        <label className="field">
          <span>E-post</span>
          <input type="email" name="epost" autoComplete="email" placeholder="namn@exempel.se" required />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Telefon</span>
          <input type="tel" name="telefon" autoComplete="tel" placeholder="070-123 45 67" />
        </label>
        <label className="field">
          <span>När behöver du den? (valfritt)</span>
          <input type="text" name="nar" placeholder="t.ex. till en födelsedag 12/2" />
        </label>
      </div>

      <fieldset className="field">
        <legend>Vad vill du ha?</legend>
        <div className="opts">
          <label className="opt"><input type="radio" name="typ" value="lampa" defaultChecked /><span>Lampa</span></label>
          <label className="opt"><input type="radio" name="typ" value="vas" /><span>(.)(.) Vas</span></label>
          <label className="opt"><input type="radio" name="typ" value="annat" /><span>Något annat</span></label>
        </div>
      </fieldset>

      <ColorStudio />

      <fieldset className="field">
        <legend>Ungefärlig storlek</legend>
        <div className="opts">
          <label className="opt"><input type="radio" name="storlek" value="liten" /><span>Liten · ca 15 cm</span></label>
          <label className="opt"><input type="radio" name="storlek" value="mellan" defaultChecked /><span>Mellan · ca 22 cm</span></label>
          <label className="opt"><input type="radio" name="storlek" value="stor" /><span>Stor · ca 30 cm</span></label>
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Har du ett eget glas du vill använda?</legend>
        <div className="choice-row">
          <label className="choice">
            <input type="radio" name="eget_glas" value="ja" />
            <span className="choice-body"><strong>Ja, jag har ett eget glas</strong><small>T.ex. mormors gamla skål</small></span>
          </label>
          <label className="choice">
            <input type="radio" name="eget_glas" value="nej" defaultChecked />
            <span className="choice-body"><strong>Nej, Anne får välja</strong><small>Hon har många loppisfynd</small></span>
          </label>
        </div>
        <p className="field-hint">
          Tänk på att ljuspucken måste få plats och att alla former inte är lätta att måla. Berätta om ditt glas så
          tittar jag på det.
        </p>
      </fieldset>

      <label className="field">
        <span>Beskriv din idé</span>
        <textarea
          name="ide"
          rows={4}
          placeholder="Berätta fritt – vem är den till, vilken känsla, vilket rum ska den stå i?"
          required
        ></textarea>
      </label>

      <Dropzone name="bild" />

      <FormError show={error} />
      <button type="submit" className="btn btn-dark btn-block btn-lg" disabled={sending}>
        {sending ? "Skickar …" : "Skicka förfrågan"}
      </button>
      <p className="form-note">Du får en bekräftelse på mejlen direkt, och Anne hör av sig med förslag.</p>
    </form>
  );
}
