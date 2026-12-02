// ==========================================================
// Gemensamma typer för sajtens data.
// När datan flyttar till Supabase ska tabellerna motsvara de här typerna.
// ==========================================================

export type Category = "lampa" | "vas";

export interface Product {
  id: string;
  name: string;
  category: Category;
  /** Höjd i cm */
  size: number;
  /** Pris i kr */
  price: number;
  sold: boolean;
  /** Sökväg till huvudbild, t.ex. "/img/smorblomman.jpg". null = platshållare */
  image: string | null;
  /** Datum (ÅÅÅÅ-MM-DD), används för "Nyast först" */
  added: string;
  /** Bilder till produktsidans galleri */
  images?: string[];
  /** Beskrivning på produktsidan */
  desc?: string;
}

export interface Donation {
  /** ÅÅÅÅ-MM-DD */
  date: string;
  org: string;
  /** Belopp i kr */
  amount: number;
  /** Länk till kvittot (t.ex. Instagram-inlägget). null = länkar till profilen */
  receipt: string | null;
}

export type PickupKey = "blomaffaren" | "hemma";

export interface PickupOption {
  label: string;
  hint: string;
  place: string;
  when: string;
}

export type ThemeId = "standard" | "rosa";

export interface SiteTheme {
  /** Klass som sätts på <html> */
  cls: string | null;
  /** Text i infobaren */
  bar: string;
}
