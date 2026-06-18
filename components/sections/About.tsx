import { siteConfig } from "@/config/site.config";

export default function About() {
  const { company } = siteConfig;

  return (
    <section id="about" className="bg-background scroll-mt-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-28">
        <div data-aos="fade-up">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Tentang Kami
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl">
            {company.name}
          </h2>
          <span className="mt-5 block h-1 w-16 bg-accent" />
          {company.foundedYear !== undefined && (
            <p className="mt-6 text-sm font-medium uppercase tracking-wide text-muted">
              Berdiri sejak {company.foundedYear}
            </p>
          )}
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="whitespace-pre-line text-lg leading-relaxed text-muted"
        >
          {company.shortProfile}
        </div>
      </div>
    </section>
  );
}
