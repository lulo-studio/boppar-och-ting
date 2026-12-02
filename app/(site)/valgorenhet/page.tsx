import type { Metadata } from "next";
import Link from "next/link";
import { DonationTable, DonationTotal } from "@/components/site/Donations";
import PlaceholderIcon from "@/components/site/PlaceholderIcon";

export const metadata: Metadata = {
  title: "Välgörenhet",
  description:
    "För varje såld lampa och (.)(.) vas skänks en del till välgörenhet – oftast Bröstcancerförbundet. Se alla gåvor och kvitton.",
};

export default function ValgorenhetPage() {
  return (
    <main>
      <section className="page-hero page-hero--pink">
        <div className="container charity">
          <div>
            <span className="tag">Välgörenhet</span>
            <h1 className="hero-title">Varje lampa och (.)(.) vas<br />gör skillnad</h1>
            <p className="lead">
              För varje såld lampa och (.)(.) vas skänker jag en del till välgörenhet – oftast till Bröstcancerförbundet.
              Kvittot delar jag alltid på Instagram – öppet och ärligt, så du ser vart pengarna går.
            </p>
            <Link href="/produkter" className="btn btn-dark">Se alla produkter</Link>
          </div>
          <div className="donation-card">
            <p className="small muted">Insamlat hittills</p>
            <p className="donation-total"><DonationTotal /></p>
            <p className="small muted">till Bröstcancerförbundet, Barncancerfonden och Hjärnfonden</p>
            <p className="donation-note">Uppdateras varje gång jag skänker</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title center">Så funkar det</h2>
          <div className="card-grid card-grid--center">
            <div className="card">
              <span className="icon-circle">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 3h6" />
                  <path d="M10 3v3c-3 1.5-4 4-4 7a6 6 0 0 0 12 0c0-3-1-5.5-4-7V3" />
                </svg>
              </span>
              <h3>Du köper en lampa eller (.)(.) vas</h3>
              <p>Varje lampa och vas görs för hand – i återbrukat glas och lera.</p>
            </div>
            <div className="card">
              <span className="icon-circle">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20s-7-4.4-9.1-8.6A5 5 0 0 1 12 6.1a5 5 0 0 1 9.1 5.3C19 15.6 12 20 12 20z" />
                </svg>
              </span>
              <h3>En del går till forskningen</h3>
              <p>En del av varje försäljning skänks till välgörenhet – oftast Bröstcancerförbundet.</p>
            </div>
            <div className="card">
              <span className="icon-circle">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
                  <path d="M9 8h6M9 12h6" />
                </svg>
              </span>
              <h3>Kvittot delas</h3>
              <p>Jag lägger upp kvittot på Instagram så att alla kan se.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container donations">
          <div>
            <h2>Alla gåvor hittills</h2>
            <p>Här samlas varje gåva jag skänkt så du kan följa hur det växer. Klicka på en rad för att se kvittot.</p>
          </div>
          <DonationTable />
        </div>
      </section>

      <section className="section">
        <div className="container why">
          <div>
            <h2>Varför Bröstcancerförbundet?</h2>
            <p>
              På mitt förra jobb hade jag två kollegor som drabbats av bröstcancer. När jag gjorde och sålde min första
              (.)(.) vas föddes idén att skänka en del till forskningen. Vem som helst kan drabbas av cancer, och
              forskningen är enormt viktig – varje liten del bidrar till något bra.
            </p>
            <a href="https://www.bro.se" className="link-plain" target="_blank" rel="noopener">
              Läs mer om Bröstcancerförbundet ↗
            </a>
          </div>
          <div className="why-media placeholder">
            <PlaceholderIcon />
            <span>Bild</span>
          </div>
        </div>
      </section>

      <section className="cta-band cta-band--dark">
        <div className="container cta-band-inner">
          <div>
            <h2>Vill du vara med och bidra?</h2>
            <p>Varje lampa och (.)(.) vas du köper blir en liten del av forskningen.</p>
          </div>
          <Link href="/produkter" className="btn btn-light">Se alla produkter</Link>
        </div>
      </section>
    </main>
  );
}
