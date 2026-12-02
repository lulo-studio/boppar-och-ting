// Formatering som används på flera ställen.

const MONTHS = ["jan", "feb", "mars", "apr", "maj", "juni", "jul", "aug", "sep", "okt", "nov", "dec"];

/** 1234 → "1 234 kr" (svensk tusentalsavgränsning). */
export function formatKr(n: number): string {
  return n.toLocaleString("sv-SE") + " kr";
}

/** "2026-10-01" → "1 okt 2026" */
export function formatDonationDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
