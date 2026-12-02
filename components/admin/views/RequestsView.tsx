"use client";

// Vy: Förfrågningar   #forfragningar  ·  #forfragningar/<id>

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { firstName, fmtWhen } from "@/lib/admin/format";
import { Store } from "@/lib/admin/store";
import type { RequestStatus, SpecialRequest } from "@/lib/admin/types";
import { AdminPH, Chips, useAdminUI } from "../AdminUI";

const TYPE = { lampa: "Lampa", vas: "Vas", annat: "Något annat" };
const SIZE = { liten: "Liten", mellan: "Mellan", stor: "Stor" };
const SIZE_LONG = { liten: "Liten · ca 15 cm", mellan: "Mellan · ca 22 cm", stor: "Stor · ca 30 cm" };
const COLOR: Record<string, [string, string | null]> = {
  rosa: ["Rosa", "#e48aa3"],
  smorgul: ["Smörgul", "#e9c45a"],
  gron: ["Grön", "#8fa07a"],
  bla: ["Blå", "#7d9cc4"],
  brun: ["Brun", "#9a6b4f"],
  overraska: ["Överraska mig", null],
};
const STATUS: Record<RequestStatus, [string, string]> = {
  ny: ["Ny", "pill--new"],
  besvarad: ["Besvarad", ""],
  klar: ["Klar", "pill--done"],
  arkiverad: ["Arkiverad", "pill--hidden"],
};
const TOAST: Partial<Record<RequestStatus, string>> = {
  besvarad: "Markerad som besvarad",
  klar: "Markerad som klar",
  arkiverad: "Förfrågan är arkiverad",
};

type Filter = "ny" | "besvarad" | "klar" | "alla";

// Filter och vald förfrågan ligger kvar när man byter vy och kommer tillbaka
let lastFilter: Filter = "ny";
let lastSelected: string | null = null;

const summary = (r: SpecialRequest) =>
  [
    TYPE[r.type],
    r.ownGlass ? "eget glas" : null,
    ...(r.ownGlass ? [] : r.colors.map((c) => COLOR[c]?.[0])),
    r.ownGlass ? null : SIZE[r.size],
  ]
    .filter(Boolean)
    .join(" · ");

const Pill = ({ r }: { r: SpecialRequest }) => <span className={`pill ${STATUS[r.status][1]}`}>{STATUS[r.status][0]}</span>;

export default function RequestsView({ param }: { param: string | null }) {
  const { toast, confirm } = useAdminUI();
  const detailRef = useRef<HTMLDivElement>(null);
  const [filter, setFilterState] = useState<Filter>(lastFilter);
  const [selectedState, setSelectedState] = useState<string | null>(param ?? lastSelected);
  const setSelected = (id: string | null) => {
    lastSelected = id;
    setSelectedState(id);
  };

  const all = Store.requests().sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  const n = (s: RequestStatus) => all.filter((r) => r.status === s).length;
  const list = filter === "alla" ? all.filter((r) => r.status !== "arkiverad") : all.filter((r) => r.status === filter);
  // Finns den valda inte i listan väljs den första
  const selected = list.some((r) => r.id === selectedState) ? selectedState : (list[0]?.id ?? null);
  lastSelected = selected;
  const current = all.find((r) => r.id === selected);

  const chooseFilter = (f: Filter) => {
    lastFilter = f;
    setFilterState(f);
    setSelected(null);
  };

  const choose = (id: string) => {
    flushSync(() => setSelected(id));
    if (window.innerWidth < 900) detailRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const setStatus = async (r: SpecialRequest, status: RequestStatus) => {
    if (status === "arkiverad") {
      const ok = await confirm({ title: "Arkivera förfrågan?", text: `${r.name}s förfrågan försvinner ur listorna.`, ok: "Arkivera" });
      if (!ok) return;
    }
    Store.setRequestStatus(r.id, status);
    toast(TOAST[status] ?? "");
    // Ligg kvar på samma förfrågan om den fortfarande syns i filtret
    if (filter !== "alla" && filter !== status) setSelected(null);
  };

  return (
    <section className="admin-view">
      <header className="admin-head">
        <div>
          <h1>Förfrågningar</h1>
          <p>Specialbeställningar som kommer in via formuläret på hemsidan.</p>
        </div>
      </header>

      <Chips
        label="Filtrera förfrågningar"
        items={[
          { key: "ny", label: `Nya (${n("ny")})` },
          { key: "besvarad", label: `Besvarade (${n("besvarad")})` },
          { key: "klar", label: `Klara (${n("klar")})` },
          { key: "alla", label: "Alla" },
        ]}
        active={filter}
        onChange={chooseFilter}
      />

      <div className="a-requests">
        <div className="a-req-list-col">
          {list.length ? (
            list.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`a-req-item${r.id === selected ? " is-active" : ""}`}
                onClick={() => choose(r.id)}
              >
                <span className="a-req-item-top">
                  <strong>{r.name}</strong>
                  <Pill r={r} />
                </span>
                <span className="a-req-item-sum">{summary(r)}</span>
                <small>{fmtWhen(r.receivedAt)}</small>
              </button>
            ))
          ) : (
            <div className="a-placeholder">{filter === "ny" ? "Inga nya förfrågningar." : "Inget här än."}</div>
          )}
        </div>
        <div ref={detailRef}>{list.length > 0 && <Detail r={current} onStatus={setStatus} />}</div>
      </div>
    </section>
  );
}

