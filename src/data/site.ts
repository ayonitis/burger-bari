import type { NavLink, Offer, OpeningHours, SocialLink } from "@/types";

/**
 * Centralised site content. Everything marked PLACEHOLDER must be replaced
 * with real business details before launch.
 */

export const BRAND = {
  name: "BurgerBari",
  tagline: "GOOD BURGERS. BIG CRAVINGS.",
  description:
    "BurgerBari serves bold burgers, crispy chicken, loaded sides and cold drinks. Browse the menu and build your order.",
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Offers", href: "#offers" },
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
];

/** Sample delivery fee (BDT) used by the demo cart. PLACEHOLDER. */
export const DELIVERY_FEE = 60;

/** SAMPLE promotions: not real offers, and not applied by the demo cart. */
export const OFFERS: readonly Offer[] = [
  {
    id: "offer-combo-saver",
    isSample: true,
    tag: "Combo Saver",
    title: "Make it a combo and save ৳50",
    description:
      "Sample offer: pair any burger with fries and a drink for a better price.",
    image: {
      src: "/images/site/offer-combo.jpg",
      alt: "Cheeseburger meal with fries and cola on a dark table",
    },
    ctaLabel: "See combos",
    ctaHref: "#menu",
    menuFilter: "combos",
  },
  {
    id: "offer-double-trouble",
    isSample: true,
    tag: "Double Trouble",
    title: "Two Classic Beef Burgers for ৳400",
    description: "Sample offer: bring a friend, or don't.",
    image: {
      src: "/images/site/offer-double.jpg",
      alt: "Cheeseburger cut in half showing melted cheese and juicy patty",
    },
    ctaLabel: "Order burgers",
    ctaHref: "#menu",
    menuFilter: "burgers",
  },
  {
    id: "offer-shake-upgrade",
    isSample: true,
    tag: "Shake Upgrade",
    title: "Add a milkshake for ৳99",
    description: "Sample offer: upgrade any combo with a chocolate shake.",
    image: {
      src: "/images/site/offer-shake.jpg",
      alt: "Milkshakes topped with whipped cream and drizzle on a cafe table",
    },
    ctaLabel: "View drinks",
    ctaHref: "#menu",
    menuFilter: "drinks",
  },
];

export const ABOUT = {
  eyebrow: "About BurgerBari",
  title: "Burgers made for big cravings.",
  paragraphs: [
    "BurgerBari is built around one idea: a great burger doesn't need to be complicated. A soft toasted bun, a well-seasoned patty or crispy fillet, melted cheese and sauces that bring it together.",
    "Our menu is short on purpose, so every item gets the attention it deserves, from the first smash on the grill to the moment it reaches your table.",
  ],
  pillars: [
    {
      title: "Cooked with care",
      text: "Each burger is assembled to a recipe so it tastes the way it should, every time.",
    },
    {
      title: "Balanced builds",
      text: "Bun, protein, cheese, crunch and sauce, in proportion and with nothing unnecessary.",
    },
    {
      title: "Served hot",
      text: "Burgers go from the kitchen to you while they're at their best.",
    },
  ],
  image: {
    src: "/images/site/about.jpg",
    alt: "Close-up of a cheeseburger with melted cheese",
  },
} as const;

/** PLACEHOLDER contact details: replace with real information. */
export const CONTACT = {
  address: ["[Restaurant address line 1]", "[Area, City, Bangladesh]"],
  phone: { display: "[Phone number]", href: null as string | null },
  email: { display: "[Email address]", href: null as string | null },
} as const;

export const OPENING_HOURS: readonly OpeningHours[] = [
  { days: "Saturday – Thursday", hours: "[Opening time] – [Closing time]" },
  { days: "Friday", hours: "[Opening time] – [Closing time]" },
];

/** Set `href` to a real profile URL to turn a placeholder into a live link. */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: "Facebook", href: null },
  { label: "Instagram", href: null },
  { label: "TikTok", href: null },
];

export const IMAGE_CREDIT = "AI-generated sample food imagery";
