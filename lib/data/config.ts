// ==========================================================
// Inställningar – ändra här, gäller hela sajten.
// ==========================================================

import type { PickupKey, PickupOption, SiteTheme, ThemeId } from "@/lib/types";

export const CONTACT_EMAIL = "johansson.anne@telia.com";
export const INSTAGRAM_URL = "https://www.instagram.com/bopparoting/";
export const INSTAGRAM_HANDLE = "@bopparoting";

// Vart formulären skickas (Formspree, Web3Forms …).
// Tom sträng = demoläge: inget skickas, besökaren går direkt till tack-sidan.
// Exempel Formspree: "https://formspree.io/f/abcdwxyz"
export const FORM_ENDPOINT = "";

// Hämtställen för bokningar
export const PICKUP: Record<PickupKey, PickupOption> = {
  blomaffaren: {
    label: "Kvistar & Krus",
    hint: "Köpmannagatan 19, Perstorp · tis–fre 10–17, lör 10–12",
    place: "Kvistar & Krus, Köpmannagatan 19, 284 31 Perstorp",
    when: "Tisdag–fredag 10–17, lördag 10–12 – inom 7 dagar",
  },
  hemma: {
    label: "Hemma hos Anne",
    hint: "Tyringe – adress och tid får du i bekräftelsemejlet",
    place: "Tyringe – adress och tid får du i bekräftelsemejlet",
    when: "Enligt överenskommelse, inom 7 dagar",
  },
};

// Färgtema: "standard" eller "rosa" (Bröstcancer-tema).
// Kan förhandsgranskas med ?tema=rosa i adressen.
export const THEME: ThemeId = "standard";

export const THEMES: Record<ThemeId, SiteTheme> = {
  standard: {
    cls: null,
    bar: "För varje såld lampa och (.)(.) vas skänks en del till välgörenhet ♡",
  },
  rosa: {
    cls: "theme-rosa",
    bar: "Rosa oktober – stötta bröstcancerforskningen ♡",
  },
};
