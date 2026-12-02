"use client";

// Vy: Bokningar   #bokningar

import { useState } from "react";
import { daysSince, firstName, fmtDate, kr, pickupName, relDays } from "@/lib/admin/format";
import { PICKED_EARLIER } from "@/lib/admin/seed";
import { Store } from "@/lib/admin/store";
import type { Booking, BookingStatus } from "@/lib/admin/types";
import { AdminPH, Chips, useAdminUI } from "../AdminUI";

const OVERDUE_DAYS = 5;

type Filter = BookingStatus | "alla";
let lastFilter: Filter = "vantar";

const productOf = (b: Booking) => Store.product(b.productId) ?? { name: "Borttagen produkt", price: 0, images: [] as string[] };

export default function BookingsView() {
  const { toast, confirm } = useAdminUI();
  const [filter, setFilterState] = useState<Filter>(lastFilter);
  const setFilter = (f: Filter) => {
    lastFilter = f;
    setFilterState(f);
  };
  const [open, setOpen] = useState<Set<string>>(new Set());

  const all = Store.bookings().sort((a, b) => (b.pickedAt || b.bookedAt).localeCompare(a.pickedAt || a.bookedAt));
  const by = (s: BookingStatus) => all.filter((b) => b.status === s);
  const counts = { vantar: by("vantar").length, hamtad: by("hamtad").length + PICKED_EARLIER, slappt: by("slappt").length };

  // "Alla": väntande först, sen resten
  const list = filter === "alla" ? [...by("vantar"), ...all.filter((b) => b.status !== "vantar")] : by(filter);

  const done = (b: Booking) => {
    Store.completeBooking(b.id);
    toast(`${productOf(b).name} är hämtad och såld`);
  };
  const release = async (b: Booking) => {
    const name = productOf(b).name;
    const ok = await confirm({
      title: "Släppa bokningen?",
      text: `${name} blir tillgänglig på hemsidan igen. Glöm inte att höra av dig till ${firstName(b.name)}.`,
      ok: "Släpp bokning",
    });
    if (!ok) return;
    Store.releaseBooking(b.id);
    toast(`Bokningen av ${name} är släppt`);
  };
  const toggleDetails = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section className="admin-view">
      <header className="admin-head">
        <div>
          <h1>Bokningar</h1>
          <p>Här ser du vem som har bokat vad och var de ska hämta.</p>
        </div>
      </header>

      <Chips
        label="Filtrera bokningar"
        items={[
          { key: "vantar", label: `Väntar på hämtning (${counts.vantar})` },
          { key: "hamtad", label: `Hämtade (${counts.hamtad})` },
          { key: "slappt", label: `Släppta (${counts.slappt})` },
          { key: "alla", label: "Alla" },
        ]}
        active={filter}
        onChange={setFilter}
      />

      <div className="a-bookings">
        {list.length ? (
          list.map((b) => (
            <BookingCard
              key={b.id}
              b={b}
              open={open.has(b.id)}
              onDone={() => done(b)}
              onRelease={() => release(b)}
              onDetails={() => toggleDetails(b.id)}
            />
          ))
        ) : (
          <div className="a-placeholder">{filter === "vantar" ? "Inga bokningar väntar just nu. 🎉" : "Inget här än."}</div>
        )}
      </div>
    </section>
  );
}

function BookingCard({
  b,
  open,
  onDone,
  onRelease,
  onDetails,
}: {
  b: Booking;
  open: boolean;
  onDone: () => void;
  onRelease: () => void;
  onDetails: () => void;
}) {
  const p = productOf(b);
  const days = daysSince(b.bookedAt);
  const overdue = b.status === "vantar" && days >= OVERDUE_DAYS;

  const pill = {
    vantar: <span className="pill pill--booked">Väntar på hämtning</span>,
    hamtad: <span className="pill pill--done">Hämtad · Såld</span>,
    slappt: <span className="pill pill--hidden">Släppt</span>,
  }[b.status];

  const when = {
    vantar: `Bokad ${fmtDate(b.bookedAt)} · ${relDays(days)}`,
    hamtad: `Hämtad ${fmtDate(b.pickedAt || b.bookedAt)}`,
    slappt: `Bokad ${fmtDate(b.bookedAt)} · släppt`,
  }[b.status];

  const mail = `mailto:${b.email}?subject=${encodeURIComponent("Din bokning – " + p.name)}`;
  const remind = `mailto:${b.email}?subject=${encodeURIComponent("Påminnelse: " + p.name + " väntar på dig")}&body=${encodeURIComponent(
    `Hej ${firstName(b.name)}!\n\nBara en påminnelse om att ${p.name} väntar på att hämtas. Hör av dig om du behöver mer tid.\n\nKram, Anne`,
  )}`;

  const cls = ["a-booking", overdue && "is-overdue", b.status !== "vantar" && "is-closed", open && "is-open"]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cls}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="a-booking-thumb">{p.images?.[0] ? <img src={p.images[0]} alt="" /> : <AdminPH />}</div>
      <div className="a-booking-info">
        <div className="a-booking-title">
          <h2>{p.name}</h2>
          <span className="a-booking-price">{kr(p.price)}</span>
          {pill}
        </div>
        <p className="a-booking-when">{when}</p>
        <dl className="a-booking-meta">
          <div><dt>Kund</dt><dd><strong>{b.name}</strong></dd></div>
          <div><dt>Hämtas i</dt><dd>{pickupName(b.pickup)}</dd></div>
          <div><dt>Telefon</dt><dd><a href={`tel:${b.phone.replace(/\s/g, "")}`}>{b.phone}</a></dd></div>
          {b.message ? (
            <div><dt>Meddelande</dt><dd>”{b.message}”</dd></div>
          ) : (
            <div></div>
          )}
          <div><dt>E-post</dt><dd><a href={`mailto:${b.email}`}>{b.email}</a></dd></div>
        </dl>
        {overdue && (
          <p className="a-booking-warn">
            Bokad för {days} dagar sedan och inte hämtad än. Vill du påminna kunden eller släppa bokningen?
          </p>
        )}
      </div>
      <div className="a-booking-actions">
        {b.status === "vantar" ? (
          <>
            <button className="btn btn-dark btn-sm" onClick={onDone}>Markera som hämtad och såld</button>
            <button className="btn btn-outline btn-sm a-btn-white" onClick={onRelease}>Släpp bokning</button>
            <a className="a-link a-link--danger" href={overdue ? remind : mail}>
              {overdue ? "Skicka påminnelse" : "Kontakta kunden"}
            </a>
          </>
        ) : (
          <button className="btn btn-outline btn-sm a-btn-white" aria-expanded={open} onClick={onDetails}>
            {open ? "Dölj detaljer" : "Visa detaljer"}
          </button>
        )}
      </div>
    </article>
  );
}
