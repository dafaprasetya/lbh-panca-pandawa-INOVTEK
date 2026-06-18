import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export default function Testimonials() {
  const { testimonials } = siteConfig;

  return (
    <section id="testimonials" className="bg-secondary/5 scroll-mt-28">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="text-center" data-aos="fade-up">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Kata Mereka
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-primary sm:text-4xl">
            Testimoni Klien
          </h2>
          <span className="mx-auto mt-5 block h-1 w-16 bg-accent" />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="flex h-full flex-col rounded-lg border border-muted/15 bg-background p-7 shadow-sm"
            >
              <Quote
                size={32}
                className="text-accent/40"
                aria-hidden
                fill="currentColor"
              />
              {testimonial.rating !== undefined && (
                <div
                  className="mt-4 flex gap-0.5 text-accent"
                  aria-label={`${testimonial.rating} dari 5 bintang`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" aria-hidden />
                  ))}
                </div>
              )}
              <blockquote className="mt-4 flex-1 leading-relaxed text-muted">
                {testimonial.message}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-muted/15 pt-5">
                {testimonial.avatarUrl && (
                  <Image
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                )}
                <div>
                  <div className="font-serif font-semibold text-primary">
                    {testimonial.name}
                  </div>
                  {testimonial.role && (
                    <div className="text-sm text-muted">{testimonial.role}</div>
                  )}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
