import { icons } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export default function Contact() {
  const { contacts, company } = siteConfig;

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-secondary text-background scroll-mt-28"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div data-aos="fade-up">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent">
              Hubungi Kami
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              Konsultasikan Permasalahan Hukum Anda
            </h2>
            <span className="mt-5 block h-1 w-16 bg-accent" />
            <p className="mt-6 max-w-md text-background/80">
              {company.name} siap mendampingi Anda. Hubungi kami melalui kanal
              berikut.
            </p>
          </div>

          <ul
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            {contacts.map((contact) => {
              const Icon = contact.icon
                ? icons[contact.icon as keyof typeof icons]
                : null;
              return (
                <li key={contact.type}>
                  <a
                    href={contact.href}
                    className="flex items-center gap-4 rounded-lg border border-background/15 bg-background/5 p-5 transition-colors hover:border-accent"
                  >
                    {Icon && (
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-secondary">
                        <Icon size={20} aria-hidden />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-background/70">
                        {contact.label}
                      </span>
                      <span className="block truncate font-medium">
                        {contact.value}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
