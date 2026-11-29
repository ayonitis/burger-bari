export type CategoryId =
  | "beef-burgers"
  | "chicken-burgers"
  | "combos"
  | "sides"
  | "drinks";

export type MenuFilter = CategoryId | "all" | "burgers";

export interface Category {
  id: CategoryId;
  label: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  /** Price in whole Bangladeshi Taka (BDT). Sample price. */
  price: number;
  image: ProductImage;
  featured: boolean;
}

/** What is persisted: only the product reference and quantity. */
export interface CartItem {
  productId: string;
  quantity: number;
}

/** A cart item resolved against the product catalogue. */
export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export interface Offer {
  id: string;
  /** Always true for placeholder promotions. Replace content before launch. */
  isSample: boolean;
  tag: string;
  title: string;
  description: string;
  image: ProductImage;
  ctaLabel: string;
  ctaHref: string;
  menuFilter: MenuFilter;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  /** Leave null until a real profile URL is available. */
  href: string | null;
}

export interface OpeningHours {
  days: string;
  hours: string;
}
