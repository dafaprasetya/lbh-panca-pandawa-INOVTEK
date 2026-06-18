"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const sectionLabels: Record<string, string> = {
  hero: "Beranda",
  about: "Tentang",
  services: "Layanan",
  team: "Tim",
  testimonials: "Testimoni",
  contact: "Kontak",
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { company, sectionOrder, contacts } = siteConfig;

  const navKeys = sectionOrder.filter((key) => key !== "hero");
  const phone = contacts.find((c) => c.type === "phone" || c.type === "whatsapp");
  const email = contacts.find((c) => c.type === "email");

  return (
    <header className="sticky top-0 z-40">
      {/* Top contact bar */}
      <div className="hidden bg-secondary text-background/80 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-6 px-6 py-2 text-xs">
          {phone && (
            <a
              href={phone.href}
              className="flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Phone size={14} aria-hidden />
              {phone.value}
            </a>
          )}
          {email && (
            <a
              href={email.href}
              className="flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Mail size={14} aria-hidden />
              {email.value}
            </a>
          )}
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-muted/15 bg-background/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#hero" className="flex items-center gap-3">
            <Image
              src={company.logoUrl}
              alt={company.name}
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
            <span className="font-serif text-lg font-bold leading-tight text-primary">
              {company.name}
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {navKeys.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="text-sm font-medium uppercase tracking-wide text-text transition-colors hover:text-primary"
                >
                  {sectionLabels[key] ?? key}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-secondary transition-opacity hover:opacity-90 sm:inline-block"
            >
              Hubungi Kami
            </a>
            <button
              type="button"
              aria-label="Buka menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="text-primary lg:hidden"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>

        {open && (
          <ul className="border-t border-muted/15 px-6 py-4 lg:hidden">
            {navKeys.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-sm font-medium uppercase tracking-wide text-text transition-colors hover:text-primary"
                >
                  {sectionLabels[key] ?? key}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
