"use client";

import { useEffect } from "react";

/**
 * Sätter sidans titel från webbläsaren (t.ex. produktens namn på /produkt?id=…).
 * Next skriver sidans metadata-titel en gång till strax efter att sidan laddats,
 * så titeln bevakas och sätts tillbaka så länge komponenten visas.
 */
export function useDocumentTitle(title: string | null) {
  useEffect(() => {
    if (!title) return;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [title]);
}
