"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useCart } from "@/context/cart-context";
import { MAX_QUANTITY } from "@/lib/cart-store";
import { formatBDT } from "@/lib/format";
import {
  ArrowRightIcon,
  BurgerIcon,
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/ui/icons";
import type { CartLine } from "@/types";

type View = "cart" | "checkout" | "confirmed";

interface Confirmation {
  reference: string;
  itemCount: number;
  total: number;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CartDrawer() {
  const { isOpen } = useCart();
  // Mounted only while open, so view state resets on every open.
  return isOpen ? <DrawerPanel /> : null;
}

function DrawerPanel() {
  const { lines, itemCount, subtotal, deliveryFee, total, closeCart, clearCart } = useCart();
  const [view, setView] = useState<View>("cart");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus management, scroll lock, restore focus on close.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeCart();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function confirmDemoOrder() {
    const reference = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({ reference, itemCount, total });
    clearCart();
    setView("confirmed");
  }

  const title =
    view === "cart" ? "Your cart" : view === "checkout" ? "Checkout (demo)" : "Order confirmed";

  return (
    <div className="fixed inset-0 z-50" onKeyDown={handleKeyDown}>
      <div
        className="animate-fade-in absolute inset-0 bg-black/70"
        onClick={closeCart}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="animate-drawer-in absolute right-0 top-0 flex h-dvh w-full max-w-md flex-col border-l border-line bg-bg shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
          <h2 id="cart-title" className="font-display text-3xl font-bold uppercase leading-none">
            {title}
            {view === "cart" && itemCount > 0 && (
              <span className="ml-2 text-lg text-muted">
                ({itemCount} {itemCount === 1 ? "item" : "items"})
              </span>
            )}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="grid size-11 cursor-pointer place-items-center rounded-md text-ink transition-colors hover:bg-ink/10"
          >
            <CloseIcon />
          </button>
        </header>

        {view === "cart" && (
          <CartView
            lines={lines}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
            onCheckout={() => setView("checkout")}
            onContinue={closeCart}
          />
        )}
        {view === "checkout" && (
          <CheckoutView
            lines={lines}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
            onBack={() => setView("cart")}
            onConfirm={confirmDemoOrder}
          />
        )}
        {view === "confirmed" && confirmation && (
          <ConfirmedView confirmation={confirmation} onDone={closeCart} />
        )}
      </div>
    </div>
  );
}

interface TotalsProps {
  subtotal: number;
  deliveryFee: number;
  total: number;
}

function Totals({ subtotal, deliveryFee, total }: TotalsProps) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted">Subtotal</dt>
        <dd>{formatBDT(subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted">Delivery fee (sample)</dt>
        <dd>{formatBDT(deliveryFee)}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-line pt-3">
        <dt className="font-bold uppercase tracking-wide">Total</dt>
        <dd className="font-display text-3xl font-bold leading-none text-gold">
          {formatBDT(total)}
        </dd>
      </div>
    </dl>
  );
}

interface CartViewProps extends TotalsProps {
  lines: CartLine[];
  onCheckout: () => void;
  onContinue: () => void;
}

function CartView({ lines, subtotal, deliveryFee, total, onCheckout, onContinue }: CartViewProps) {
  if (lines.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-surface text-accent">
          <BurgerIcon width={32} height={32} />
        </div>
        <div>
          <p className="font-display text-3xl font-bold uppercase leading-none">
            Your cart is empty
          </p>
          <p className="mt-2 text-sm text-muted">
            Big cravings need a big order. Add a burger, some fries, or a cold drink to get started.
          </p>
        </div>
        <button type="button" onClick={onContinue} className="btn btn-primary">
          Browse the menu
        </button>
      </div>
    );
  }

  return (
    <>
      <ul className="flex-1 divide-y divide-line overflow-y-auto px-4 sm:px-5">
        {lines.map((line) => (
          <CartLineRow key={line.product.id} line={line} />
        ))}
      </ul>
      <footer className="space-y-4 border-t border-line bg-alt px-4 py-4 sm:px-5">
        <Totals subtotal={subtotal} deliveryFee={deliveryFee} total={total} />
        <div className="grid gap-2">
          <button type="button" onClick={onCheckout} className="btn btn-primary w-full">
            Checkout <ArrowRightIcon width={18} height={18} />
          </button>
          <button type="button" onClick={onContinue} className="btn btn-secondary w-full">
            Continue browsing
          </button>
        </div>
      </footer>
    </>
  );
}

function CartLineRow({ line }: { line: CartLine }) {
  const { increaseItem, decreaseItem, removeItem } = useCart();
  const { product, quantity, lineTotal } = line;

  return (
    <li className="flex gap-3 py-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-surface">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-bold">{product.name}</p>
            <p className="text-sm text-muted">{formatBDT(product.price)} each</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            aria-label={`Remove ${product.name} from cart`}
            className="-mr-2 -mt-1 grid size-10 shrink-0 cursor-pointer place-items-center rounded-md text-muted transition-colors hover:bg-ink/10 hover:text-accent"
          >
            <TrashIcon width={18} height={18} />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center rounded-md border border-line">
            <button
              type="button"
              onClick={() => decreaseItem(product.id)}
              disabled={quantity <= 1}
              aria-label={`Decrease quantity of ${product.name}`}
              className="grid size-10 cursor-pointer place-items-center transition-colors hover:bg-ink/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <MinusIcon width={16} height={16} />
            </button>
            <span
              className="min-w-8 text-center text-sm font-bold tabular-nums"
              aria-label={`Quantity: ${quantity}`}
              role="status"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => increaseItem(product.id)}
              disabled={quantity >= MAX_QUANTITY}
              aria-label={`Increase quantity of ${product.name}`}
              className="grid size-10 cursor-pointer place-items-center transition-colors hover:bg-ink/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <PlusIcon width={16} height={16} />
            </button>
          </div>
          <p className="font-bold tabular-nums">{formatBDT(lineTotal)}</p>
        </div>
      </div>
    </li>
  );
}

