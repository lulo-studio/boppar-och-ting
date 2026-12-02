// ==========================================================
// Typer för admin. När admin kopplas till Supabase ska tabellerna
// motsvara de här typerna.
// ==========================================================

import type { Category, PickupKey, ThemeId } from "@/lib/types";

export type ProductStatus = "tillganglig" | "bokad" | "sald";

export interface AdminProduct {
  id: string;
  name: string;
  category: Category;
  price: number;
  /** Höjd i cm */
  size: number | null;
  status: ProductStatus;
  /** true = visas inte på hemsidan */
  hidden: boolean;
  /** ÅÅÅÅ-MM-DD */
  uploaded: string;
  /** ÅÅÅÅ-MM-DD */
  soldAt?: string;
  /** Bilder (i demoläget som nedskalade data-URL:er). Första är huvudbild. */
  images: string[];
  desc?: string;
}

/** Det som går att ändra i produktformuläret. */
export type ProductInput = Pick<AdminProduct, "name" | "category" | "price" | "size" | "desc" | "status" | "images" | "hidden">;

export type BookingStatus = "vantar" | "hamtad" | "slappt";

export interface Booking {
  id: string;
  productId: string;
  name: string;
  phone: string;
  email: string;
  pickup: PickupKey;
  message: string;
  /** ISO-tid */
  bookedAt: string;
  /** ISO-tid */
  pickedAt?: string;
  status: BookingStatus;
}

export type RequestStatus = "ny" | "besvarad" | "klar" | "arkiverad";
export type RequestType = "lampa" | "vas" | "annat";
export type RequestSize = "liten" | "mellan" | "stor";

export interface SpecialRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  /** ISO-tid */
  receivedAt: string;
  type: RequestType;
  /** Färg-id:n från färgverktyget, t.ex. "rosa", "overraska" */
  colors: string[];
  size: RequestSize;
  ownGlass: boolean;
  needBy: string;
  desc: string;
  /** Om kunden bifogade en bild */
  image: boolean;
  status: RequestStatus;
}

export interface Gift {
  id: string;
  /** ÅÅÅÅ-MM-DD */
  date: string;
  org: string;
  amount: number;
  /** Kvittot är delat på Instagram */
  receipt: boolean;
}

export interface Charity {
  orgs: string[];
  current: string;
  text: string;
  total: number;
  period: string;
  showTotal: boolean;
  gifts: Gift[];
}

export interface AdminData {
  products: AdminProduct[];
  bookings: Booking[];
  requests: SpecialRequest[];
  charity: Charity;
  theme: ThemeId;
}
