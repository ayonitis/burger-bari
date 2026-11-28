import { ProductImage } from "@/components/ui/product-image";
import { ABOUT } from "@/data/site";

export function About() {
  return (
    <section id="about" className="border-y border-line bg-alt py-14 sm:py-20">
      <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:order-2 lg:aspect-[5/4]">
          <ProductImage
            src={ABOUT.image.src}
            alt={ABOUT.image.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>

        <div className="lg:order-1">
          <p className="eyebrow">{ABOUT.eyebrow}</p>
          <h2 className="section-title mt-2">{ABOUT.title}</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
            {ABOUT.pillars.map((pillar) => (
              <div key={pillar.title}>
                <dt className="font-display text-2xl font-bold uppercase leading-none text-gold">
                  {pillar.title}
                </dt>
                <dd className="mt-2 text-sm leading-snug text-muted">{pillar.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
