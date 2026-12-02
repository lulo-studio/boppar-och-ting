// ==========================================================
// Gåvor – EN källa för summan, startsidans lista och Välgörenhet.
// Lägg till nya gåvor överst. Summan räknas ut automatiskt.
//
// receipt: länk till kvittot (t.ex. Instagram-inlägget). null = länkar till profilen.
// ==========================================================

import type { Donation } from "@/lib/types";

const DONATIONS: Donation[] = [
  { date: "2026-12-01", org: "Hjärnfonden",          amount: 500, receipt: null },
  { date: "2026-11-02", org: "Bröstcancerförbundet", amount: 700, receipt: null },
  { date: "2026-10-01", org: "Bröstcancerförbundet", amount: 500, receipt: null },
  { date: "2026-07-08", org: "Bröstcancerförbundet", amount: 450, receipt: null },
  { date: "2026-05-29", org: "Barncancerfonden",     amount: 500, receipt: null },
  { date: "2026-03-01", org: "Bröstcancerförbundet", amount: 500, receipt: null },
  { date: "2026-02-01", org: "Bröstcancerförbundet", amount: 500, receipt: null },
  { date: "2025-12-28", org: "Bröstcancerförbundet", amount: 500, receipt: null },
];

// ----------------------------------------------------------
// STARTBELOPP – TILLFÄLLIGT!
// Gåvor från 2021 och framåt som ännu inte finns i listan ovan.
// 12 360 kr + listans gåvor (4 150 kr) = 16 510 kr.
// TA BORT startbeloppet (sätt det till 0) när hela gåvolistan
// från 2021 är inlagd i DONATIONS – annars räknas gåvorna dubbelt.
// ----------------------------------------------------------
const EARLIER_TOTAL = 12360;

/** Alla gåvor, nyast först. */
export function getDonations(): Donation[] {
  return DONATIONS.slice().sort((a, b) => b.date.localeCompare(a.date));
}

/** Totalt insamlat i kr (inklusive startbeloppet). */
export function getDonationTotal(): number {
  return EARLIER_TOTAL + DONATIONS.reduce((sum, d) => sum + d.amount, 0);
}
