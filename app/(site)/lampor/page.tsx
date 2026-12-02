import type { Metadata } from "next";
import Link from "next/link";
import ShopGrid from "@/components/site/ShopGrid";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Lampor",
  description:
    "Handmålade lampor av återbrukat glas – sladdlösa, med ljuspuck och fjärrkontroll. Varje lampa är unik.",
};

export default function LamporPage() {
  return (
    <main>
      <section className="page-head">
        <div className="container">
          <p className="breadcrumb"><Link href="/">Hem</Link><span>/</span>Lampor</p>
          <h1 className="page-title">Lampor</h1>
          <p className="lead">
            Lamporna är gjorda av glas – återbruk av både gammalt och nytt. De är handmålade och lyser med en sladdlös
            ljuspuck som du styr med fjärrkontroll. Varje lampa är unik – när den är såld är den borta.
          </p>
        </div>
      </section>

      <ShopGrid category="lampa" products={getProducts()} />

      <section className="cta-band cta-band--pink">
        <div className="container cta-band-inner">
          <div>
            <h2>Hittar du inte din favorit?</h2>
            <p>Skicka en specialbeställning med färger, form och storlek så hör Anne av sig med förslag.</p>
          </div>
          <Link href="/specialbestallning" className="btn btn-dark">Specialbeställ</Link>
        </div>
      </section>
    </main>
  );
}
