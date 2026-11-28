import { ProductCard } from "@/components/menu/product-card";
import { getFeaturedProducts } from "@/data/menu";

export function BestSellers() {
  const featured = getFeaturedProducts();

  return (
    <section id="best-sellers" className="border-y border-line bg-alt py-14 sm:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-2 sm:mb-10">
          <p className="eyebrow">Best sellers</p>
          <h2 className="section-title">Crowd favourites</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              imageSizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 128px"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
