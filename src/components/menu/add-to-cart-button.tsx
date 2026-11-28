"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/cart-context";
import { CheckIcon, PlusIcon } from "@/components/ui/icons";
import type { Product } from "@/types";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleClick() {
    addItem(product.id);
    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Add ${product.name} to cart`}
        className="btn btn-primary min-h-11 shrink-0 px-4"
      >
        {justAdded ? (
          <>
            <CheckIcon width={16} height={16} /> Added
          </>
        ) : (
          <>
            <PlusIcon width={16} height={16} /> Add
          </>
        )}
      </button>
      <span role="status" className="sr-only">
        {justAdded ? `${product.name} added to cart` : ""}
      </span>
    </>
  );
}