interface CheckoutViewProps extends TotalsProps {
  lines: CartLine[];
  onBack: () => void;
  onConfirm: () => void;
}

function CheckoutView({
  lines,
  subtotal,
  deliveryFee,
  total,
  onBack,
  onConfirm,
}: CheckoutViewProps) {
  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
        <p
          className="rounded-md border border-gold/40 bg-gold/10 px-3 py-2.5 text-sm text-gold"
          role="note"
        >
          <strong>Frontend demo only.</strong> No order is submitted, no payment is taken and no
          personal data is collected.
        </p>

        <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-muted">
          Order summary
        </h3>
        <ul className="mt-2 divide-y divide-line">
          {lines.map(({ product, quantity, lineTotal }) => (
            <li key={product.id} className="flex items-start justify-between gap-3 py-3 text-sm">
              <span>
                <span className="font-bold tabular-nums">{quantity}×</span> {product.name}
              </span>
              <span className="tabular-nums">{formatBDT(lineTotal)}</span>
            </li>
          ))}
        </ul>
      </div>
      <footer className="space-y-4 border-t border-line bg-alt px-4 py-4 sm:px-5">
        <Totals subtotal={subtotal} deliveryFee={deliveryFee} total={total} />
        <div className="grid gap-2">
          <button type="button" onClick={onConfirm} className="btn btn-primary w-full">
            Confirm demo order
          </button>
          <button type="button" onClick={onBack} className="btn btn-secondary w-full">
            Back to cart
          </button>
        </div>
      </footer>
    </>
  );
}

function ConfirmedView({
  confirmation,
  onDone,
}: {
  confirmation: Confirmation;
  onDone: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-accent text-bg">
        <CheckIcon width={32} height={32} />
      </div>
      <div>
        <p className="font-display text-4xl font-bold uppercase leading-none">
          Thanks! Demo order placed
        </p>
        <p className="mt-3 text-sm text-muted">
          Reference <strong className="text-ink">{confirmation.reference}</strong> ·{" "}
          {confirmation.itemCount} {confirmation.itemCount === 1 ? "item" : "items"} ·{" "}
          {formatBDT(confirmation.total)}
        </p>
      </div>
      <p className="rounded-md border border-gold/40 bg-gold/10 px-3 py-2.5 text-sm text-gold">
        This is a frontend demonstration. Nothing was sent to a restaurant and no payment was taken.
      </p>
      <button type="button" onClick={onDone} className="btn btn-primary">
        Back to browsing
      </button>
    </div>
  );
}
