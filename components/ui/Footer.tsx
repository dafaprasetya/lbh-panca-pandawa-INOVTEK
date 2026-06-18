import Image from "next/image";
import { siteConfig } from "@/config/site.config";

const sectionLabels: Record<string, string> = {
  hero: "Beranda",
  about: "Tentang",
  services: "Layanan",
  team: "Tim",
  testimonials: "Testimoni",
  contact: "Kontak",
};

export default function Footer() {
  const { company, contacts, sectionOrder } = siteConfig;
  const navKeys = sectionOrder.filter((key) => key !== "hero");

  return (
    <footer className="bg-secondary text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={company.logoUrl}
              alt={company.name}
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="font-serif text-lg font-bold">{company.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/70">
            {company.tagline}
          </p>
        </div>

        {/* Navigation */}
        <div className="md:justify-self-center">
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-accent">
            Navigasi
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navKeys.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="text-background/80 transition-colors hover:text-accent"
                >
                  {sectionLabels[key] ?? key}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:justify-self-end">
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-accent">
            Kontak
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {contacts.map((contact) => (
              <li key={contact.type}>
                <a
                  href={contact.href}
                  className="text-background/80 transition-colors hover:text-accent"
                >
                  {contact.label}: {contact.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10 py-5 text-center text-xs text-background/60">
        © {company.foundedYear ? `${company.foundedYear} ` : ""}
        {company.name}. Hak cipta dilindungi.
      </div>
    </footer>
  );
}
