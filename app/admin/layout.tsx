import type { Metadata } from "next";
import { siteIcons } from "@/components/site/SiteDocument";
import { fontVariableStyle, fontVariables } from "@/lib/fonts";
import "@/styles/styles.css";
import "@/styles/admin.css";

export const metadata: Metadata = {
  title: "Admin – Boppar & ting",
  robots: { index: false, follow: false },
  icons: siteIcons,
};

// Egen root-layout för admin: ingen infobar, meny eller sidfot från sajten.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={fontVariables} style={fontVariableStyle}>
      <body className="admin-body">{children}</body>
    </html>
  );
}
