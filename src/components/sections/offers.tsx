import { ArrowRightIcon } from "@/components/ui/icons";
import { ProductImage } from "@/components/ui/product-image";
import { OFFERS } from "@/data/site";
import type { Offer } from "@/types";

function OfferBanner({ offer, featured }: { offer: Offer; featured: boolean }) {
  return (
    <article
      className={`group relative isolate flex min-h-56 overflow-hidden rounded-lg border border-line ${
        featured ? "lg:col-span-2 lg:row-span-2 lg:min-h-[28rem]" : "lg:min-h-0"
      }`}
    >
      <div className="absolute inset-0 -z-10">
        <ProductImage
          src={offer.image.src}
          alt={offer.image.alt}
          sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-deep via-deep/70 to-deep/20"
        />
      </div>
      <div className="mt-auto w-full p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-sm bg-accent px-2 py-1 text-xs font-bold uppercase tracking-wider text-bg">
            {offer.tag}
          </span>
          {offer.isSample && (
            <span className="rounded-sm border border-ink/40 px-2 py-1 text-xs font-medium uppercase tracking-wider text-ink/80">
              Sample offer
            </span>
          )}
        </div>
        <h3
          className={`mt-3 font-display font-bold uppercase leading-[0.95] tracking-tight ${
            featured ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl"
          }`}
        >
          {offer.title}
        </h3>
        <p className="mt-2 max-w-md text-sm text-ink/80">{offer.description}</p>
        <a
          href={offer.ctaHref}
          data-menu-filter={offer.menuFilter}
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-wide text-gold transition-colors hover:text-ink"
        >
          {offer.ctaLabel} <ArrowRightIcon width={16} height={16} />
        </a>
      </div>
    </article>
  );
}

export function Offers() {
  const [first, ...rest] = OFFERS;

  return (
    <section id="offers" className="py-14 sm:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-2 sm:mb-10">
          <p className="eyebrow">Special offers</p>
          <h2 className="section-title">Deals worth craving</h2>
          <p className="max-w-xl text-sm text-muted">
            Sample promotions for demonstration. They are not real offers and discounts are not
            applied in the demo cart.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {first && <OfferBanner offer={first} featured />}
          {rest.map((offer) => (
            <OfferBanner key={offer.id} offer={offer} featured={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
