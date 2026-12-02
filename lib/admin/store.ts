// ==========================================================
// ADMIN – datalager (Store).
//
// All läsning/skrivning i admin går via Store. När admin kopplas till
// Supabase byts bara metoderna här ut – vyerna behöver inte ändras.
//
// I demoläget sparas allt i webbläsarens localStorage ("bt-admin-v2",
// samma nyckel som den gamla adminsidan, så sparad data följer med).
// Används bara i webbläsaren (komponenterna i components/admin/).
// ==========================================================

import { useSyncExternalStore } from "react";
import type { ThemeId } from "@/lib/types";
import { createSeed } from "./seed";
import type { AdminData, AdminProduct, Booking, Charity, ProductInput, RequestStatus, SpecialRequest } from "./types";

const KEY = "bt-admin-v2";

let db: AdminData | null = null;
let version = 0;
const listeners = new Set<() => void>();

function data(): AdminData {
  if (!db) {
    try {
      db = JSON.parse(localStorage.getItem(KEY) ?? "null");
    } catch {
      db = null;
    }
    if (!db || !db.products) db = createSeed();
  }
  return db;
}

/** Sparar och meddelar vyerna. false = localStorage är fullt (t.ex. för stora bilder). */
function save(): boolean {
  let ok = true;
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    ok = false;
  }
  version++;
  listeners.forEach((l) => l());
  return ok;
}

const today = () => new Date().toISOString().slice(0, 10);
const uid = (prefix: string) => prefix + Math.random().toString(36).slice(2, 8);
const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "produkt";

function bookingById(id: string): Booking {
  const b = data().bookings.find((x) => x.id === id);
  if (!b) throw new Error("Bokningen finns inte: " + id);
  return b;
}

export const Store = {
  // ---- Produkter ----
  products: (): AdminProduct[] => data().products.slice(),
  product: (id: string): AdminProduct | undefined => data().products.find((p) => p.id === id),

  /** Sparar en ny (id = null) eller ändrad produkt. Returnerar id, eller null om det inte gick att spara. */
  saveProduct(id: string | null, input: ProductInput): string | null {
    const d = data();
    let product: AdminProduct;
    if (id) {
      product = Object.assign(Store.product(id)!, input);
    } else {
      let nid = slug(input.name);
      let n = 2;
      while (d.products.some((p) => p.id === nid)) nid = `${slug(input.name)}-${n++}`;
      product = { id: nid, uploaded: today(), ...input };
      d.products.unshift(product);
    }
    if (input.status === "sald" && !product.soldAt) product.soldAt = today();
    return save() ? product.id : null;
  },
  removeProduct(id: string) {
    const d = data();
    d.products = d.products.filter((p) => p.id !== id);
    save();
  },
  toggleHidden(id: string) {
    const p = Store.product(id);
    if (p) p.hidden = !p.hidden;
    save();
  },

  // ---- Bokningar ----
  bookings: (): Booking[] => data().bookings.slice(),
  pendingBookingFor: (productId: string): Booking | undefined =>
    data().bookings.find((b) => b.productId === productId && b.status === "vantar"),
  completeBooking(id: string) {
    const b = bookingById(id);
    b.status = "hamtad";
    b.pickedAt = new Date().toISOString();
    const p = Store.product(b.productId);
    if (p) {
      p.status = "sald";
      p.soldAt = today();
    }
    save();
  },
  releaseBooking(id: string) {
    const b = bookingById(id);
    b.status = "slappt";
    const p = Store.product(b.productId);
    if (p) p.status = "tillganglig";
    save();
  },
  /** Från produktlistan: avslutar en väntande bokning om det finns en. */
  markProductSold(productId: string) {
    const b = Store.pendingBookingFor(productId);
    if (b) return Store.completeBooking(b.id);
    const p = Store.product(productId);
    if (p) {
      p.status = "sald";
      p.soldAt = today();
    }
    save();
  },
  releaseProduct(productId: string) {
    const b = Store.pendingBookingFor(productId);
    if (b) return Store.releaseBooking(b.id);
    const p = Store.product(productId);
    if (p) p.status = "tillganglig";
    save();
  },

  // ---- Förfrågningar ----
  requests: (): SpecialRequest[] => data().requests.slice(),
  setRequestStatus(id: string, status: RequestStatus) {
    const r = data().requests.find((x) => x.id === id);
    if (r) r.status = status;
    save();
  },

  // ---- Välgörenhet ----
  charity: (): Charity => structuredClone(data().charity),
  saveCharity(c: Charity) {
    data().charity = structuredClone(c);
    save();
  },

  // ---- Färgtema ----
  theme: (): ThemeId => data().theme,
  saveTheme(t: ThemeId) {
    data().theme = t;
    save();
  },

  reset() {
    db = createSeed();
    save();
  },
  uid,
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Får komponenten att ritas om när något i Store ändras. */
export function useStoreVersion(): number {
  return useSyncExternalStore(subscribe, () => version, () => -1);
}
