// ==========================================================
// Färgerna i färgverktyget på Specialbeställning.
// Lägg till eller ändra färger här. on: true = förvald.
// ==========================================================

export interface PaletteColor {
  id: string;
  name: string;
  hex: string;
  on?: boolean;
}

export const COLORS: PaletteColor[] = [
  { id: "rosa",       name: "Rosa",       hex: "#e48aa3", on: true },
  { id: "hallon",     name: "Hallon",     hex: "#c94a6e" },
  { id: "korall",     name: "Korall",     hex: "#ec8a6c" },
  { id: "persika",    name: "Persika",    hex: "#f2bc98" },
  { id: "smorgul",    name: "Smörgul",    hex: "#e9c45a", on: true },
  { id: "senap",      name: "Senap",      hex: "#c3962e" },
  { id: "mint",       name: "Mint",       hex: "#a8d4bf" },
  { id: "gron",       name: "Salvia",     hex: "#8fa07a" },
  { id: "skogsgron",  name: "Skogsgrön",  hex: "#4f6b4a" },
  { id: "himmelsbla", name: "Himmelsblå", hex: "#a9c6e4" },
  { id: "bla",        name: "Blå",        hex: "#5f82b3" },
  { id: "lavendel",   name: "Lavendel",   hex: "#b9a6d6" },
  { id: "plommon",    name: "Plommon",    hex: "#7b4a6b" },
  { id: "brun",       name: "Brun",       hex: "#9a6b4f" },
  { id: "sand",       name: "Sand",       hex: "#e2d2bd" },
  { id: "vit",        name: "Vit",        hex: "#f8f4ee" },
  { id: "svart",      name: "Svart",      hex: "#2b1d21" },
];

/** "Hur mycket" av varje vald färg. */
export const AMOUNTS = [
  { v: 1, label: "En aning" },
  { v: 2, label: "Lagom" },
  { v: 3, label: "Mycket" },
] as const;

/** Startfärg för "Egen färg". */
export const DEFAULT_CUSTOM_HEX = "#cf4a74";

/** Skalorna under "Känslan i färgerna". Etiketterna skickas med formuläret. */
export const SCALES = [
  {
    key: "ton",
    title: "Ton",
    aria: "Ton, från ljust till mörkt",
    labels: ["Ljust & pastell", "Ganska ljust", "Mittemellan", "Ganska mörkt", "Mörkt & djupt"],
  },
  {
    key: "styrka",
    title: "Styrka",
    aria: "Styrka, från dovt till klart",
    labels: ["Dovt & dämpat", "Lite dämpat", "Lagom", "Ganska klart", "Klart & starkt"],
  },
  {
    key: "uttryck",
    title: "Uttryck",
    aria: "Uttryck, från lugnt till lekfullt",
    labels: ["Lugnt, ton i ton", "Ganska lugnt", "Lite av båda", "Ganska lekfullt", "Färgglatt & lekfullt"],
  },
] as const;
