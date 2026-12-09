"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinic } from "../lib/data";

const links = [
  { href: "/", label: "Início" },
  { href: "/tratamentos", label: "Tratamentos" },
  { href: "/a-clinica", label: "A Clínica" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="ÁUREA Odontologia e Estética — Início">
          <span className="brand-name">
            ÁURE<em>A</em>
          </span>
          <span className="brand-sub">Odontologia e Estética</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fechar" : "Menu"}
        </button>

        <nav className={`nav${open ? " open" : ""}`} aria-label="Navegação principal">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            className="btn btn-dark nav-cta"
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agendar
          </a>
        </nav>
      </div>
    </header>
  );
}
