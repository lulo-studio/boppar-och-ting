import type { Metadata } from "next";
import Link from "next/link";
import { DonationLatest, DonationTotal } from "@/components/site/Donations";
import PlaceholderIcon from "@/components/site/PlaceholderIcon";
import ProductCard from "@/components/site/ProductCard";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/data/config";
import { getLatestProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: { absolute: "Boppar & ting – Handgjort återbruk i glas och lera" },
  description:
    "Sladdlösa lampor och unika vaser av återbrukade glasskålar från loppis. För varje såld lampa och (.)(.) vas skänks en del till välgörenhet – oftast Bröstcancerförbundet.",
};

export default function HomePage() {
  const latest = getLatestProducts(4);

  return (
    <main id="top">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="tag">Handgjort återbruk i glas och lera</span>
            <h1 className="hero-title">
              Gamla ting<br />
              <em>Nytt liv</em>
            </h1>
            <p className="lead">
              Jag ger nytt liv till bortglömda skålar, krukor och vaser. Målar och skulpterar för hand och förvandlar dem
              till sladdlösa lampor och unika vaser eller krukor. Varje exemplar är unikt och finns bara i ett exemplar.
            </p>
            <div className="btn-row">
              <Link href="/lampor" className="btn btn-dark">Lampor</Link>
              <Link href="/vaser" className="btn btn-outline">(.)(.) Vaser &amp; Krukor</Link>
              <a href={INSTAGRAM_URL} className="btn btn-outline" target="_blank" rel="noopener">Följ mig på Instagram</a>
            </div>
            <ul className="checks">
              <li>Återbruk</li>
              <li>Unika exemplar</li>
              <li>Specialbeställningar är möjliga</li>
              <li>Skänker del av vinst till Cancerförbundet</li>
            </ul>
          </div>

          <div className="hero-media placeholder">
            {/* Byt till: <img src="/img/hero.jpg" alt="..." /> */}
            <PlaceholderIcon />
            <span>Hero-bild – lämnas tills</span>
          </div>
        </div>
      </section>

      <div className="divider" aria-hidden="true"></div>

      {/* Kategorier */}
      <section className="section categories">
        <div className="container">
          <div className="section-head">
            <h2>Hitta din favorit</h2>
            <Link href="/produkter" className="link-arrow">Se allt</Link>
          </div>
          <div className="category-grid">
            <Link href="/lampor" className="category-card category-card--pink">
              <h3>Lampor</h3>
              <p>Skålar och vaser blir återbruk i form av sladdlösa ljusglimtar i ditt hem.</p>
            </Link>
            <Link href="/vaser" className="category-card category-card--sand">
              <h3>(.)(.) Vaser &amp; Krukor</h3>
              <p>Lera och former som representerar alla våra vackra kroppar</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Produkter – de fyra senast tillagda */}
      <section className="section section--sand" id="produkter">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Just nu i ateljén</h2>
              <p className="muted">Varje exemplar är unikt – hitta din favorit innan den hittar hem till någon annan.</p>
            </div>
            <Link href="/produkter" className="link-arrow">Se alla produkter</Link>
          </div>
          <div className="product-grid">
            {latest.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Välgörenhet */}
      <section className="section section--pink">
        <div className="container charity">
          <div className="charity-text">
            <span className="eyebrow">Mer än bara återbruk</span>
            <h2 className="h2-lg">Varje lampa och (.)(.) vas gör skillnad</h2>
            <p>
              För varje såld lampa och (.)(.) vas skänker jag en del till Bröstcancerförbundet. Kvittot delar jag alltid på
              Instagram, så du ser vart pengarna går.
            </p>
          </div>

          <div className="donation-card">
            <p className="small muted">Insamlat hittills</p>
            <p className="donation-total"><DonationTotal /></p>
            <p className="small muted">till Bröstcancerförbundet, Barncancerfonden och Hjärnfonden</p>
            <DonationLatest count={3} />
            <Link href="/valgorenhet" className="link-arrow small" style={{ display: "inline-block", marginTop: 8 }}>
              Alla gåvor och kvitton
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section process">
        <div className="container">
          <h2 className="center">Från loppisfynd till en ny pärla i ditt hem</h2>
          <ol className="steps">
            <li className="step">
              <span className="step-num">1</span>
              <h3>Glaset hittas</h3>
              <p>Gamla skålar, vaser och krukor får en andra chans.</p>
            </li>
            <li className="step">
              <span className="step-num step-num--pink">2</span>
              <h3>Målas för hand</h3>
              <p>Ränder, stänk och färgtoner – inget mönster blir exakt likadant två gånger.</p>
            </li>
            <li className="step">
              <span className="step-num">3</span>
              <h3>Redo att lysa upp din vardag</h3>
              <p>En sladdlös ljuspuck med fjärrkontroll gör den till en lampa du kan ställa var du vill.</p>
            </li>
          </ol>
          <p className="center"><Link href="/skotselrad" className="link-arrow">Läs skötselråden</Link></p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="kontakt">
        <div className="container cta-inner">
          <div>
            <h2>Har du ett glas som förtjänar ett nytt liv?</h2>
            <p>Jag tar emot specialbeställningar – skicka ett meddelande så hittar vi rätt färg och form.</p>
          </div>
          <div className="btn-row">
            <Link href="/specialbestallning" className="btn btn-light">Skriv till mig</Link>
            <a href={INSTAGRAM_URL} className="btn btn-outline-light" target="_blank" rel="noopener">{INSTAGRAM_HANDLE}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
