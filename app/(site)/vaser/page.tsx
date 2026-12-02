import type { Metadata } from "next";
import Link from "next/link";
import { DonationTotal } from "@/components/site/Donations";
import ShopGrid from "@/components/site/ShopGrid";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "(.)(.) Vaser & Krukor",
  description:
    "Runda, glada återbrukade krukor och vaser klädda i lufttorkande lera. En del av varje såld vas går till välgörenhet – oftast Bröstcancerförbundet.",
};

export default function VaserPage() {
  return (
    <main>
      <section className="page-head">
        <div className="container">
          <p className="breadcrumb"><Link href="/">Hem</Link><span>/</span>(.)(.) Vaser &amp; Krukor</p>
          <h1 className="page-title">(.)(.) Vaser &amp; Krukor</h1>
          <p className="lead">
            Runda, glada återbrukade krukor och vaser klädda i lufttorkande lera – en lekfull hyllning till kroppen.
          </p>
          <p className="note-pill">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-7-4.6-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6c-2.3 4.4-9.3 9-9.3 9z" />
            </svg>
            En del av varje såld vas går till välgörenhet – oftast Bröstcancerförbundet
          </p>
        </div>
      </section>

      <ShopGrid category="vas" products={getProducts()} />

      <section className="cta-band cta-band--dark">
        <div className="container cta-band-inner">
          <div>
            <h2>Varje vas gör skillnad</h2>
            <p>
              Hittills har köpen bidragit med <span><DonationTotal /></span> till välgörenhet. Läs mer om vart pengarna går.
            </p>
          </div>
          <Link href="/valgorenhet" className="btn btn-pink">Läs om välgörenheten</Link>
        </div>
      </section>
    </main>
  );
}
