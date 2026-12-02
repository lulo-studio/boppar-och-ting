"use client";

// ==========================================================
// Skicka-logik för bokning och specialbeställning:
// validering, POST till FORM_ENDPOINT, och vidare till tack-sidan.
// ==========================================================

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FORM_ENDPOINT } from "@/lib/data/config";
import { saveLastSubmission, type FormType } from "@/lib/last-submission";

export function useFormSubmit(type: FormType) {
  const router = useRouter();
  const [validated, setValidated] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError(false);

    if (!form.checkValidity()) {
      setValidated(true);
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }

    const data = new FormData(form);
    setSending(true);

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
      }

      // Spara det tack-sidan behöver (inget i URL:en)
      saveLastSubmission({
        type,
        name: String(data.get("namn") ?? "").trim().split(" ")[0],
        email: data.get("epost")?.toString() ?? null,
        product: data.get("produkt")?.toString() ?? null,
        pickup: data.get("hamtning")?.toString() ?? null,
      });

      router.push("/tack");
    } catch {
      setError(true);
      setSending(false);
    }
  }

  return { onSubmit, validated, sending, error };
}
