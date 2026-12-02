"use client";

// Vy: Produkter (lista)   #produkter

import { useState } from "react";
import { firstName, fmtDate, kr, PICKUP_SHORT } from "@/lib/admin/format";
import { SOLD_EARLIER_THIS_YEAR } from "@/lib/admin/seed";
import { Store } from "@/lib/admin/store";
import type { AdminProduct } from "@/lib/admin/types";
import { AdminPH, Chips, useAdminUI } from "../AdminUI";

type Filter = "alla" | "tillganglig" | "bokad" | "sald" | "dolda";
const LABELS: Record<Filter, string> = { alla: "Alla", tillganglig: "Tillgängliga", bokad: "Bokade", sald: "Sålda", dolda: "Dolda" };

const matches = (p: AdminProduct, f: Filter) =>
  f === "alla" ? true : f === "dolda" ? p.hidden : !p.hidden && p.status === f;

// Filtret ligger kvar när man går till en annan vy och tillbaka
let lastFilter: Filter = "alla";

function StatusPill({ p }: { p: AdminProduct }) {
  if (p.hidden) return <span className="pill pill--hidden">Dold</span>;
  if (p.status === "bokad") return <span className="pill pill--booked">Bokad</span>;
  if (p.status === "sald") return <span className="pill pill--sold">Såld</span>;
  return <span className="pill">Tillgänglig</span>;
}

export default function ProductsView() {
  const { toast, confirm } = useAdminUI();
  const [filter, setFilterState] = useState<Filter>(lastFilter);
  const setFilter = (f: Filter) => {
    lastFilter = f;
    setFilterState(f);
  };

  const list = Store.products();
  const count = (f: Filter) => list.filter((p) => matches(p, f)).length;
  const year = String(new Date().getFullYear());
  const soldThisYear =
    SOLD_EARLIER_THIS_YEAR + list.filter((p) => p.status === "sald" && (p.soldAt || "").startsWith(year)).length;
  const pending = Store.bookings().filter((b) => b.status === "vantar").length;
  const rows = list.filter((p) => matches(p, filter));

  const act = async (p: AdminProduct, action: "sold" | "release" | "hide" | "delete") => {
    if (action === "sold") {
      Store.markProductSold(p.id);
      toast(`${p.name} är markerad som såld`);
    }
    if (action === "release") {
      Store.releaseProduct(p.id);
      toast(`Bokningen av ${p.name} är släppt`);
    }
    if (action === "hide") {
      Store.toggleHidden(p.id);
      toast(Store.product(p.id)?.hidden ? `${p.name} är dold` : `${p.name} visas igen`);
    }
    if (action === "delete") {
      const ok = await confirm({
        title: `Ta bort ${p.name}?`,
        text: "Produkten försvinner från hemsidan och går inte att få tillbaka.",
      });
      if (!ok) return;
      Store.removeProduct(p.id);
      toast(`${p.name} är borttagen`);
    }
  };

  return (
    <section className="admin-view">
      <header className="admin-head">
        <div>
          <h1>Produkter</h1>
          <p>Här lägger du upp, ändrar och tar bort det som visas på hemsidan.</p>
        </div>
        <a href="#produkter/ny" className="btn btn-dark">+&nbsp; Lägg till produkt</a>
      </header>

      <div className="a-banner" hidden={pending === 0}>
        <strong>{pending} {pending === 1 ? "bokning väntar" : "bokningar väntar"} på att hämtas</strong>
        <a href="#bokningar" className="link-arrow">Se bokningar</a>
      </div>

      <div className="a-stats">
        <div className="a-stat"><strong>{count("tillganglig")}</strong><span>Tillgängliga just nu</span></div>
        <div className="a-stat"><strong>{count("bokad")}</strong><span>Bokade</span></div>
        <div className="a-stat"><strong>{soldThisYear}</strong><span>Sålda i år</span></div>
      </div>

      <Chips
        label="Filtrera produkter"
        items={(Object.keys(LABELS) as Filter[]).map((k) => ({ key: k, label: `${LABELS[k]} (${count(k)})` }))}
        active={filter}
        onChange={setFilter}
      />

      <div className="a-table-wrap">
        <table className="a-table">
          <thead>
            <tr>
              <th>Produkt</th><th>Kategori</th><th className="c-price">Pris</th><th>Status</th><th>På hemsidan</th><th>Åtgärder</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((p) => <Row key={p.id} p={p} act={act} />)
            ) : (
              <tr><td colSpan={6} className="a-empty">Inga produkter här just nu.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Row({ p, act }: { p: AdminProduct; act: (p: AdminProduct, a: "sold" | "release" | "hide" | "delete") => void }) {
  const sub = p.status === "sald" && p.soldAt ? `Såld ${fmtDate(p.soldAt)}` : `Uppladdad ${fmtDate(p.uploaded)}`;
  const b = p.status === "bokad" ? Store.pendingBookingFor(p.id) : undefined;
  const href = `#produkter/${p.id}`;

  return (
    <tr>
      <td className="c-product">
        <a className="c-product-inner" href={href}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="a-thumb">{p.images?.[0] ? <img src={p.images[0]} alt="" /> : <AdminPH />}</span>
          <span>
            <strong>{p.name}</strong>
            <small>{sub}</small>
          </span>
        </a>
      </td>
      <td className="c-cat">{p.category === "lampa" ? "Lampa" : "Vas"}</td>
      <td className="c-price">{kr(p.price)}</td>
      <td className="c-status">
        <StatusPill p={p} />
        {b && (
          <small className="pill-note">
            {firstName(b.name)} {(b.name.split(" ")[1] || "")[0] || ""}. · {PICKUP_SHORT[b.pickup] || ""}
          </small>
        )}
      </td>
      <td className="c-visible">
        <label className="a-switch">
          <input
            type="checkbox"
            checked={!p.hidden}
            onChange={() => Store.toggleHidden(p.id)}
            aria-label={`Visa ${p.name} på hemsidan`}
          />
          <span></span>
        </label>
      </td>
      <td className="c-actions">
        {p.status === "bokad" ? (
          <>
            {/* Mellanslagen mellan knapparna ger samma avstånd som förut */}
            <button className="a-btn a-btn--dark" onClick={() => act(p, "sold")}>Markera såld</button>{" "}
            <button className="a-link" onClick={() => act(p, "release")}>Släpp bokning</button>
          </>
        ) : (
          <>
            <a className="a-link" href={href}>Ändra</a>{" "}
            <button className="a-link" onClick={() => act(p, "hide")}>{p.hidden ? "Visa" : "Dölj"}</button>{" "}
            <button className="a-link a-link--danger" onClick={() => act(p, "delete")}>Ta bort</button>
          </>
        )}
      </td>
    </tr>
  );
}
