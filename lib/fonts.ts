// ==========================================================
// Typsnitt (laddas ner vid bygget och serveras från sajten själv).
//
// BYTA RUBRIKTYPSNITT: byt `Fraunces` nedan mot ett annat Google-typsnitt
// och behåll `variable: "--font-serif"`. styles.css använder det via --serif.
// (Använder rubriken optisk storlek, "opsz", behöver nya typsnittet stöd för
// den axeln – annars tas `axes` bort och hero-rubriken faller tillbaka.)
// ==========================================================

import type { CSSProperties } from "react";
import { DM_Sans, Fraunces } from "next/font/google";

// Reservtypsnitten (Georgia, system-ui …) står i styles.css precis som förut.
// Next lägger annars in ett eget, storleksjusterat Arial/Times före dem, och
// tecken som saknas i typsnitten (t.ex. pilen →) ser då annorlunda ut.
// adjustFontFallback: false räcker inte med Turbopack, därför sätts variablerna
// också till bara typsnittsnamnet i fontVariableStyle nedan.

export const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-serif",
});

export const sans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-sans",
});

/** Klasser som sätter CSS-variablerna --font-serif och --font-sans på <html>. */
export const fontVariables = `${serif.variable} ${sans.variable}`;

/** Första namnet i Nexts typsnittslista, t.ex. "'Fraunces'" (utan Nexts reservtypsnitt). */
const familyOnly = (font: { style: { fontFamily: string } }) => font.style.fontFamily.split(",")[0].trim();

/** Läggs som style på <html> – skriver över variablerna från fontVariables. */
export const fontVariableStyle = {
  "--font-serif": familyOnly(serif),
  "--font-sans": familyOnly(sans),
} as CSSProperties;
