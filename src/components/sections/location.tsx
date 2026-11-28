import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/social-links";
import { CONTACT, OPENING_HOURS } from "@/data/site";

function ContactValue({ display, href }: { display: string; href: string | null }) {
  return href ? (
    <a href={href} className="hover:text-accent">
      {display}
    </a>
  ) : (
    <span>{display}</span>
  );
}

export function Location() {
  return (
    <section id="location" className="py-14 sm:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-2 sm:mb-10">
          <p className="eyebrow">Location &amp; contact</p>
          <h2 className="section-title">Come hungry</h2>
          <p className="max-w-xl text-sm text-muted">
            Details below are placeholders. Replace them in{" "}
            <code className="rounded-sm bg-surface px-1.5 py-0.5 text-xs">src/data/site.ts</code>.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
          <div className="space-y-6 lg:col-span-2">
            <ul className="grid gap-6 sm:grid-cols-2">
              <li className="flex gap-4">
                <PinIcon className="mt-1 shrink-0 text-accent" width={24} height={24} />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-none">
                    Address
                  </h3>
                  <address className="mt-2 not-italic text-muted">
                    {CONTACT.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </li>
              <li className="flex gap-4">
                <PhoneIcon className="mt-1 shrink-0 text-accent" width={24} height={24} />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-none">Phone</h3>
                  <p className="mt-2 text-muted">
                    <ContactValue {...CONTACT.phone} />
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <MailIcon className="mt-1 shrink-0 text-accent" width={24} height={24} />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-none">Email</h3>
                  <p className="mt-2 text-muted">
                    <ContactValue {...CONTACT.email} />
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="mt-1 size-6 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-none">
                    Follow us
                  </h3>
                  <div className="mt-3">
                    <SocialLinks />
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <ClockIcon className="text-accent" width={24} height={24} />
              <h3 className="font-display text-2xl font-bold uppercase leading-none">
                Opening hours
              </h3>
            </div>
            <dl className="mt-4 divide-y divide-line text-sm">
              {OPENING_HOURS.map((slot) => (
                <div
                  key={slot.days}
                  className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:justify-between"
                >
                  <dt className="font-bold">{slot.days}</dt>
                  <dd className="text-muted">{slot.hours}</dd>
                </div>
              ))}
            </dl>
            <a href="#menu" className="btn btn-primary mt-6 w-full">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
