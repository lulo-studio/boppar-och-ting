import type { Metadata } from "next";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Topbar from "@/components/site/Topbar";
import { fontVariableStyle, fontVariables } from "@/lib/fonts";
import "@/styles/styles.css";

export const metadata: Metadata = {
  title: {
    template: "%s – Boppar & ting",
    default: "Boppar & ting – Handgjort återbruk i glas & lera",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
};

// Root-layout för den publika sajten. Admin har en egen (app/admin/layout.tsx).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: temaskriptet kan lägga till "theme-rosa" innan React tar över
    <html lang="sv" className={fontVariables} style={fontVariableStyle} suppressHydrationWarning>
      <body>
        <Topbar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
