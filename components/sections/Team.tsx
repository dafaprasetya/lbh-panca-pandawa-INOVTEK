import Image from "next/image";
import { siteConfig } from "@/config/site.config";

export default function Team() {
  const { team } = siteConfig;

  return (
    <section id="team" className="bg-background scroll-mt-28">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="text-center" data-aos="fade-up">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Profesional Kami
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-primary sm:text-4xl">
            Tim Advokat
          </h2>
          <span className="mx-auto mt-5 block h-1 w-16 bg-accent" />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <div
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="h-full overflow-hidden rounded-lg border border-muted/15 bg-background shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/5] w-full bg-muted/10">
                <Image
                  src={member.photoUrl}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t-2 border-accent p-5 text-center">
                <h3 className="font-serif text-lg font-semibold text-primary">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
