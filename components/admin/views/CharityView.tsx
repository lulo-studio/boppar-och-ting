"use client";

// Vy: Välgörenhet   #valgorenhet
// Ändringarna är ett utkast tills man trycker "Spara ändringar".

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { fmtDate, kr } from "@/lib/admin/format";
import { Store } from "@/lib/admin/store";
import type { Charity, Gift } from "@/lib/admin/types";
import { closeOnBackdrop, useAdminUI } from "../AdminUI";

const parseKr = (s: string) => Number(String(s).replace(/[^\d]/g, "")) || 0;
const fmtTotal = (n: number) => n.toLocaleString("sv-SE");

export default function CharityView() {
  const { toast, confirm } = useAdminUI();
  const [c, setC] = useState<Charity>(() => Store.charity());
  const [totalText, setTotalText] = useState(() => fmtTotal(c.total));
  const [dirty, setDirty] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);

  // Ny organisation
  const [addOpen, setAddOpen] = useState(false);
  const [newOrg, setNewOrg] = useState("");
  const newOrgRef = useRef<HTMLInputElement>(null);

  // Gåvodialogen
  const giftRef = useRef<HTMLDialogElement>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [giftForm, setGiftForm] = useState({ date: "", amount: "", org: "", receipt: false });
  const [giftValidated, setGiftValidated] = useState(false);

  const change = (patch: Partial<Charity>) => {
    setC((prev) => ({ ...prev, ...patch }));
    setDirty(true);
  };

  const chooseOrg = (org: string) => {
    // Byt organisationen i texten om den nämns där
    const text = c.text.includes(c.current) ? c.text.replace(c.current, org) : c.text;
    change({ current: org, text });
  };

  const addOrg = () => {
    const name = newOrg.trim();
    if (!name) return;
    change({ orgs: c.orgs.includes(name) ? c.orgs : [...c.orgs, name], current: name });
    setNewOrg("");
    setAddOpen(false);
  };

  const openGift = (g: Gift | null) => {
    setEditing(g?.id ?? null);
    setGiftValidated(false);
    setGiftForm({
      date: g?.date || new Date().toISOString().slice(0, 10),
      amount: g ? String(g.amount) : "",
      org: g?.org || c.current,
      receipt: g ? g.receipt : false,
    });
    giftRef.current?.showModal();
  };

  const submitGift = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      setGiftValidated(true);
      return;
    }
    const data = { date: giftForm.date, amount: Number(giftForm.amount), org: giftForm.org, receipt: giftForm.receipt };
    if (editing) {
      change({ gifts: c.gifts.map((g) => (g.id === editing ? { ...g, ...data } : g)) });
    } else {
      const total = c.total + data.amount;
      change({ gifts: [...c.gifts, { id: Store.uid("g"), ...data }], total });
      setTotalText(fmtTotal(total));
    }
    giftRef.current?.close();
    toast(editing ? "Gåvan är ändrad – glöm inte att spara" : "Gåvan är tillagd och summan uppdaterad – glöm inte att spara");
  };

  const deleteGift = async () => {
    const id = editing;
    giftRef.current?.close();
    const ok = await confirm({ title: "Ta bort gåvan?", text: "Den försvinner från listan på hemsidan. Summan ändras inte automatiskt." });
    if (!ok) return;
    change({ gifts: c.gifts.filter((g) => g.id !== id) });
  };

  const saveAll = () => {
    if (!c.text.trim()) {
      textRef.current?.focus();
      toast("Texten på hemsidan får inte vara tom");
      return;
    }
    Store.saveCharity(c);
    setDirty(false);
    toast("Ändringarna är sparade");
  };

  const cancel = async () => {
    if (dirty) {
      const ok = await confirm({ title: "Ångra ändringarna?", text: "Allt du ändrat sedan du senast sparade försvinner.", ok: "Ångra ändringar" });
      if (!ok) return;
    }
    const saved = Store.charity();
    setC(saved);
    setTotalText(fmtTotal(saved.total));
    setDirty(false);
  };

  const gifts = c.gifts.slice().sort((a, b) => b.date.localeCompare(a.date));
  const shortPeriod = c.period.replace(/(\w{3})\w*$/u, "$1");

  return (
    <section className="admin-view">
      <header className="admin-head">
        <div>
          <h1>Välgörenhet</h1>
          <p>Här ändrar du vem du samlar in till och hur mycket som har samlats in.</p>
        </div>
      </header>

      <div className="a-editor">
        <div className="a-card a-editor-main">
          <h2 className="a-card-title">Insamling just nu</h2>

          <fieldset className="field">
            <legend>Vem samlar du in till?</legend>
            <div className="opts">
              {c.orgs.map((o) => (
                <label key={o} className="opt">
                  <input type="radio" name="org" value={o} checked={o === c.current} onChange={() => chooseOrg(o)} />
                  <span>{o}</span>
                </label>
              ))}
              <button
                type="button"
                className="a-opt-add"
                onClick={() => {
                  flushSync(() => setAddOpen(true)); // raden måste synas innan den kan få fokus
                  newOrgRef.current?.focus();
                }}
              >
                + Annan organisation
              </button>
            </div>
            <div className="a-inline-add" hidden={!addOpen}>
              <input
                ref={newOrgRef}
                type="text"
                placeholder="Organisationens namn"
                aria-label="Ny organisation"
                value={newOrg}
                onChange={(e) => setNewOrg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addOrg();
                  }
                }}
              />
              <button type="button" className="btn btn-dark btn-sm" onClick={addOrg}>Lägg till</button>
              <button type="button" className="a-link" onClick={() => setAddOpen(false)}>Avbryt</button>
            </div>
          </fieldset>

          <label className="field">
            <span>Text på hemsidan</span>
            <textarea ref={textRef} name="text" rows={2} value={c.text} onChange={(e) => change({ text: e.target.value })}></textarea>
            <small className="a-hint">Syns i infobaren högst upp och på sidan Välgörenhet.</small>
          </label>

          <div className="field-row">
            <label className="field">
              <span>Insamlat hittills (kr)</span>
              <input
                type="text"
                inputMode="numeric"
                name="total"
                value={totalText}
                onChange={(e) => {
                  setTotalText(e.target.value);
                  change({ total: parseKr(e.target.value) });
                }}
                onBlur={() => setTotalText(fmtTotal(c.total))}
              />
            </label>
            <label className="field">
              <span>Period (valfritt)</span>
              <input
                type="text"
                name="period"
                placeholder="t.ex. 1–31 oktober"
                value={c.period}
                onChange={(e) => change({ period: e.target.value })}
              />
            </label>
          </div>

          <div className="a-toggle-row">
            <div>
              <strong>Visa insamlad summa på hemsidan</strong>
              <small>Stäng av om du hellre vill visa bara texten</small>
            </div>
            <label className="a-switch a-switch--pink">
              <input
                type="checkbox"
                name="showTotal"
                aria-label="Visa insamlad summa"
                checked={c.showTotal}
                onChange={(e) => change({ showTotal: e.target.checked })}
              />
              <span></span>
            </label>
          </div>

          <hr className="a-sep" />

          <div className="a-gifts-head">
            <div>
              <h2 className="a-card-title">Gåvor</h2>
              <small className="a-hint">Varje gåva visas i listan på sidan Välgörenhet.</small>
            </div>
            <button type="button" className="btn btn-dark btn-sm" onClick={() => openGift(null)}>+ Lägg till gåva</button>
          </div>
          <div className="a-gifts">
            {gifts.length ? (
              gifts.map((g) => (
                <div key={g.id} className="a-gift">
                  <span className="a-gift-date">{fmtDate(g.date, true)}</span>
                  <span className="a-gift-org">{g.org}</span>
                  <strong>{kr(g.amount)}</strong>
                  {g.receipt ? <span className="pill">Kvitto ✓</span> : <span className="pill pill--hidden">Inget kvitto</span>}
                  <button type="button" className="a-link" onClick={() => openGift(g)}>Ändra</button>
                </div>
              ))
            ) : (
              <p className="a-hint">Inga gåvor än.</p>
            )}
          </div>
        </div>

        <aside className="a-editor-side">
          <div className="a-card">
            <p className="a-card-label">Så här syns det på hemsidan</p>
            <div className="a-pv-bar">{c.text || "–"}</div>
            <div className="a-pv-total" hidden={!c.showTotal}>
              <small>Insamlat hittills</small>
              <strong>{kr(c.total)}</strong>
              <small>till {c.current}{c.period ? " · " + shortPeriod : ""}</small>
            </div>
          </div>
          <button type="button" className="btn btn-dark btn-block" onClick={saveAll}>Spara ändringar</button>
          <button type="button" className="btn btn-outline btn-block a-btn-white" onClick={cancel}>Avbryt</button>
        </aside>
      </div>

      {/* Gåva */}
      <dialog className="a-modal a-modal--sm" ref={giftRef} onClick={closeOnBackdrop}>
        <form className={giftValidated ? "was-validated" : undefined} noValidate onSubmit={submitGift}>
          <header className="a-modal-head">
            <h2>{editing ? "Ändra gåva" : "Lägg till gåva"}</h2>
            <button type="button" className="a-close" aria-label="Stäng" onClick={() => giftRef.current?.close()}>×</button>
          </header>
          <div className="a-modal-body a-modal-body--stack">
            <div className="field-row">
              <label className="field">
                <span>Datum</span>
                <input
                  type="date"
                  name="date"
                  required
                  value={giftForm.date}
                  onChange={(e) => setGiftForm((f) => ({ ...f, date: e.target.value }))}
                />
              </label>
              <label className="field">
                <span>Belopp (kr)</span>
                <input
                  type="number"
                  name="amount"
                  min={1}
                  step={1}
                  required
                  value={giftForm.amount}
                  onChange={(e) => setGiftForm((f) => ({ ...f, amount: e.target.value }))}
                />
              </label>
            </div>
            <label className="field">
              <span>Organisation</span>
              <select
                name="org"
                className="a-select"
                value={giftForm.org}
                onChange={(e) => setGiftForm((f) => ({ ...f, org: e.target.value }))}
              >
                {c.orgs.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="check">
              <input
                type="checkbox"
                name="receipt"
                checked={giftForm.receipt}
                onChange={(e) => setGiftForm((f) => ({ ...f, receipt: e.target.checked }))}
              />
              <span>Kvittot är delat på Instagram</span>
            </label>
          </div>
          <footer className="a-modal-foot">
            <button type="button" className="a-link a-link--danger a-mr-auto" hidden={!editing} onClick={deleteGift}>
              Ta bort gåvan
            </button>
            <button type="button" className="btn btn-outline" onClick={() => giftRef.current?.close()}>Avbryt</button>
            <button type="submit" className="btn btn-dark">Spara</button>
          </footer>
        </form>
      </dialog>
    </section>
  );
}
