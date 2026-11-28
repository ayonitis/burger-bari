"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/menu/product-card";
import { CATEGORIES, PRODUCTS } from "@/data/menu";
import type { CategoryId } from "@/types";

type Filter = CategoryId | "all";

export function MenuSection() {
  const [active, setActive] = useState<Filter>("all");

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["all", PRODUCTS.length]]);
    for (const category of CATEGORIES) {
      map.set(category.id, PRODUCTS.filter((p) => p.category === category.id).length);
    }
    return map;
  }, []);

  const visible = useMemo(
    () => (active === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)),
    [active],
  );

  const activeLabel =
    active === "all" ? "all categories" : (CATEGORIES.find((c) => c.id === active)?.label ?? active);

  const tabs: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...CATEGORIES];

  return (
    <section id="menu" className="py-14 sm:py-20">
      <div className="container-x">
        <div className="mb-6 flex flex-col gap-2">
          <p className="eyebrow">Full menu</p>
          <h2 className="section-title">Pick your craving</h2>
        </div>

        <div
          role="group"
          aria-label="Menu categories"
          className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(tab.id)}
                className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border px-4 text-sm font-bold uppercase tracking-wide transition-colors ${
                  isActive
                    ? "border-accent bg-accent text-bg"
                    : "border-line bg-surface text-ink hover:border-ink/50"
                }`}
              >
                {tab.label}
                <span
                  className={`text-xs tabular-nums ${isActive ? "text-bg/70" : "text-muted"}`}
                  aria-hidden="true"
                >
                  {counts.get(tab.id) ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "item" : "items"} in {activeLabel}
        </p>

        {visible.length === 0 ? (
          <div className="rounded-lg border border-dashed border-line px-6 py-14 text-center">
            <p className="font-display text-3xl font-bold uppercase">Nothing here yet</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
              There are no items in this category right now. Try another category or view the whole
              menu.
            </p>
            <button
              type="button"
              onClick={() => setActive("all")}
              className="btn btn-secondary mt-5"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                imageSizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 128px"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
