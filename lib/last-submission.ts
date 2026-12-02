// Det senast skickade formuläret – sparas i sessionStorage så att tack-sidan
// kan visa en sammanfattning utan att något hamnar i adressen.

export type FormType = "booking" | "special";

export interface LastSubmission {
  type: FormType;
  /** Förnamn */
  name: string;
  email: string | null;
  /** Produktens id (bara bokning) */
  product: string | null;
  /** Hämtställe, nyckel i PICKUP (bara bokning) */
  pickup: string | null;
}

const KEY = "bt-last";

export function saveLastSubmission(s: LastSubmission): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // Privat läge e.d. – tack-sidan visar då standardtexten
  }
}

export function readLastSubmission(): Partial<LastSubmission> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") ?? {};
  } catch {
    return {};
  }
}
