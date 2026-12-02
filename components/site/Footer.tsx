"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/data/config";
import Logo from "./Logo";

const BUILD_YEAR = new Date().getFullYear();

// Startsidan har en större sidfot med länkar, övriga sidor den enkla.
export default function Footer() {
  const isHome = usePathname() === "/";
  // Byggåret i HTML:en, uppdateras till innevarande år i webbläsaren.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const copyright = (
    <p className="small muted">
      © <span id="year">{year}</span> Boppar &amp; ting · Hemsida av Mira &amp; Kristoffer
    </p>
  );

  if (isHome) {
    return (
      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="#top" className="brand">
            <Logo />
            <span className="brand-name">Boppar &amp; ting</span>
          </a>
          <nav aria-label="Sidfot">
            <ul className="footer-links">
              <li><Link href="/lampor">Lampor</Link></li>
              <li><Link href="/vaser">Vaser</Link></li>
              <li><Link href="/skotselrad">Skötselråd</Link></li>
              <li><a href="#kontakt">Kontakt</a></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener">{INSTAGRAM_HANDLE}</a></li>
            </ul>
          </nav>
          {copyright}
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer site-footer--simple">
      <div className="container footer-inner">
        <Link href="/" className="wordmark">
          <Logo />
        </Link>
        <p className="footer-contact small muted">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ·{" "}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener">{INSTAGRAM_HANDLE}</a>
        </p>
        {copyright}
      </div>
    </footer>
  );
}
