import type { Metadata } from "next";
import SpecialForm from "@/components/forms/SpecialForm";
import PlaceholderIcon from "@/components/site/PlaceholderIcon";

export const metadata: Metadata = {
  title: "Specialbeställning",
  description: "Beställ en egen lampa eller vas – berätta om färger, form, storlek eller ditt eget glas.",
};

export default function SpecialbestallningPage() {
  return (
    <main>
      <section className="page-head">
        <div className="container">
          <span className="tag">Specialbeställning</span>
          <h1 className="page-title">Drömmer du om en alldeles<br />egen lampa?</h1>
          <p className="lead">
            Berätta vad du tänker dig – färger, form, storlek eller ett eget glas med minnen i. Anne hör av sig med
            förslag och pris.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container order-layout">
          <SpecialForm />

          <aside className="order-aside">
            <div className="aside-card">
              <h2>Så går det till</h2>
              <ol className="how-steps">
                <li><span>1</span><div><strong>Du berättar</strong><p>Fyll i formuläret – ju mer du berättar, desto bättre.</p></div></li>
                <li><span>2</span><div><strong>Anne återkommer</strong><p>Med förslag, pris och ungefär när den kan vara klar.</p></div></li>
                <li><span>3</span><div><strong>Hon skapar</strong><p>Glaset hittas, målas och får sitt ljus.</p></div></li>
                <li><span>4</span><div><strong>Du hämtar</strong><p>Hämta och Swisha på plats.</p></div></li>
              </ol>
              <p className="small muted" style={{ marginTop: 20 }}>
                En specialbeställning tar oftast 1–3 veckor, beroende på vad jag har hemma. Pris från 450 kr.
              </p>
            </div>
            <div className="aside-card aside-media placeholder">
              <PlaceholderIcon />
              <span>Bild</span>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
