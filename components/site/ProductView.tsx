"use client";

// ==========================================================
// Produktsidan – /produkt?id=hallonsvampen
// id:t läses i webbläsaren, så sidan finns som EN statisk fil (produkt.html).
// ==========================================================

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import BookingForm from "@/components/forms/BookingForm";
import { getProduct, getProducts } from "@/lib/data/products";
import { formatKr } from "@/lib/format";
import type { Product } from "@/lib/types";
import PlaceholderIcon from "./PlaceholderIcon";
import { useDocumentTitle } from "./useDocumentTitle";

const LAMP_DESC =
  "Återbrukat glas från loppis, handmålat och med en sladdlös ljuspuck som du styr med fjärrkontroll. Ställ den på byrån, i fönstret eller på middagsbordet.";
const VASE_DESC = "Återbrukad kruka klädd i lufttorkande lera. En del av priset går till Bröstcancerförbundet.";

export default function ProductView() {
  const id = useSearchParams().get("id");
  const p = getProduct(id);
  useDocumentTitle(p ? `${p.name} – Boppar & ting` : null);

  if (!p) {
    return (
      <div className="container not-found">
        <h1 className="page-title">Produkten hittades inte</h1>
        <p className="lead">Den kanske har bytt namn eller tagits bort.</p>
        <Link href="/produkter" className="btn btn-dark">Se alla produkter</Link>
      </div>
    );
  }

  // key: galleriet börjar om på första bilden när man byter produkt
  return <ProductDetails key={p.id} p={p} />;
}

function Media({ src, alt, lazy }: { src: string | null; alt: string; lazy?: boolean }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading={lazy ? "lazy" : undefined} />
  ) : (
    <>
      <PlaceholderIcon />
      <span>Produktbild</span>
    </>
  );
}

function Badge({ sold, pdp }: { sold: boolean; pdp?: boolean }) {
  if (sold) return <span className={`badge badge--sold${pdp ? " badge--static" : ""}`}>Såld</span>;
  return (
    <span className={pdp ? "badge badge--static badge--soft" : "badge"}>
      <i className="dot"></i>Tillgänglig
    </span>
  );
}

function ProductDetails({ p }: { p: Product }) {
  const [active, setActive] = useState(0);

  const isLamp = p.category === "lampa";
  const noun = isLamp ? "lampan" : "vasen";
  const desc = p.desc || (isLamp ? LAMP_DESC : VASE_DESC);
  const features = [
    `Höjd ca ${p.size} cm`,
    ...(isLamp
      ? ["Sladdlös ljuspuck med fjärrkontroll", "Återbrukat glas, handmålad fot"]
      : ["Återbrukad kruka klädd i lufttorkande lera", "En del går till Bröstcancerförbundet"]),
    "Unikt exemplar – finns bara en",
  ];

  // Galleri: riktiga bilder om de finns, annars 4 platshållare
  const imgs: (string | null)[] = p.images?.length ? p.images : p.image ? [p.image] : [null, null, null, null];

  const related = getProducts()
    .filter((x) => x.category === p.category && x.id !== p.id)
    .sort((a, b) => Number(a.sold) - Number(b.sold) || b.added.localeCompare(a.added))
    .slice(0, 4);

  return (
    <>
      <div className="container">
        <p className="breadcrumb">
          <Link href={isLamp ? "/lampor" : "/vaser"}>{isLamp ? "Lampor" : "(.)(.) Vaser & Krukor"}</Link>
          <span>/</span>
          {p.name}
        </p>

        <div className="pdp">
          <div className="gallery">
            <div className="gallery-main placeholder">
              <Media src={imgs[active]} alt={p.name} />
            </div>
            <div className="gallery-thumbs">
              {imgs.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  className={`gallery-thumb placeholder${i === active ? " is-active" : ""}`}
                  aria-label={`Visa bild ${i + 1}`}
                  onClick={() => setActive(i)}
                >
                  <Media src={src} alt={p.name} />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info">
            <Badge sold={p.sold} pdp />
            <h1 className="pdp-title">{p.name}</h1>
            <p className="pdp-price">{formatKr(p.price)}</p>
            <p className="pdp-desc">{desc}</p>
            <ul className="pdp-features">
              {features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            {!p.sold && (
              <ol className="mini-steps">
                <li><span>1</span>Boka här på sidan</li>
                <li><span>2</span>Du får ett mejl med alla detaljer</li>
                <li><span>3</span>Hämta och Swisha på plats</li>
              </ol>
            )}

            {p.sold ? (
              <div className="form-card sold-card">
                <h2>{p.name} är såld</h2>
                <p className="muted">Varje exemplar finns bara en gång – men Anne gör gärna något liknande åt dig.</p>
                <Link href="/specialbestallning" className="btn btn-dark btn-block">Beställ något liknande</Link>
              </div>
            ) : (
              <BookingForm product={p} noun={noun} />
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section--sand related">
          <div className="container">
            <h2 className="section-title">Fler {isLamp ? "lampor" : "vaser"} du kanske gillar</h2>
            <div className="product-grid">
              {related.map((r) => (
                <Link
                  key={r.id}
                  className={`product product--link${r.sold ? " is-sold" : ""}`}
                  href={`/produkt?id=${encodeURIComponent(r.id)}`}
                >
                  <div className="product-media placeholder">
                    <Badge sold={r.sold} />
                    <Media src={r.image} alt={r.name} lazy />
                  </div>
                  <div className="product-body">
                    <h3>{r.name}</h3>
                    <span className="price">{formatKr(r.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
