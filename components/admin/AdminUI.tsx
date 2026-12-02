"use client";

// Gemensamt för adminvyerna: toast ("Sparat!"), bekräftelsedialog och bildikon.

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface ConfirmOptions {
  title: string;
  text: string;
  /** Text på OK-knappen */
  ok?: string;
  /** Röd OK-knapp */
  danger?: boolean;
}

interface AdminUI {
  toast: (msg: string) => void;
  confirm: (opts: ConfirmOptions) => Promise<boolean>;
}

const Ctx = createContext<AdminUI | null>(null);

export function useAdminUI(): AdminUI {
  const ui = useContext(Ctx);
  if (!ui) throw new Error("useAdminUI används utanför AdminUIProvider");
  return ui;
}

/** Stäng en <dialog> när man klickar utanför den. */
export const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
  if (e.target === e.currentTarget) e.currentTarget.close();
};

export function AdminUIProvider({ children }: { children: React.ReactNode }) {
  // ---------- Toast ----------
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2600);
  }, []);

  // ---------- Bekräfta ----------
  const dialogRef = useRef<HTMLDialogElement>(null);
  const resolver = useRef<((v: boolean) => void) | null>(null);
  const [opts, setOpts] = useState<ConfirmOptions | null>(null);

  const confirm = useCallback((o: ConfirmOptions) => {
    resolver.current?.(false);
    setOpts(o);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  useEffect(() => {
    if (opts && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [opts]);

  const done = (v: boolean) => {
    resolver.current?.(v);
    resolver.current = null;
    dialogRef.current?.close();
  };

  return (
    <Ctx.Provider value={{ toast, confirm }}>
      {children}

      <dialog
        className="a-modal a-modal--sm"
        ref={dialogRef}
        onClick={closeOnBackdrop}
        onClose={() => {
          resolver.current?.(false);
          resolver.current = null;
          setOpts(null);
        }}
      >
        <div className="a-modal-body a-modal-body--text">
          <h2>{opts?.title}</h2>
          <p>{opts?.text}</p>
        </div>
        <footer className="a-modal-foot">
          <button type="button" className="btn btn-outline" onClick={() => done(false)}>Avbryt</button>
          <button
            type="button"
            className={"btn " + (opts?.danger === false ? "btn-dark" : "btn-danger")}
            onClick={() => done(true)}
          >
            {opts?.ok ?? "Ta bort"}
          </button>
        </footer>
      </dialog>

      <div className={`a-toast${toastVisible ? " is-visible" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </Ctx.Provider>
  );
}

/** Bildikonen i admin (platshållare). */
export function AdminPH() {
  return (
    <svg className="a-ph" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m21 17-5-5-8 8" />
    </svg>
  );
}

/** Filterknappar (chips) som i alla adminlistor. */
export function Chips<K extends string>({
  label,
  items,
  active,
  onChange,
}: {
  label: string;
  items: { key: K; label: string }[];
  active: K;
  onChange: (k: K) => void;
}) {
  return (
    <div className="chips a-chips" role="group" aria-label={label}>
      {items.map((c) => (
        <button
          key={c.key}
          type="button"
          className={`chip${c.key === active ? " is-active" : ""}`}
          aria-pressed={c.key === active}
          onClick={() => onChange(c.key)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