function Detail({ r, onStatus }: { r: SpecialRequest | undefined; onStatus: (r: SpecialRequest, s: RequestStatus) => void }) {
  if (!r) return <div className="a-card a-req-detail a-req-empty">Välj en förfrågan i listan.</div>;

  const reply = `mailto:${r.email}?subject=${encodeURIComponent("Din förfrågan hos Boppar & ting")}&body=${encodeURIComponent(
    `Hej ${firstName(r.name)}!\n\nTack för din förfrågan! `,
  )}`;

  const next: [RequestStatus, string] | null =
    r.status === "ny"
      ? ["besvarad", "Markera som besvarad"]
      : r.status === "besvarad"
        ? ["klar", "Markera som klar"]
        : r.status === "arkiverad"
          ? ["besvarad", "Återställ"]
          : null;

  return (
    <article className="a-card a-req-detail">
      <header className="a-req-head">
        <div>
          <h2>{r.name}</h2>
          <small>Inkom {fmtWhen(r.receivedAt).replace("Idag", "idag")}</small>
        </div>
        <Pill r={r} />
      </header>
      <p className="a-req-contact">
        <a href={`mailto:${r.email}`}>{r.email}</a>
        {r.phone && (
          <>
            {" "}
            <a href={`tel:${r.phone.replace(/\s/g, "")}`}>{r.phone}</a>
          </>
        )}
      </p>
      <dl className="a-req-list">
        <div><dt>Vad</dt><dd>{TYPE[r.type]}</dd></div>
        <div>
          <dt>Färger</dt>
          <dd className="a-colors">
            {r.colors.length
              ? r.colors.map((c) => (
                  <span key={c} className="a-color">
                    {COLOR[c]?.[1] && <i style={{ background: COLOR[c][1]! }}></i>}
                    {COLOR[c]?.[0] ?? c}
                  </span>
                ))
              : "–"}
          </dd>
        </div>
        <div><dt>Storlek</dt><dd>{SIZE_LONG[r.size] || "–"}</dd></div>
        <div><dt>Eget glas</dt><dd>{r.ownGlass ? "Ja, har ett eget glas" : "Nej, Anne får välja"}</dd></div>
        <div><dt>Behövs till</dt><dd>{r.needBy || "–"}</dd></div>
      </dl>
      <p className="a-req-label">Beskrivning</p>
      <p className="a-req-desc">{r.desc}</p>
      {r.image && (
        <>
          <p className="a-req-label">Bifogad bild</p>
          <div className="a-req-image"><AdminPH /></div>
        </>
      )}
      <footer className="a-req-actions">
        <a className="btn btn-dark btn-sm" href={reply}>Svara via mejl</a>
        {next && (
          <button className="btn btn-outline btn-sm a-btn-white" onClick={() => onStatus(r, next[0])}>{next[1]}</button>
        )}
        {r.status !== "arkiverad" && (
          <button className="a-link a-link--danger a-ml-auto" onClick={() => onStatus(r, "arkiverad")}>Arkivera</button>
        )}
      </footer>
    </article>
  );
}
