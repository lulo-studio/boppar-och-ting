import type { Metadata } from "next";
import SiteDocument, { siteIcons } from "@/components/site/SiteDocument";
import "@/styles/styles.css";

export const metadata: Metadata = {
  title: {
    template: "%s – Boppar & ting",
    default: "Boppar & ting – Handgjort återbruk i glas och lera",
  },
  icons: siteIcons,
};

// Root-layout för den publika sajten. Admin får en egen (app/admin/layout.tsx).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>;
}
