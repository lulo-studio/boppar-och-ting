import type { Metadata } from "next";
import { fontVariableStyle, fontVariables } from "@/lib/fonts";
import Footer from "./Footer";
import Header from "./Header";
import Topbar from "./Topbar";

/** Ikoner som alla publika sidor delar (även 404-sidan, som inte går via layouten). */
export const siteIcons: Metadata["icons"] = {
  icon: [{ url: "/favicon.ico", sizes: "any" }],
  apple: "/apple-touch-icon.png",
};

// Hela sidskalet för den publika sajten: <html>, infobar, meny och sidfot.
// Används av app/(site)/layout.tsx och app/global-not-found.tsx.
export default function SiteDocument({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: temaskriptet kan lägga till "theme-rosa" innan React tar över.
    // data-scroll-behavior: styles.css har mjuk scroll; Next stänger av den vid sidbyten
    // så att nya sidor börjar högst upp direkt (som när sidorna var vanliga HTML-filer).
    <html
      lang="sv"
      className={fontVariables}
      style={fontVariableStyle}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <Topbar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
