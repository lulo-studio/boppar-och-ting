"use client";

// ==========================================================
// Produktlistning: filter, "Visa sålda", sortering, "Visa fler".
//   category="lampa" | "vas"  → chips Alla/Tillgängliga/Sålda + "Visa sålda"
//   category="alla"           → chips Alla/Lampor/Vaser + "Bara tillgängliga"
//                               + "Visar X av Y" och "Visa fler"
// Produkterna skickas in från sidan (läses från lib/data när sajten byggs).
// ==========================================================

import { useState } from "react";
import type { Category, Product } from "@/lib/types";
import ProductCard from "./ProductCard";

type Filter = "alla" | "tillgangliga" | "salda" | Category;
type Sort = "nyast" | "pris-lag" | "pris-hog" | "namn";

const SORTERS: Record<Sort, (a: Product, b: Product) => number> = {
  nyast: (a, b) => b.added.localeCompare(a.added),
  "pris-lag": (a, b) => a.price - b.price,
  "pris-hog": (a, b) => b.price - a.price,
  namn: (a, b) => a.name.localeCompare(b.name, "sv"),
};

interface Props {
  category: Category | "alla";
  products: Product[];
  pageSize?: number;
}

export default function ShopGrid({ category, products, pageSize = 12 }: Props) {
  const isAll = category === "alla";
  const base = isAll ? products : products.filter((p) => p.category === category);

  const [filter, setFilter] = useState<Filter>("alla");
  const [showSold, setShowSold] = useState(true);
  const [sort, setSort] = useState<Sort>("nyast");
  const [visible, setVisible] = useState(pageSize);

  const chips: { key: Filter; label: string; count: number }[] = isAll
    ? [
        { key: "alla", label: "Alla", count: base.length },
        { key: "lampa", label: "Lampor", count: base.filter((p) => p.category === "lampa").length },
        { key: "vas", label: "Vaser", count: base.filter((p) => p.category === "vas").length },
      ]
    : [
        { key: "alla", label: "Alla", count: base.length },
        { key: "tillgangliga", label: "Tillgängliga", count: base.filter((p) => !p.sold).length },
        { key: "salda", label: "Sålda", count: base.filter((p) => p.sold).length },
      ];

  let list = base.slice();
  if (filter === "tillgangliga") list = list.filter((p) => !p.sold);
  if (filter === "salda") list = list.filter((p) => p.sold);
  if (filter === "lampa" || filter === "vas") list = list.filter((p) => p.category === filter);
  if (!showSold) list = list.filter((p) => !p.sold);
  list.sort(SORTERS[sort]);
  list.sort((a, b) => Number(a.sold) - Number(b.sold)); // sålda hamnar alltid sist
  const shown = list.slice(0, visible);

  const chooseChip = (key: Filter) => {
    setFilter(key);
    setVisible(pageSize);
    if (key === "salda") setShowSold(true); // väljer man "Sålda" måste sålda synas
  };

  return (
    <section className="shop" id="shop">
      <div className="container">
        <div className="toolbar">
          <div className="toolbar-left">
            <div className="chips" role="group" aria-label="Filtrera">
              {chips.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`chip${c.key === filter ? " is-active" : ""}`}
                  aria-pressed={c.key === filter}
                  onClick={() => chooseChip(c.key)}
                >
                  {c.label} ({c.count})
                </button>
              ))}
            </div>
            {isAll && (
              <>
                <span className="toolbar-sep" aria-hidden="true"></span>
                <label className={`chip-toggle${showSold ? "" : " is-active"}`}>
                  <input
                    type="checkbox"
                    checked={!showSold}
                    onChange={(e) => {
                      setShowSold(!e.target.checked);
                      setVisible(pageSize);
                    }}
                  />
                  Bara tillgängliga
                </label>
              </>
            )}
          </div>
          <div className="toolbar-right">
            {!isAll && (
              <label className="switch">
                Visa sålda
                <input
                  type="checkbox"
                  checked={showSold}
                  onChange={(e) => {
                    setShowSold(e.target.checked);
                    setVisible(pageSize);
                  }}
                />
                <span className="switch-track" aria-hidden="true"></span>
              </label>
            )}
            <label className="select">
              <span className="sr-only">Sortera</span>
              <select aria-label="Sortera" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="nyast">Sortera: Nyast först</option>
                <option value="pris-lag">Sortera: Pris, lägst först</option>
                <option value="pris-hog">Sortera: Pris, högst först</option>
                <option value="namn">Sortera: Namn A–Ö</option>
              </select>
            </label>
          </div>
        </div>

        <div className="product-grid" aria-live="polite">
          {shown.length ? (
            shown.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <p className="empty muted">Inga produkter matchar just nu.</p>
          )}
        </div>

        {isAll && (
          <div className="load-more">
            <p className="small muted">Visar {shown.length} av {list.length} produkter</p>
            <button
              type="button"
              className="btn btn-outline"
              hidden={shown.length >= list.length}
              onClick={() => setVisible((v) => v + pageSize)}
            >
              Visa fler
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
