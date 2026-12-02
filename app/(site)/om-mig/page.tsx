import type { Metadata } from "next";
import Link from "next/link";
import PlaceholderIcon from "@/components/site/PlaceholderIcon";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/data/config";

export const metadata: Metadata = {
  title: "Om mig",
  description: "Jag heter Anne och gör lampor och vaser av återbrukat glas och lera.",
};

export default function OmMigPage() {
  return (
    <main>
      <section className="about-hero">
        <div className="container hero-inner">
          <div>
            <span className="tag">Om mig</span>
            <h1 className="hero-title">Hej, jag heter<br /><em>Anne!</em></h1>
            <p className="lead">
              Jag heter Anne och är en glad, kreativ person som älskar färg och form – att skapa ger mig positiv energi.
              Det hela började i maj 2021, mitt under pandemin, när jag fick idén att testa lufttorkande lera och gjorde
              min första återbrukade (.)(.) vas.
            </p>
          </div>
          <div className="about-media placeholder">
            <PlaceholderIcon />
            <span>Foto på Anne i ateljén</span>
            <svg className="lamp-illo" viewBox="0 0 70 110" aria-hidden="true">
              <path d="M8 46C8 22 20 8 35 8s27 14 27 38z" fill="#f7ecd2" stroke="#2b1d21" strokeWidth="2" />
              <path d="M14 30c6-2 10 3 16 1M40 22c5-2 9 2 14 0" stroke="#e8b84a" strokeWidth="3" fill="none" strokeLinecap="round" />
              <rect x="27" y="46" width="16" height="44" rx="3" fill="#f2c53d" stroke="#2b1d21" strokeWidth="2" />
              <path d="M31 50v36M39 50v36" stroke="#2b1d21" strokeWidth="3" />
              <path d="M18 90h34l-3 10H21z" fill="#2b1d21" />
            </svg>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <h2 className="section-title">Det här tror jag på</h2>
          <div className="card-grid">
            <div className="card">
              <span className="icon-circle">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L5 13" />
                  <path d="m11 19 3-3-3-3" />
                  <path d="M14 16h5.2a1.8 1.8 0 0 0 1.6-2.7l-1.4-2.4" />
                  <path d="m8.2 5.6 1.2-2a1.8 1.8 0 0 1 3.2 0l2.6 4.4" />
                  <path d="m15.9 4.5.3 3.9-3.8.8" />
                  <path d="m3.4 9.7 3.8-1.1 1.1 3.8" />
                </svg>
              </span>
              <h3>Återbruk först</h3>
              <p>
                Jag tycker att vi alla borde ta hand om det vi redan har i stället för att alltid köpa nytt – och varför
                inte mixa nytt med gammalt?
              </p>
            </div>
            <div className="card">
              <span className="icon-circle">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m14.6 3.4 6 6-8.3 8.3-6-6z" />
                  <path d="M6.3 11.7 3 15c-1 1-1 2.6 0 3.6l2.4 2.4c1 1 2.6 1 3.6 0l3.3-3.3" />
                </svg>
              </span>
              <h3>Gjort för hand</h3>
              <p>Varje lampa och vas målas för hand, så inget mönster blir exakt likadant två gånger.</p>
            </div>
            <div className="card">
              <span className="icon-circle">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20s-7-4.4-9.1-8.6A5 5 0 0 1 12 6.1a5 5 0 0 1 9.1 5.3C19 15.6 12 20 12 20z" />
                </svg>
              </span>
              <h3>Med hjärtat</h3>
              <p>För varje såld lampa och (.)(.) vas skänks en del till välgörenhet – oftast Bröstcancerförbundet.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="circle-media placeholder">
            <PlaceholderIcon />
            <span>Vas</span>
          </div>
          <div>
            <span className="tag">Varför boppar?</span>
            <h2 className="h2-lg">En lekfull hyllning<br />till kroppen</h2>
            <p>
              Det började med mina (.)(.) vaser. Boppar är ett fint skånskt ord för bröst, och ting lade jag till för att
              kunna skapa fler roliga saker. Vaserna är en lekfull hyllning till kroppen – och en del av varje såld vas går
              till bröstcancerforskningen.
            </p>
            <div className="btn-row">
              <Link href="/vaser" className="btn btn-dark btn-sm">Se vaserna</Link>
              <Link href="/valgorenhet" className="btn btn-outline btn-sm">Läs om välgörenheten</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <h2>Följ med bakom kulisserna</h2>
            <a href={INSTAGRAM_URL} className="link-plain" style={{ color: "var(--pink)" }} target="_blank" rel="noopener">
              {INSTAGRAM_HANDLE} ↗
            </a>
          </div>
          <div className="insta-grid">
            {[1, 2, 3, 4, 5].map((n) => (
              <a key={n} className="placeholder" href={INSTAGRAM_URL} target="_blank" rel="noopener">
                <PlaceholderIcon />
                <span>Instagrambild</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band cta-band--dark">
        <div className="container cta-band-inner">
          <div>
            <h2>Har du en idé till en egen lampa?</h2>
            <p>Skicka en specialbeställning så hör jag av mig med förslag.</p>
          </div>
          <div className="btn-row">
            <Link href="/specialbestallning" className="btn btn-light">Specialbeställ</Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-outline-light">Skriv till mig</a>
          </div>
        </div>
      </section>
    </main>
  );
}
