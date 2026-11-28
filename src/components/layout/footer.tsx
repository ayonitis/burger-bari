import { SocialLinks } from "@/components/ui/social-links";
import { Wordmark } from "@/components/ui/wordmark";
import { BRAND, CONTACT, IMAGE_CREDIT, NAV_LINKS } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-deep pt-12">
      <div className="container-x grid gap-10 pb-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Wordmark className="text-4xl" />
          <p className="mt-3 text-sm font-bold uppercase tracking-[0.14em] text-gold">
            {BRAND.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-xl font-bold uppercase text-ink">Explore</h2>
          <ul className="mt-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-9 items-center text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-xl font-bold uppercase text-ink">Contact</h2>
          <address className="mt-3 space-y-1 text-sm not-italic text-muted">
            {CONTACT.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{CONTACT.phone.display}</p>
            <p>{CONTACT.email.display}</p>
          </address>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold uppercase text-ink">Follow</h2>
          <div className="mt-3">
            <SocialLinks />
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {BRAND.name}. Demo website; menu, prices and offers are sample content.
          </p>
          <p>{IMAGE_CREDIT}</p>
        </div>
      </div>
    </footer>
  );
}
