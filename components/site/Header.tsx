"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const NAV = [
  { href: "/lampor", label: "Lampor" },
  { href: "/vaser", label: "(.)(.) Vaser & Krukor" },
  { href: "/om-mig", label: "Om mig" },
  { href: "/valgorenhet", label: "Välgörenhet" },
  { href: "/skotselrad", label: "Skötselråd" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        {isHome ? (
          <a href="#top" className="brand" aria-label="Boppar & ting – till startsidan">
            <Logo />
            <span className="brand-name">Boppar &amp; ting</span>
          </a>
        ) : (
          <Link href="/" className="brand" aria-label="Boppar & ting – till startsidan" onClick={close}>
            <Logo />
            <span className="brand-name">Boppar &amp; ting</span>
          </Link>
        )}

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Stäng meny" : "Öppna meny"}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav id="main-nav" className={`main-nav${open ? " is-open" : ""}`} aria-label="Huvudmeny">
          <ul>
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={active ? "is-active" : undefined}
                    aria-current={active ? "page" : undefined}
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/specialbestallning" className="btn btn-dark btn-sm" onClick={close}>
            Specialbeställ
          </Link>
        </nav>
      </div>
    </header>
  );
}
