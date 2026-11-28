import { BRAND } from "@/data/site";

export function Wordmark({ className = "text-3xl" }: { className?: string }) {
  return (
    <span
      className={`font-display font-extrabold uppercase leading-none tracking-tight ${className}`}
      aria-label={BRAND.name}
    >
      <span className="text-ink">Burger</span>
      <span className="text-accent">Bari</span>
    </span>
  );
}
