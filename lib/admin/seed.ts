// ==========================================================
// ADMIN – exempeldata (demoläget). Används första gången och vid
// "Återställ exempeldata". Försvinner när admin kopplas till Supabase.
// ==========================================================

import type { AdminData } from "./types";

/** ISO-tid för n dagar sedan, ev. vid en viss tid ("14:32"). */
const daysAgo = (n: number, time?: string) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  if (time) {
    const [h, m] = time.split(":");
    d.setHours(+h, +m, 0, 0);
  }
  return d.toISOString();
};

/** Exempel: historik som inte ligger i listorna. */
export const SOLD_EARLIER_THIS_YEAR = 31;
export const PICKED_EARLIER = 33;

/** Ny exempeldata (datumen räknas från idag). */
export function createSeed(): AdminData {
  return {
    products: [
      { id: "hallonsvampen",  name: "Hallonsvampen",         category: "lampa", price: 650, size: 22, status: "bokad",       hidden: false, uploaded: "2026-10-12", images: [], desc: "En gammal pressglasskål från loppis som fått en ny fot med hallonrosa ränder, målad för hand. Sladdlös – ställ den på byrån, i fönstret eller på middagsbordet." },
      { id: "smorblomman",    name: "Smörblomman",           category: "lampa", price: 650, size: 25, status: "tillganglig", hidden: false, uploaded: "2026-10-09", images: [] },
      { id: "kolasnurran",    name: "Kolasnurran",           category: "lampa", price: 595, size: 24, status: "tillganglig", hidden: false, uploaded: "2026-10-02", images: [] },
      { id: "skogsglantan",   name: "Skogsgläntan",          category: "lampa", price: 695, size: 28, status: "sald",        hidden: false, uploaded: "2026-09-20", soldAt: "2026-10-20", images: [] },
      { id: "rosa-vas",       name: "Rosa (.)(.) vas",       category: "vas",   price: 450, size: 18, status: "bokad",       hidden: false, uploaded: "2026-09-28", images: [] },
      { id: "rosenknoppen",   name: "Rosenknoppen",          category: "lampa", price: 650, size: 25, status: "tillganglig", hidden: false, uploaded: "2026-09-26", images: [] },
      { id: "mintkupolen",    name: "Mintkupolen",           category: "lampa", price: 650, size: 24, status: "tillganglig", hidden: false, uploaded: "2026-09-22", images: [], desc: "En frostad glaskupa från loppis, med en fot i mintgröna ränder. Sladdlös ljuspuck med fjärrkontroll." },
      { id: "blabarsdrommen", name: "Blåbärsdrömmen",        category: "lampa", price: 695, size: 28, status: "tillganglig", hidden: false, uploaded: "2026-09-18", images: [] },
      { id: "sandfargad-vas", name: "Sandfärgad (.)(.) vas", category: "vas",   price: 450, size: 20, status: "tillganglig", hidden: false, uploaded: "2026-09-15", images: [] },
      { id: "plommon-vas",    name: "Plommon (.)(.) vas",    category: "vas",   price: 425, size: 16, status: "tillganglig", hidden: false, uploaded: "2026-09-10", images: [] },
      { id: "citronfjarilen", name: "Citronfjärilen",        category: "lampa", price: 625, size: 23, status: "tillganglig", hidden: false, uploaded: "2026-09-06", images: [] },
      { id: "lavendelmolnet", name: "Lavendelmolnet",        category: "lampa", price: 650, size: 26, status: "tillganglig", hidden: true,  uploaded: "2026-09-02", images: [] },
      { id: "karamellen",     name: "Karamellen",            category: "lampa", price: 595, size: 20, status: "sald",        hidden: false, uploaded: "2026-08-25", soldAt: "2026-09-14", images: [] },
      { id: "vit-vas",        name: "Vit (.)(.) vas",        category: "vas",   price: 450, size: 18, status: "sald",        hidden: false, uploaded: "2026-08-20", soldAt: "2026-09-05", images: [] },
    ],

    bookings: [
      { id: "b1", productId: "hallonsvampen", name: "Sara Lindqvist", phone: "070-123 45 67", email: "sara@exempel.se", pickup: "blomaffaren", message: "Hämtar gärna på lördag förmiddag!", bookedAt: daysAgo(1), status: "vantar" },
      { id: "b2", productId: "rosa-vas",      name: "Lena Berg",      phone: "073-987 65 43", email: "lena.b@exempel.se", pickup: "hemma", message: "", bookedAt: daysAgo(6), status: "vantar" },
      { id: "b3", productId: "skogsglantan",  name: "Maria Ek",       phone: "076-111 22 33", email: "maria@exempel.se", pickup: "blomaffaren", message: "", bookedAt: "2026-10-17T10:00:00Z", pickedAt: "2026-10-20T12:00:00Z", status: "hamtad" },
      { id: "b4", productId: "mintkupolen",   name: "Johan Persson",  phone: "070-222 33 44", email: "johan@exempel.se", pickup: "hemma", message: "", bookedAt: "2026-10-01T10:00:00Z", status: "slappt" },
    ],

    requests: [
      { id: "r1", name: "Johanna Nilsson", email: "johanna@exempel.se", phone: "070-555 12 34", receivedAt: daysAgo(0, "14:32"), type: "lampa", colors: ["rosa", "smorgul"], size: "mellan", ownGlass: false, needBy: "Födelsedag 12 december", desc: "Present till min mamma som älskar gult och rosa. Gärna något randigt och glatt som kan stå i köksfönstret!", image: true, status: "ny" },
      { id: "r2", name: "Peter Sandberg",  email: "peter@exempel.se",   phone: "070-444 55 66", receivedAt: "2026-11-05T09:12:00Z", type: "vas", colors: ["gron"], size: "liten", ownGlass: false, needBy: "", desc: "En liten grön vas till min sambo.", image: false, status: "besvarad" },
      { id: "r3", name: "Emma Ahl",        email: "emma@exempel.se",    phone: "",              receivedAt: "2026-11-01T16:40:00Z", type: "lampa", colors: [], size: "stor", ownGlass: true, needBy: "", desc: "Jag har min mormors gamla fruktskål och vill göra en lampa av den.", image: true, status: "besvarad" },
      { id: "r4", name: "Karin Lund",      email: "karin@exempel.se",   phone: "", receivedAt: "2026-10-20T10:00:00Z", type: "lampa", colors: ["bla"], size: "mellan", ownGlass: false, needBy: "", desc: "Blå lampa till hallen.", image: false, status: "klar" },
      { id: "r5", name: "Oskar Holm",      email: "oskar@exempel.se",   phone: "", receivedAt: "2026-10-12T10:00:00Z", type: "vas", colors: ["rosa"], size: "mellan", ownGlass: false, needBy: "", desc: "Rosa vas i present.", image: false, status: "klar" },
      { id: "r6", name: "Nora Ali",        email: "nora@exempel.se",    phone: "", receivedAt: "2026-10-03T10:00:00Z", type: "lampa", colors: ["overraska"], size: "liten", ownGlass: false, needBy: "", desc: "Överraska mig!", image: false, status: "klar" },
      { id: "r7", name: "Lisa Berg",       email: "lisa@exempel.se",    phone: "", receivedAt: "2026-09-21T10:00:00Z", type: "lampa", colors: ["gron", "brun"], size: "stor", ownGlass: true, needBy: "", desc: "Eget glas, jordiga färger.", image: false, status: "klar" },
      { id: "r8", name: "Ida Ström",       email: "ida@exempel.se",     phone: "", receivedAt: "2026-09-10T10:00:00Z", type: "annat", colors: ["smorgul"], size: "liten", ownGlass: false, needBy: "", desc: "Ljusstake?", image: false, status: "klar" },
    ],

    charity: {
      orgs: ["Bröstcancerförbundet", "Barncancerfonden"],
      current: "Bröstcancerförbundet",
      text: "För varje såld lampa och (.)(.) vas skänker jag en del till välgörenhet – oftast till Bröstcancerförbundet.",
      total: 15310,
      period: "1–31 oktober",
      showTotal: true,
      gifts: [
        { id: "g1", date: "2026-10-01", org: "Bröstcancerförbundet", amount: 500, receipt: true },
        { id: "g2", date: "2026-07-08", org: "Bröstcancerförbundet", amount: 450, receipt: true },
        { id: "g3", date: "2026-05-29", org: "Barncancerfonden",     amount: 500, receipt: true },
      ],
    },

    theme: "standard",
  };
}
