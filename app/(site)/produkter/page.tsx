import type { Metadata } from "next";
import Link from "next/link";
import ShopGrid from "@/components/site/ShopGrid";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Alla produkter",
  description: "Allt som finns i ateljén just nu – lampor och vaser i återbrukat glas och lera.",
};

export default function ProdukterPage() {
  return (
    <main>
      <section className="page-head">
        <div className="container">
          <p className="breadcrumb"><Link href="/">Hem</Link><span>/</span>Alla produkter</p>
          <h1 className="page-title">Alla produkter</h1>
          <p className="lead">
            Allt som finns i ateljén just nu – lampor och vaser. Unika exemplar, gjorda för hand av återbrukat glas och lera.
          </p>
        </div>
      </section>

      <ShopGrid category="alla" products={getProducts()} />

      <section className="cta-band cta-band--pink">
        <div className="container cta-band-inner">
          <div>
            <h2>Vill du ha något alldeles eget?</h2>
            <p>Berätta vad du drömmer om så skapar Anne det åt dig.</p>
          </div>
          <Link href="/specialbestallning" className="btn btn-dark">Specialbeställ</Link>
        </div>
      </section>
    </main>
  );
}
