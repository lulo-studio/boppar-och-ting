// ==========================================================
// Produktdata – EN källa för startsidan, Lampor, Vaser, Alla produkter
// och produktsidan. Lägg till nya produkter överst (eller ge dem ett nyare datum).
//
// Sidorna läser bara via funktionerna längst ner. När datan flyttar till
// Supabase är det bara den här filen som behöver bytas ut.
// ==========================================================

import type { Product } from "@/lib/types";

const PRODUCTS: Product[] = [
  { id: "smorblomman",    name: "Smörblomman",           category: "lampa", size: 25, price: 650, sold: false, image: null, added: "2026-11-08" },
  { id: "rosa-vas",       name: "Rosa (.)(.) vas",       category: "vas",   size: 18, price: 450, sold: false, image: null, added: "2026-11-06" },
  { id: "hallonsvampen",  name: "Hallonsvampen",         category: "lampa", size: 22, price: 650, sold: false, image: null, added: "2026-11-04",
    desc: "En gammal pressglasskål från loppis som fått en ny fot med hallonrosa ränder, målad för hand. Sladdlös – ställ den på byrån, i fönstret eller på middagsbordet." },
  { id: "kolasnurran",    name: "Kolasnurran",           category: "lampa", size: 24, price: 595, sold: false, image: null, added: "2026-11-01" },
  { id: "sandfargad-vas", name: "Sandfärgad (.)(.) vas", category: "vas",   size: 20, price: 450, sold: false, image: null, added: "2026-10-28" },
  { id: "rosenknoppen",   name: "Rosenknoppen",          category: "lampa", size: 25, price: 650, sold: false, image: null, added: "2026-10-24" },
  { id: "mintkupolen",    name: "Mintkupolen",           category: "lampa", size: 24, price: 650, sold: false, image: null, added: "2026-10-20" },
  { id: "plommon-vas",    name: "Plommon (.)(.) vas",    category: "vas",   size: 16, price: 425, sold: false, image: null, added: "2026-10-15" },
  { id: "blabarsdrommen", name: "Blåbärsdrömmen",        category: "lampa", size: 28, price: 695, sold: false, image: null, added: "2026-10-10" },
  { id: "skogsglantan",   name: "Skogsgläntan",          category: "lampa", size: 28, price: 695, sold: true,  image: null, added: "2026-10-05" },
  { id: "vit-vas",        name: "Vit (.)(.) vas",        category: "vas",   size: 18, price: 450, sold: true,  image: null, added: "2026-09-28" },
  { id: "karamellen",     name: "Karamellen",            category: "lampa", size: 20, price: 595, sold: true,  image: null, added: "2026-09-20" },
];

/** Alla produkter, i den ordning de ligger i listan. */
export function getProducts(): Product[] {
  return PRODUCTS.slice();
}

/** En produkt via id, eller undefined om den inte finns. */
export function getProduct(id: string | null | undefined): Product | undefined {
  return id ? PRODUCTS.find((p) => p.id === id) : undefined;
}

/** De senast tillagda produkterna (alla kategorier, även sålda), nyast först. */
export function getLatestProducts(count: number): Product[] {
  return PRODUCTS.slice()
    .sort((a, b) => b.added.localeCompare(a.added))
    .slice(0, count);
}
