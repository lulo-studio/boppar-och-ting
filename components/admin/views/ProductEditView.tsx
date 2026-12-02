"use client";

// Vy: Lägg till / ändra produkt   #produkter/ny  ·  #produkter/<id>

import { useRef, useState } from "react";
import { kr } from "@/lib/admin/format";
import { readImage } from "@/lib/admin/images";
import { Store } from "@/lib/admin/store";
import type { ProductStatus } from "@/lib/admin/types";
import type { Category } from "@/lib/types";
import { AdminPH, useAdminUI } from "../AdminUI";

const MAX_IMAGES = 6;

export default function ProductEditView({ param }: { param: string }) {
  const isNew = param === "ny";
  const existing = isNew ? undefined : Store.product(param);

  if (!isNew && !existing) {
    return (
      <section className="admin-view">
        <p className="admin-crumb"><a href="#produkter">Produkter</a> / Hittades inte</p>
        <h1 className="admin-title">Produkten finns inte</h1>
        <a href="#produkter" className="btn btn-dark">Till produkterna</a>
      </section>
    );
  }
  return <Editor id={existing?.id ?? null} />;
}

function Editor({ id }: { id: string | null }) {
  const { toast, confirm } = useAdminUI();
  const existing = id ? Store.product(id) : undefined;
  const formRef = useRef<HTMLFormElement>(null);

  // Utkast – sparas först vid Publicera / Spara som utkast
  const [name, setName] = useState(existing?.name ?? "");
  const [category, setCategory] = useState<Category>(existing?.category ?? "lampa");
  const [price, setPrice] = useState(existing ? String(existing.price) : "");
  const [size, setSize] = useState(existing?.size != null ? String(existing.size) : "");
  const [desc, setDesc] = useState(existing?.desc ?? "");
  const [status, setStatus] = useState<ProductStatus>(existing?.status ?? "tillganglig");
  const [visible, setVisible] = useState(!(existing?.hidden ?? false));
  const [images, setImages] = useState<string[]>(existing?.images ?? []);
  const [validated, setValidated] = useState(false);

  // Dra för att ändra ordning på bilderna
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  const addFiles = async (input: HTMLInputElement) => {
    const files = [...(input.files ?? [])].slice(0, MAX_IMAGES - images.length);
    const added: string[] = [];
    for (const f of files) {
      try {
        added.push(await readImage(f));
      } catch {
        toast("Kunde inte läsa bilden");
      }
    }
    input.value = "";
    setImages((prev) => [...prev, ...added].slice(0, MAX_IMAGES));
  };

  const dropOn = (i: number) => {
    if (dragFrom !== null) {
      setImages((prev) => {
        const next = prev.slice();
        const [moved] = next.splice(dragFrom, 1);
        next.splice(i, 0, moved);
        return next;
      });
    }
    setDragFrom(null);
    setDragOver(null);
  };

  const save = (hidden: boolean) => {
    const form = formRef.current!;
    if (!form.checkValidity()) {
      setValidated(true);
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }
    const savedId = Store.saveProduct(id, {
      name: name.trim(),
      category,
      price: Number(price),
      size: Number(size) || null,
      desc: desc.trim(),
      status,
      images,
      hidden,
    });
    if (!savedId) {
      toast("Bilderna är för stora för demoläget – prova färre bilder");
      return;
    }
    toast(hidden ? `${name} är sparad som utkast` : `${name} är publicerad`);
    location.hash = "#produkter";
  };

  const remove = async () => {
    if (!existing) return;
    const ok = await confirm({
      title: `Ta bort ${existing.name}?`,
      text: "Produkten försvinner från hemsidan och går inte att få tillbaka.",
    });
    if (!ok) return;
    Store.removeProduct(existing.id);
    toast(`${existing.name} är borttagen`);
    location.hash = "#produkter";
  };

  // Tomma platshållare så det ser ut som designen när det finns få bilder
  const empties = Math.max(0, 3 - images.length);

  return (
    <section className="admin-view">
      <p className="admin-crumb">
        <a href="#produkter">Produkter</a> / {existing ? existing.name : "Ny produkt"}
      </p>
      <h1 className="admin-title">{existing ? "Ändra produkt" : "Lägg till produkt"}</h1>

      <form
        ref={formRef}
        className={`a-editor${validated ? " was-validated" : ""}`}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          save(!visible);
        }}
      >
        <div className="a-card a-editor-main">
          <div className="field">
            <span>Bilder</span>
            <div className="a-images" onDragOver={(e) => dragFrom !== null && e.preventDefault()}>
              {images.map((src, i) => (
                <div
                  key={i + src.slice(-24)}
                  className={[
                    "a-img",
                    i === 0 && "is-main",
                    dragFrom === i && "is-dragging",
                    dragOver === i && "is-over",
                  ].filter(Boolean).join(" ")}
                  draggable
                  data-i={i}
                  onDragStart={(e) => {
                    setDragFrom(i);
                    e.dataTransfer.effectAllowed = "move";
                  }}
                  onDragOver={(e) => {
                    if (dragFrom === null) return;
                    e.preventDefault();
                    setDragOver(i);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    dropOn(i);
                  }}
                  onDragEnd={() => {
                    setDragFrom(null);
                    setDragOver(null);
                  }}
                >
                  {i === 0 && <span className="a-img-tag">Huvudbild</span>}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Bild ${i + 1}`} />
                  <button
                    type="button"
                    className="a-img-remove"
                    aria-label={`Ta bort bild ${i + 1}`}
                    onClick={() => setImages((prev) => prev.filter((_, j) => j !== i))}
                  >
                    ×
                  </button>
                </div>
              ))}
              {Array.from({ length: empties }, (_, i) => {
                const main = images.length === 0 && i === 0;
                return (
                  <div key={"empty" + i} className={`a-img a-img--empty${main ? " is-main" : ""}`}>
                    {main && <span className="a-img-tag">Huvudbild</span>}
                    <AdminPH />
                    <span>Produktbild</span>
                  </div>
                );
              })}
              {images.length < MAX_IMAGES && (
                <label className="a-img a-img--add">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={(e) => addFiles(e.currentTarget)}
                  />
                  <span className="a-plus">+</span>
                  <span>Lägg till</span>
                </label>
              )}
            </div>
            <p className="a-hint">Tips: ta bilderna i dagsljus. Den första blir huvudbild – dra för att ändra ordning.</p>
          </div>

          <label className="field">
            <span>Namn</span>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="t.ex. Mintkupolen"
              required
            />
          </label>

          <fieldset className="field">
            <legend>Kategori</legend>
            <div className="opts">
              <label className="opt">
                <input type="radio" name="category" value="lampa" checked={category === "lampa"} onChange={() => setCategory("lampa")} />
                <span>Lampa</span>
              </label>
              <label className="opt">
                <input type="radio" name="category" value="vas" checked={category === "vas"} onChange={() => setCategory("vas")} />
                <span>(.)(.) Vas</span>
              </label>
            </div>
          </fieldset>

          <div className="field-row">
            <label className="field">
              <span>Pris (kr)</span>
              <input
                type="number"
                name="price"
                min={0}
                step={5}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="650"
                required
              />
            </label>
            <label className="field">
              <span>Höjd (cm)</span>
              <input type="number" name="size" min={0} value={size} onChange={(e) => setSize(e.target.value)} placeholder="24" />
            </label>
          </div>

          <label className="field">
            <span>Beskrivning</span>
            <textarea
              name="desc"
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Var kommer glaset ifrån, hur är den målad …"
            ></textarea>
          </label>

          <fieldset className="field">
            <legend>Status</legend>
            <div className="opts">
              {(
                [
                  ["tillganglig", "Tillgänglig"],
                  ["bokad", "Bokad"],
                  ["sald", "Såld"],
                ] as const
              ).map(([v, l]) => (
                <label key={v} className="opt">
                  <input type="radio" name="status" value={v} checked={status === v} onChange={() => setStatus(v)} />
                  <span>{l}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="a-editor-side">
          <div className="a-card">
            <p className="a-card-label">Så här syns den på hemsidan</p>
            <div className="a-preview-card">
              <div className="a-preview-media">
                {images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={images[0]} alt="" />
                ) : (
                  <>
                    <AdminPH />
                    <span>Produktbild</span>
                  </>
                )}
              </div>
              <div className="a-preview-body">
                <strong>{name || "Produktnamn"}</strong>
                <span>{price ? kr(price) : "– kr"}</span>
              </div>
            </div>
          </div>

          <div className="a-card a-toggle-card">
            <div>
              <strong>Visa på hemsidan</strong>
              <small>Stäng av för att spara utan att visa den</small>
            </div>
            <label className="a-switch">
              <input
                type="checkbox"
                name="visible"
                checked={visible}
                onChange={(e) => setVisible(e.target.checked)}
                aria-label="Visa på hemsidan"
              />
              <span></span>
            </label>
          </div>

          <button type="submit" className="btn btn-dark btn-block">Publicera</button>
          <button type="button" className="btn btn-outline btn-block a-btn-white" onClick={() => save(true)}>
            Spara som utkast
          </button>
          {existing && (
            <button type="button" className="a-link a-link--danger a-delete-product" onClick={remove}>
              Ta bort produkten
            </button>
          )}
        </aside>
      </form>
    </section>
  );
}
