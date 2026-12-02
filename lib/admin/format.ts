// Formatering och små hjälpfunktioner för admin.

import { PICKUP } from "@/lib/data/config";
import type { PickupKey } from "@/lib/types";

const MONTHS = ["jan", "feb", "mars", "apr", "maj", "juni", "juli", "aug", "sep", "okt", "nov", "dec"];

/** "2026-10-12" tolkas mitt på dagen, så att tidszonen inte flyttar datumet. */
const toDate = (v: string | Date) => (v instanceof Date ? v : new Date(v.length === 10 ? v + "T12:00:00" : v));

/** "12 okt" eller "12 okt 2026" */
export const fmtDate = (v: string | Date, withYear = false) => {
  const d = toDate(v);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}${withYear ? " " + d.getFullYear() : ""}`;
};

export const daysSince = (v: string | Date) => Math.floor((Date.now() - toDate(v).getTime()) / 864e5);

export const relDays = (n: number) => (n <= 0 ? "idag" : n === 1 ? "för 1 dag sedan" : `för ${n} dagar sedan`);

/** "Idag 14:32" eller "5 nov" */
export const fmtWhen = (v: string | Date) => {
  const d = toDate(v);
  const hm = d.toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" });
  return d.toDateString() === new Date().toDateString() ? `Idag ${hm}` : fmtDate(v);
};

export const kr = (n: number | string | null | undefined) => Number(n || 0).toLocaleString("sv-SE") + " kr";

/** Hämtställets namn, t.ex. "Kvistar & Krus" */
export const pickupName = (k: PickupKey) => PICKUP[k]?.label ?? "–";

export const PICKUP_SHORT: Record<PickupKey, string> = {
  blomaffaren: "hämtar hos Kvistar & Krus",
  hemma: "hämtar hemma hos Anne",
};

export const firstName = (name: string) => name.split(" ")[0];
