"use client";

// ==========================================================
// ADMIN – skal: sidomeny, router och vyer.
// Adresserna ligger efter # så att allt är EN statisk sida (admin.html):
//   #produkter, #produkter/ny, #produkter/<id>, #bokningar,
//   #forfragningar, #forfragningar/<id>, #valgorenhet, #fargtema
// ==========================================================

import { useEffect, useState } from "react";
import { Store, useStoreVersion } from "@/lib/admin/store";
import { AdminUIProvider, useAdminUI } from "./AdminUI";
import BookingsView from "./views/BookingsView";
import CharityView from "./views/CharityView";
import ProductEditView from "./views/ProductEditView";
import ProductsView from "./views/ProductsView";
import RequestsView from "./views/RequestsView";
import ThemeView from "./views/ThemeView";

const VIEWS = ["produkter", "bokningar", "forfragningar", "valgorenhet", "fargtema"] as const;
type ViewName = (typeof VIEWS)[number];

const NAV: { view: ViewName; label: string; badge?: "bokningar" | "forfragningar" }[] = [
  { view: "produkter", label: "Produkter" },
  { view: "bokningar", label: "Bokningar", badge: "bokningar" },
  { view: "forfragningar", label: "Förfrågningar", badge: "forfragningar" },
  { view: "valgorenhet", label: "Välgörenhet" },
  { view: "fargtema", label: "Färgtema" },
];

function parseHash(hash: string): { view: ViewName; param: string | null } {
  const [name, param] = (hash.slice(1) || "produkter").split("/");
  const view = (VIEWS as readonly string[]).includes(name) ? (name as ViewName) : "produkter";
  return { view, param: param ? decodeURIComponent(param) : null };
}

export default function AdminApp() {
  return (
    <AdminUIProvider>
      <Shell />
    </AdminUIProvider>
  );
}

function Shell() {
  const { toast } = useAdminUI();
  useStoreVersion(); // ritar om allt när datan ändras
  const [hash, setHash] = useState<string | null>(null); // null = inte i webbläsaren än
  const [navOpen, setNavOpen] = useState(false);
  const [resets, setResets] = useState(0); // vyn börjar om efter "Återställ exempeldata"

  useEffect(() => {
    const onHash = () => {
      setHash(location.hash);
      setNavOpen(false);
      window.scrollTo(0, 0);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const ready = hash !== null;
  const { view, param } = parseHash(hash ?? "");

  const count = {
    bokningar: ready ? Store.bookings().filter((b) => b.status === "vantar").length : 0,
    forfragningar: ready ? Store.requests().filter((r) => r.status === "ny").length : 0,
  };

  const reset = (e: React.MouseEvent) => {
    e.preventDefault();
    Store.reset();
    setResets((n) => n + 1);
    toast("Exempeldatan är återställd");
  };

  return (
    <div className={`admin-shell${navOpen ? " nav-open" : ""}`}>
      <aside className="admin-side">
        <div className="admin-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="admin-logo"
            src="/img/logo-96.png"
            srcSet="/img/logo-96.png 96w, /img/logo-192.png 192w"
            sizes="38px"
            width={38}
            height={38}
            alt=""
          />
          <span>
            <strong>Boppar &amp; ting</strong>
            <small>Admin</small>
          </span>
          <button className="admin-menu-btn" aria-label="Meny" onClick={() => setNavOpen((o) => !o)}>
            <span></span>
            <span></span>
          </button>
        </div>

        <nav className="admin-nav" aria-label="Admin">
          {NAV.map((n) => (
            <a key={n.view} href={`#${n.view}`} className={ready && n.view === view ? "is-active" : undefined}>
              {n.label}
              {n.badge && (
                <>
                  {" "}
                  <span className="a-badge" hidden={count[n.badge] === 0}>
                    {count[n.badge]} {count[n.badge] === 1 ? "ny" : "nya"}
                  </span>
                </>
              )}
            </a>
          ))}
        </nav>

        <div className="admin-side-foot">
          <a href="/" target="_blank" rel="noopener">Visa hemsidan ↗</a>
          <a href="#" data-reset title="Återställer exempeldatan" onClick={reset}>Återställ exempeldata</a>
          <a href="#">Logga ut</a>
        </div>
      </aside>

      <main className="admin-main">
        {ready && <View key={`${view}/${param ?? ""}/${resets}`} view={view} param={param} />}
      </main>
    </div>
  );
}

function View({ view, param }: { view: ViewName; param: string | null }) {
  switch (view) {
    case "produkter":
      return param ? <ProductEditView param={param} /> : <ProductsView />;
    case "bokningar":
      return <BookingsView />;
    case "forfragningar":
      return <RequestsView param={param} />;
    case "valgorenhet":
      return <CharityView />;
    case "fargtema":
      return <ThemeView />;
  }
}
