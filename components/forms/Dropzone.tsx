"use client";

// Bilduppladdning med dra & släpp (JPG eller PNG).

import { useRef, useState, type DragEvent } from "react";
import PlaceholderIcon from "@/components/site/PlaceholderIcon";

export default function Dropzone({ name }: { name: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [drag, setDrag] = useState(false);

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
    setDrag(true);
  };
  const onDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files[0];
    const input = inputRef.current;
    if (!f || !input || !/^image\/(jpeg|png)$/.test(f.type)) return;
    const dt = new DataTransfer();
    dt.items.add(f);
    input.files = dt.files;
    setFile(f);
  };

  const cls = ["dropzone", file && "has-file", drag && "is-drag"].filter(Boolean).join(" ");

  return (
    <label className={cls} onDragEnter={onDragOver} onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}>
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept="image/jpeg,image/png"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      />
      <PlaceholderIcon />
      <span className="dropzone-label">
        {file ? (
          <>
            <strong>{file.name}</strong>
            <span>{Math.round(file.size / 1024)} kB · klicka för att byta</span>
          </>
        ) : (
          <>
            <strong>Dra hit en bild eller klicka för att välja</strong>
            <span>Inspiration eller en bild på ditt glas · JPG eller PNG</span>
          </>
        )}
      </span>
    </label>
  );
}
