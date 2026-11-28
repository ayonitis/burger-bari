import { AddToCartButton } from "@/components/menu/add-to-cart-button";
import { ProductImage } from "@/components/ui/product-image";
import { formatBDT } from "@/lib/format";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  imageSizes: string;
}

/** Horizontal on mobile (compact, thumb-friendly), vertical from `sm` up. */
export function ProductCard({ product, imageSizes }: ProductCardProps) {
  return (
    <article className="group flex overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-accent/60 sm:flex-col">
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden bg-alt min-[420px]:w-32 sm:aspect-[4/3] sm:w-full">
        <ProductImage
          src={product.image.src}
          alt={product.image.alt}
          sizes={imageSizes}
          className="transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:gap-2 sm:p-4">
        <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-[1.65rem]">
          {product.name}
        </h3>
        <p className="line-clamp-2 min-h-[2.5rem] text-sm leading-snug text-muted">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <p className="font-display text-2xl font-bold leading-none text-gold">
            {formatBDT(product.price)}
          </p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
