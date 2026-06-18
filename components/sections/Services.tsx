import { icons } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export default function Services() {
  const { servicesTitle, services } = siteConfig;

  return (
    <section id="services" className="bg-secondary/5 scroll-mt-28">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="text-center" data-aos="fade-up">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Apa yang kami kerjakan
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-primary sm:text-4xl">
            {servicesTitle}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-16 bg-accent" />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
              ? icons[service.icon as keyof typeof icons]
              : null;
            return (
              <div
                key={service.id}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
                className="group relative h-full overflow-hidden rounded-lg border border-muted/15 bg-background p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-accent" />
                {Icon && (
                  <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-background">
                    <Icon size={26} aria-hidden />
                  </span>
                )}
                <h3 className="font-serif text-xl font-semibold text-primary">
                  {service.name}
                </h3>
                {service.description && (
                  <p className="mt-2 text-muted">{service.description}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
