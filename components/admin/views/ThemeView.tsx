"use client";

// Vy: Färgtema   #fargtema

import { useState } from "react";
import { Store } from "@/lib/admin/store";
import type { ThemeId } from "@/lib/types";
import { useAdminUI } from "../AdminUI";

const THEMES: { id: ThemeId; name: string; desc: string; bar: string }[] = [
  {
    id: "standard",
    name: "Standard",
    desc: "Plommon och röd-rosa. Används till vardags.",
    bar: "För varje såld lampa och (.)(.) vas skänks en del…",
  },
  {
    id: "rosa",
    name: "Bröstcancer-tema",
    desc: "Mer rosa. Passar bra under Rosa oktober och andra insamlingar till bröstcancerforskningen.",
    bar: "Rosa oktober – stötta bröstcancerforskningen ♡",
  },
];

/** Liten skiss av hemsidan i temats färger. */
function Mock({ id, bar }: { id: ThemeId; bar: string }) {
  return (
    <div className={`a-theme-mock a-theme-mock--${id}`} aria-hidden="true">
      <div className="m-bar">{bar}</div>
      <div className="m-head">
        <span className="m-logo"></span>
        <span className="m-brand">Boppar &amp; ting</span>
        <span className="m-btn">Specialbeställ</span>
      </div>
      <div className="m-hero">
        <div>
          <p className="m-h1">Gamla ting<br /><em>Nya liv</em></p>
          <span className="m-cta">Se lamporna</span>
        </div>
        <span className="m-img"></span>
      </div>
      <div className="m-cards"><span></span><span></span><span></span></div>
    </div>
  );
}

export default function ThemeView() {
  const { toast } = useAdminUI();
  const active = Store.theme();
  const [chosen, setChosen] = useState<ThemeId>(active);

  const save = () => {
    Store.saveTheme(chosen);
    toast(`${THEMES.find((t) => t.id === chosen)!.name} är nu aktivt`);
  };

  return (
    <section className="admin-view">
      <header className="admin-head">
        <div>
          <h1>Färgtema</h1>
          <p>Välj hur hemsidan ser ut. Ändringen syns direkt för alla besökare.</p>
        </div>
      </header>

      <div className="a-themes" role="radiogroup" aria-label="Färgtema">
        {THEMES.map((t) => (
          <label key={t.id} className={`a-theme${t.id === chosen ? " is-chosen" : ""}`}>
            <Mock id={t.id} bar={t.bar} />
            <span className="a-theme-foot">
              <input type="radio" name="theme" value={t.id} checked={t.id === chosen} onChange={() => setChosen(t.id)} />
              <span className="a-theme-text">
                <strong>{t.name}</strong>
                <small>{t.desc}</small>
              </span>
              <span className="pill pill--booked a-theme-active" hidden={t.id !== active}>Aktivt nu</span>
            </span>
          </label>
        ))}
      </div>

      <div className="a-more-themes">
        <strong>Fler teman kommer</strong>
        <p>Längre fram kan fler teman läggas till, t.ex. ett för Barncancerfonden, och temat kan bytas automatiskt vissa månader.</p>
      </div>

      <div className="btn-row">
        <a className="btn btn-outline a-btn-white" href={`/?tema=${chosen}`} target="_blank" rel="noopener">
          Förhandsgranska hemsidan
        </a>
        <button type="button" className="btn btn-dark" disabled={chosen === active} onClick={save}>Spara</button>
      </div>
    </section>
  );
}
