import type { Metadata } from "next";
import Link from "next/link";
import SiteDocument, { siteIcons } from "@/components/site/SiteDocument";
import "@/styles/styles.css";

// 404-sidan. Sajten har två root-layouts (sajten och admin), därför ligger
// den här och inte i app/(site)/. Den blir out/404.html vid bygget.
// Kräver experimental.globalNotFound i next.config.ts.

export const metadata: Metadata = {
  title: "Sidan finns inte – Boppar & ting",
  description: "Sidan du letar efter finns inte. Gå tillbaka till startsidan eller se alla produkter.",
  icons: siteIcons,
};

export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <main>
        <section className="page-head">
          <div className="container not-found">
            <span className="tag">404</span>
            <h1 className="page-title">Sidan finns inte</h1>
            <p className="lead">Länken kan vara fel, eller så har sidan flyttat. Lamporna och vaserna finns kvar där de brukar.</p>
            <div className="btn-row">
              <Link href="/" className="btn btn-dark">Till startsidan</Link>
              <Link href="/produkter" className="btn btn-outline">Se alla produkter</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteDocument>
  );
}
