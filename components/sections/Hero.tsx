import Image from "next/image";
import { siteConfig } from "@/config/site.config";

export default function Hero() {
  const { company } = siteConfig;

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-secondary text-background scroll-mt-28"
    >
      {company.heroImageUrl && (
        <Image
          src={company.heroImageUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          aria-hidden
          className="-z-10 object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary via-secondary/90 to-secondary/60" />

      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32 lg:py-40">
        <div className="max-w-2xl" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent">
            <span className="h-px w-8 bg-accent" />
            Lembaga Bantuan Hukum - SK KEMENKEMHUM AHU: 0000910-AH 01.18.2021
          </span>
          <h1 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {company.name}
          </h1>
          {company.tagline && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-background/80">
              {company.tagline}
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-md bg-accent px-7 py-3 font-semibold text-secondary transition-opacity hover:opacity-90"
            >
              Hubungi Kami
            </a>
            <a
              href="#services"
              className="rounded-md border border-background/40 px-7 py-3 font-semibold text-background transition-colors hover:bg-background/10"
            >
              Layanan Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
