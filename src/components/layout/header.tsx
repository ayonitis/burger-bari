"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/cart-context";
import { NAV_LINKS } from "@/data/site";
import { CartIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";

export function Header() {
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const cartLabel =
    itemCount > 0
      ? `Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
      : "Open cart, empty";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#home" aria-label="BurgerBari home" className="shrink-0">
          <Wordmark className="text-3xl sm:text-[2rem]" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#menu" className="btn btn-primary hidden sm:inline-flex">
            Order Now
          </a>
          <button
            type="button"
            onClick={openCart}
            aria-label={cartLabel}
            className="relative grid size-11 cursor-pointer place-items-center rounded-md text-ink transition-colors hover:bg-ink/10"
          >
            <CartIcon width={24} height={24} />
            {itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold leading-5 text-bg tabular-nums"
              >
                {itemCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="grid size-11 cursor-pointer place-items-center rounded-md text-ink transition-colors hover:bg-ink/10 lg:hidden"
          >
            {mobileOpen ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-bg lg:hidden"
        >
          <ul className="container-x py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-line last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-12 items-center font-display text-2xl font-bold uppercase tracking-tight"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-x pb-4 sm:hidden">
            <a
              href="#menu"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary w-full"
            >
              Order Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
