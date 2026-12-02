"use client";

// ==========================================================
// Tack-sidan – visar vad som skickades (sparat av useFormSubmit).
// Utan sparad data står standardtexten kvar.
// ==========================================================

import Link from "next/link";
import { useEffect, useState } from "react";
import { INSTAGRAM_URL, PICKUP } from "@/lib/data/config";
import { getProduct } from "@/lib/data/products";
import { formatKr } from "@/lib/format";
import { readLastSubmission, type LastSubmission } from "@/lib/last-submission";
import type { PickupKey } from "@/lib/types";
import PlaceholderIcon from "./PlaceholderIcon";

export default function TackContent() {
  const [d, setD] = useState<Partial<LastSubmission>>({});

  // sessionStorage finns bara i webbläsaren – läses efter första renderingen
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setD(readLastSubmission());
  }, []);

  const name = d.name ? ` ${d.name}` : "";
  const mail = d.email ? <> till <strong>{d.email}</strong></> : null;

  let title: React.ReactNode = "Tack – vi hörs snart!";
  let text: React.ReactNode = "Ditt meddelande är skickat. Du får en bekräftelse på mejlen.";
  let moreHref = "/lampor";
  let moreLabel = "Se fler lampor";
  let summary: React.ReactNode = null;

  if (d.type === "booking") {
    const p = getProduct(d.product);
    const pick = PICKUP[d.pickup as PickupKey] ?? Object.values(PICKUP)[0];
    const isLamp = !p || p.category === "lampa";

    title = <>Tack{name} –<br />{isLamp ? "lampan" : "vasen"} är din!</>;
    text = <>{p ? p.name : "Produkten"} är nu bokad i ditt namn. Vi har skickat en bekräftelse med alla detaljer{mail}.</>;
    moreHref = isLamp ? "/lampor" : "/vaser";
    moreLabel = isLamp ? "Se fler lampor" : "Se fler vaser";

    if (p) {
      summary = (
        <div className="summary-card">
          <div className="summary-head">
            <div className="summary-thumb placeholder">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image ? <img src={p.image} alt="" /> : <PlaceholderIcon />}
            </div>
            <div>
              <h2>{p.name}</h2>
              <p className="price">{formatKr(p.price)}</p>
            </div>
          </div>
          <dl className="summary-list">
            <div><dt>Hämtas i</dt><dd>{pick.place}</dd></div>
            <div><dt>När</dt><dd>{pick.when}</dd></div>
            <div><dt>Betalning</dt><dd>Swish till Anne när du hämtar</dd></div>
          </dl>
        </div>
      );
    }
  } else if (d.type === "special") {
    title = <>Tack{name} –<br />vi hörs snart!</>;
    text = <>Din förfrågan är skickad. Du får en bekräftelse{mail}, och Anne hör av sig med förslag och pris.</>;
  }

  return (
    <section className="section tack" id="tack">
      <div className="container tack-inner">
        <span className="tack-check" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </span>
        <h1 className="page-title">{title}</h1>
        <p className="lead">{text}</p>

        {summary}

        <div className="btn-row">
          <Link href={moreHref} className="btn btn-dark">{moreLabel}</Link>
          <a href={INSTAGRAM_URL} className="btn btn-outline" target="_blank" rel="noopener">Följ på Instagram</a>
        </div>
      </div>
    </section>
  );
}
