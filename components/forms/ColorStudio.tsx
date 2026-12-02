"use client";

// ==========================================================
// Färgverktyget på Specialbeställning: palett med färgrutor,
// egen färg, "hur mycket" per färg och skalor för ton / styrka / uttryck.
// Färgerna finns i lib/data/colors.ts.
// Alla val är vanliga formulärfält och skickas med formuläret.
// ==========================================================

import { useRef, useState, type CSSProperties } from "react";
import { AMOUNTS, COLORS, DEFAULT_CUSTOM_HEX, SCALES } from "@/lib/data/colors";

type ScaleKey = (typeof SCALES)[number]["key"];

const BRIGHTNESS = [1.18, 1.08, 1, 0.88, 0.74];
const SATURATE = [0.45, 0.72, 1, 1.25, 1.5];

const cssVar = (name: string, value: string | number) => ({ [name]: value }) as CSSProperties;

export default function ColorStudio() {
  const pickerRef = useRef<HTMLInputElement>(null);
  const [checked, setChecked] = useState<Set<string>>(() => new Set(COLORS.filter((c) => c.on).map((c) => c.id)));
  const [surprise, setSurprise] = useState(false);
  const [customHex, setCustomHex] = useState(DEFAULT_CUSTOM_HEX);
  const [amounts, setAmounts] = useState<Record<string, number>>({});
  const [scales, setScales] = useState<Record<ScaleKey, number>>({ ton: 3, styrka: 3, uttryck: 3 });

  const customOn = checked.has("egen");

  // Valda färger i palettens ordning, egen färg sist
  const selected = [
    ...COLORS.filter((c) => checked.has(c.id)),
    ...(customOn ? [{ id: "egen", name: "Egen färg", hex: customHex }] : []),
  ];
  const amountOf = (id: string) => amounts[id] ?? 2;

  const toggle = (id: string, on: boolean) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  const openPicker = () => {
    const el = pickerRef.current;
    if (!el) return;
    el.disabled = false; // måste vara påslagen innan den kan öppnas
    try {
      el.showPicker();
    } catch {
      el.click();
    }
  };

  // Klick på "Egen färg" öppnar färgväljaren direkt
  const toggleCustom = (on: boolean) => {
    toggle("egen", on);
    if (on) openPicker();
  };

  const note = surprise ? "+ Anne får gärna överraska" : selected.length === 1 ? "1 färg" : `${selected.length} färger`;
  const stripFilter = `brightness(${BRIGHTNESS[scales.ton - 1]}) saturate(${SATURATE[scales.styrka - 1]})`;

  return (
    <fieldset className={`field color-studio${surprise ? " is-surprise" : ""}`}>
      <legend>Färger du gillar</legend>
      <p className="field-hint">Välj gärna flera – och berätta hur mycket du vill ha av varje.</p>

      <div className="palette" role="group" aria-label="Färgpalett">
        {COLORS.map((c) => (
          <label key={c.id} className="sw" title={c.name}>
            <input
              type="checkbox"
              name="farger"
              value={c.id}
              checked={checked.has(c.id)}
              onChange={(e) => toggle(c.id, e.target.checked)}
            />
            <span className="sw-dot" style={cssVar("--c", c.hex)}></span>
            <span className="sw-name">{c.name}</span>
          </label>
        ))}
        <label className="sw sw--custom" title="Välj en egen färg">
          <input
            type="checkbox"
            name="farger"
            value="egen"
            checked={customOn}
            onChange={(e) => toggleCustom(e.target.checked)}
          />
          <span className="sw-dot" style={cssVar("--c", customHex)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </span>
          <span className="sw-name">Egen färg</span>
        </label>
        <input
          ref={pickerRef}
          type="color"
          className="sw-picker"
          name="egen_farg"
          value={customHex}
          onChange={(e) => setCustomHex(e.target.value)}
          aria-label="Välj egen färg"
          disabled={!customOn}
        />
        <label className="sw sw--surprise" title="Anne väljer åt dig">
          <input
            type="checkbox"
            name="farger"
            value="overraska"
            checked={surprise}
            onChange={(e) => setSurprise(e.target.checked)}
          />
          <span className="sw-dot">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3l2.2 5.3L20 9l-4.4 3.8L17 19l-5-3-5 3 1.4-6.2L4 9l5.8-.7z" />
            </svg>
          </span>
          <span className="sw-name">Överraska mig</span>
        </label>
      </div>

      <div className="mix" hidden={selected.length === 0}>
        <div className="mix-head">
          <span className="mix-title">Din palett</span>
          <span className="mix-note">{note}</span>
        </div>
        <div className="mix-strip" aria-hidden="true" style={{ filter: stripFilter }}>
          {selected.map((c) => (
            <span key={c.id} style={{ ...cssVar("--c", c.hex), flexGrow: amountOf(c.id) }}></span>
          ))}
        </div>
        <ul className="mix-list">
          {selected.map((c) => (
            <li key={c.id} className="mix-row">
              {c.id === "egen" ? (
                <button
                  type="button"
                  className="mix-dot mix-dot--edit"
                  style={cssVar("--c", c.hex)}
                  aria-label="Byt egen färg"
                  title="Byt färg"
                  onClick={openPicker}
                ></button>
              ) : (
                <span className="mix-dot" style={cssVar("--c", c.hex)}></span>
              )}
              <span className="mix-name">{c.name}</span>
              <span className="seg" role="radiogroup" aria-label={`Hur mycket ${c.name}`}>
                {AMOUNTS.map((a) => (
                  <label key={a.v}>
                    <input
                      type="radio"
                      name={`mangd_${c.id}`}
                      value={a.label}
                      checked={amountOf(c.id) === a.v}
                      onChange={() => setAmounts((prev) => ({ ...prev, [c.id]: a.v }))}
                    />
                    <span>{a.label}</span>
                  </label>
                ))}
              </span>
              <button
                type="button"
                className="mix-remove"
                aria-label={`Ta bort ${c.name}`}
                onClick={() => toggle(c.id, false)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mood">
        <p className="mood-title">Känslan i färgerna</p>
        {SCALES.map((s) => {
          const value = scales[s.key];
          const label = s.labels[value - 1];
          return (
            <div key={s.key} className={`scale scale--${s.key}`}>
              <div className="scale-top">
                <span>{s.title}</span>
                <output>{label}</output>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={value}
                aria-label={s.aria}
                aria-valuetext={label}
                style={cssVar("--p", ((value - 1) / 4) * 100 + "%")}
                onChange={(e) => setScales((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
              />
              <div className="scale-ends">
                <span>{s.labels[0]}</span>
                <span>{s.labels[4]}</span>
              </div>
              <input type="hidden" name={s.key} value={label} />
            </div>
          );
        })}
      </div>

      <label className="field">
        <span>Något mer om färgerna? (valfritt)</span>
        <input
          type="text"
          name="farg_kommentar"
          placeholder="t.ex. som en sommaräng, eller ska matcha gröna gardiner"
        />
      </label>
    </fieldset>
  );
}
