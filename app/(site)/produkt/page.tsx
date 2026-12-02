import type { Metadata } from "next";
import { Suspense } from "react";
import ProductView from "@/components/site/ProductView";

// Titeln byts till produktens namn i webbläsaren (se ProductView).
export const metadata: Metadata = {
  title: "Produkt",
  description: "Unika lampor och vaser av återbrukat glas och lera – boka direkt och hämta på plats.",
};

export default function ProduktPage() {
  return (
    <main>
      <div className="product-page">
        {/* useSearchParams kräver Suspense i en statisk export; innehållet ritas i webbläsaren */}
        <Suspense fallback={null}>
          <ProductView />
        </Suspense>
      </div>
    </main>
  );
}
