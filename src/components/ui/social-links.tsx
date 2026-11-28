import { SOCIAL_LINKS } from "@/data/site";

/**
 * Renders a real link when `href` is set in data, otherwise a clearly
 * labelled, non-interactive placeholder (so nothing looks clickable but broken).
 */
export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-2">
      {SOCIAL_LINKS.map((social) => (
        <li key={social.label}>
          {social.href ? (
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {social.label}
            </a>
          ) : (
            <span
              title="Placeholder: add the real profile link in src/data/site.ts"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-dashed border-line px-4 text-sm text-muted"
            >
              {social.label}
              <span className="text-xs">(link soon)</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
