import Link from "next/link";
import { formatKr } from "@/lib/format";
import type { Product } from "@/lib/types";
import PlaceholderIcon from "./PlaceholderIcon";

const meta = (p: Product) => `${p.category === "lampa" ? "Lampa" : "Vas i lera"} · ca ${p.size} cm`;

// Produktkortet i alla listor (startsidan, Lampor, Vaser, Alla produkter).
export default function ProductCard({ product: p }: { product: Product }) {
  const href = `/produkt?id=${encodeURIComponent(p.id)}`;
  return (
    <article className={`product${p.sold ? " is-sold" : ""}`}>
      <div className="product-media placeholder">
        {p.sold ? (
          <span className="badge badge--sold">Såld</span>
        ) : (
          <span className="badge"><i className="dot"></i>Tillgänglig</span>
        )}
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.name} loading="lazy" />
        ) : (
          <>
            <PlaceholderIcon />
            <span>Produktbild</span>
          </>
        )}
      </div>
      <div className="product-body">
        <h3><Link className="card-link" href={href}>{p.name}</Link></h3>
        <p className="muted small">{meta(p)}</p>
        <div className="product-foot">
          <span className="price">{formatKr(p.price)}</span>
          {p.sold ? (
            <Link className="link-arrow small" href="/specialbestallning">Liknande? Fråga</Link>
          ) : (
            <Link className="link-arrow small" href={href}>Se produkten</Link>
          )}
        </div>
      </div>
    </article>
  );
}
