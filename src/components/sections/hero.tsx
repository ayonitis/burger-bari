import { ProductImage } from "@/components/ui/product-image";
import { BRAND } from "@/data/site";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-line bg-bg">
      {/* Photo: stacked above text on mobile, right-aligned backdrop from md up */}
      <div className="relative h-60 sm:h-80 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[64%]">
        <ProductImage
          src="/images/site/hero.jpg"
          alt="Cheeseburger with melted cheese and a sesame bun, with steam rising against a dark background"
          sizes="(min-width: 768px) 64vw, 100vw"
          priority
          className="object-[55%_60%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-bg via-bg/40 to-transparent md:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg to-transparent md:hidden"
        />
      </div>

      <div className="container-x relative md:flex md:min-h-[520px] md:items-center lg:min-h-[560px]">
        <div className="-mt-6 pb-10 md:mt-0 md:max-w-[26rem] md:py-16 lg:max-w-xl">
          <p className="eyebrow">{BRAND.tagline}</p>
          <h1 className="mt-3 font-display text-[3.4rem] font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
            Your burger.
            <br />
            <span className="text-accent">Your happy place.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Smashed beef, crispy chicken, loaded fries and cold drinks. Pick your favourites and
            build your order in a few taps.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
            <a href="#menu" className="btn btn-primary min-h-12 px-7">
              Explore Menu
            </a>
            <a href="#offers" className="btn btn-secondary min-h-12 px-7">
              View Offers
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
