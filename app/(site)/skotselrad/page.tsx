import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/data/config";

export const metadata: Metadata = {
  title: "Skötselråd",
  description: "Så tar du hand om din lampa och vas – rengöring, placering, ljuspucken och vanliga frågor.",
};

export default function SkotselradPage() {
  return (
    <main>
      <section className="page-head">
        <div className="container">
          <span className="tag">Skötselråd</span>
          <h1 className="page-title">Så tar du hand om<br />din lampa och vas</h1>
          <p className="lead">Lite omtanke så lyser den länge. Här är det viktigaste att veta.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container card-grid">
          <div className="card care-card">
            <span className="icon-circle">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 18h6" />
                <path d="M10 21h4" />
                <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
              </svg>
            </span>
            <h3>Ljuset</h3>
            <p>
              Lampan lyser med en sladdlös ljuspuck som du tänder och släcker med fjärrkontrollen. Du kan också välja
              mellan olika färger – var färgglad när du vill! Pucken har 3 AAA-batterier, och du byter dem enkelt genom
              att lyfta av ”hatten” på lampan. En liten lapp med info följer alltid med.
            </p>
            <ul>
              <li>Stäng av när du inte använder den.</li>
            </ul>
          </div>
          <div className="card care-card">
            <span className="icon-circle">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z" />
              </svg>
            </span>
            <h3>Rengöring</h3>
            <p>Lampan är i glas, så damma gärna av den med en torr trasa. Den tål inte diskmaskin.</p>
            <ul>
              <li>Undvik skurmedel och starka rengöringsmedel.</li>
            </ul>
          </div>
          <div className="card care-card">
            <span className="icon-circle">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            </span>
            <h3>Placering</h3>
            <p>
              Lampan trivs bäst inomhus. På sommaren kan den även stå ute, men inte helt öppet – välj en plats under tak,
              t.ex. på altanen.
            </p>
            <ul>
              <li>Ställ den torrt och stadigt.</li>
              <li>Håll den borta från öppen eld.</li>
            </ul>
          </div>
          <div className="card care-card">
            <span className="icon-circle">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 3h6" />
                <path d="M10 3v3c-3 1.5-4 4-4 7a6 6 0 0 0 12 0c0-3-1-5.5-4-7V3" />
              </svg>
            </span>
            <h3>(.)(.) Vaser i lera</h3>
            <p>
              Var försiktig med vatten. Vaserna är återbrukade krukor klädda i lufttorkande lera, och det är inte säkert
              att originalkrukan tål vatten.
            </p>
            <ul>
              <li>Torka av med torr trasa.</li>
            </ul>
          </div>
          <div className="card care-card">
            <span className="icon-circle">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
                <path d="m3 8 9 5 9-5" />
                <path d="M12 13v8" />
              </svg>
            </span>
            <h3>Hämtning och transport</h3>
            <p>Glas är skört – ta med något mjukt.</p>
            <ul>
              <li>Ta gärna med en kartong eller handduk när du hämtar.</li>
              <li>Bär lampan i foten, inte i kupan.</li>
            </ul>
          </div>
          <div className="card care-card care-card--dark">
            <h3>Något som gått sönder?</h3>
            <p>Hör av dig så hittar vi en lösning. Ibland kan en kupa eller fot bytas.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-light btn-sm">Skriv till mig</a>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container faq">
          <div className="faq-intro">
            <h2>Vanliga frågor</h2>
            <p>Hittar du inte svaret? Skriv till mig på Instagram eller via kontaktformuläret.</p>
          </div>
          <div className="faq-list">
            <details open>
              <summary>Kan jag byta batterier själv?</summary>
              <p>Ja! Lyft av ”hatten” på lampan, så kommer du åt ljuspucken med 3 AAA-batterier.</p>
            </details>
            <details>
              <summary>Kan jag beställa i en viss färg?</summary>
              <p>
                Ja! Skicka en <Link href="/specialbestallning">specialbeställning</Link> och berätta vilka färger du gillar,
                så hör jag av mig med förslag.
              </p>
            </details>
            <details>
              <summary>Hur länge håller min bokning?</summary>
              <p>Din bokning gäller i 7 dagar. Hinner du inte hämta, hör av dig så löser vi det.</p>
            </details>
            <details>
              <summary>Kan jag lämna in mitt eget glas?</summary>
              <p>
                Gärna! Tänk på att ljuspucken måste få plats och att alla former inte är lätta att måla. Berätta om ditt
                glas i <Link href="/specialbestallning">specialbeställningen</Link> så tittar jag på det.
              </p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
