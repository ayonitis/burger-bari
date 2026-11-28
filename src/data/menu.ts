import type { Category, CategoryId, Product } from "@/types";

/**
 * Centralised SAMPLE menu data.
 * Prices (BDT) are illustrative only and are not real restaurant prices.
 * Replace this file's content (or load it from an API later) to change the menu.
 */

export const CATEGORIES: readonly Category[] = [
  { id: "beef-burgers", label: "Beef Burgers" },
  { id: "chicken-burgers", label: "Chicken Burgers" },
  { id: "combos", label: "Combos" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
];

export const PRODUCTS: readonly Product[] = [
  // ── Beef Burgers ──────────────────────────────────────────────
  {
    id: "classic-beef-burger",
    category: "beef-burgers",
    name: "Classic Beef Burger",
    description: "Beef patty, melted cheese, lettuce, tomato and house sauce in a toasted bun.",
    price: 220,
    image: {
      src: "/images/menu/classic-beef-burger.jpg",
      alt: "Classic cheeseburger with lettuce, tomato and onion on a dark plate",
    },
    featured: true,
  },
  {
    id: "double-smash-burger",
    category: "beef-burgers",
    name: "Double Smash Burger",
    description: "Two smashed beef patties, double cheese, pickles and burger sauce.",
    price: 350,
    image: {
      src: "/images/menu/double-smash-burger.jpg",
      alt: "Tall multi-patty cheeseburger on a wooden board",
    },
    featured: true,
  },
  {
    id: "bbq-beef-burger",
    category: "beef-burgers",
    name: "BBQ Beef Burger",
    description: "Beef patty glazed with smoky BBQ sauce, cheese, onion and crisp lettuce.",
    price: 320,
    image: {
      src: "/images/menu/bbq-beef-burger.jpg",
      alt: "Cheeseburger with melted cheese and sauce against a black background",
    },
    featured: false,
  },

  // ── Chicken Burgers ───────────────────────────────────────────
  {
    id: "crispy-chicken-burger",
    category: "chicken-burgers",
    name: "Crispy Chicken Burger",
    description: "Golden fried chicken fillet with lettuce and creamy mayo.",
    price: 250,
    image: {
      src: "/images/menu/crispy-chicken-burger.jpg",
      alt: "Crispy fried chicken burger with lettuce and cheese held in hand",
    },
    featured: true,
  },
  {
    id: "spicy-chicken-burger",
    category: "chicken-burgers",
    name: "Spicy Chicken Burger",
    description: "Hot-seasoned crispy chicken, cheese slice and tangy slaw.",
    price: 280,
    image: {
      src: "/images/menu/spicy-chicken-burger.jpg",
      alt: "Spicy fried chicken burger with cheese and purple slaw beside fries",
    },
    featured: true,
  },
  {
    id: "grilled-chicken-burger",
    category: "chicken-burgers",
    name: "Grilled Chicken Burger",
    description: "Grilled chicken breast, lettuce, tomato and a light garlic sauce.",
    price: 290,
    image: {
      src: "/images/menu/grilled-chicken-burger.jpg",
      alt: "Chicken burger with sauce served with fries on a plate",
    },
    featured: false,
  },

  // ── Combos ────────────────────────────────────────────────────
  {
    id: "classic-burger-combo",
    category: "combos",
    name: "Classic Burger Combo",
    description: "Classic Beef Burger with French fries and a Coca-Cola.",
    price: 350,
    image: {
      src: "/images/menu/classic-burger-combo.jpg",
      alt: "Burger served with french fries and nuggets in a restaurant",
    },
    featured: false,
  },
  {
    id: "double-smash-combo",
    category: "combos",
    name: "Double Smash Combo",
    description: "Double Smash Burger with fries, nuggets and a cold drink.",
    price: 480,
    image: {
      src: "/images/menu/double-smash-combo.jpg",
      alt: "Bacon cheeseburger with fries, nuggets, ketchup and a glass of iced cola",
    },
    featured: true,
  },

  // ── Sides ─────────────────────────────────────────────────────
  {
    id: "french-fries",
    category: "sides",
    name: "French Fries",
    description: "Crisp golden fries, lightly salted.",
    price: 120,
    image: {
      src: "/images/menu/french-fries.jpg",
      alt: "Close-up of crispy golden french fries",
    },
    featured: false,
  },
  {
    id: "loaded-fries",
    category: "sides",
    name: "Loaded Fries",
    description: "Fries topped with cheese sauce, crispy bits and herbs.",
    price: 190,
    image: {
      src: "/images/menu/loaded-fries.jpg",
      alt: "Fries loaded with melted cheese, bacon and herbs on a black plate",
    },
    featured: true,
  },
  {
    id: "chicken-nuggets",
    category: "sides",
    name: "Chicken Nuggets",
    description: "Crunchy chicken nuggets served with a dipping sauce.",
    price: 180,
    image: {
      src: "/images/menu/chicken-nuggets.jpg",
      alt: "Golden chicken nuggets with a ketchup dip on a rustic plate",
    },
    featured: false,
  },

  // ── Drinks ────────────────────────────────────────────────────
  {
    id: "coca-cola",
    category: "drinks",
    name: "Coca-Cola",
    description: "Ice-cold cola, served over ice.",
    price: 60,
    image: {
      src: "/images/menu/coca-cola.jpg",
      alt: "Glass of iced cola with ice cubes",
    },
    featured: false,
  },
  {
    id: "chocolate-milkshake",
    category: "drinks",
    name: "Chocolate Milkshake",
    description: "Thick chocolate milkshake topped with whipped cream.",
    price: 180,
    image: {
      src: "/images/menu/chocolate-milkshake.jpg",
      alt: "Chocolate milkshake topped with whipped cream in a tall glass",
    },
    featured: false,
  },
  {
    id: "lemon-mint",
    category: "drinks",
    name: "Lemon Mint",
    description: "Refreshing lemon and mint cooler over ice.",
    price: 120,
    image: {
      src: "/images/menu/lemon-mint.jpg",
      alt: "Tall glass of iced lemon and mint drink with a black straw",
    },
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return PRODUCTS.filter((product) => product.category === categoryId);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.featured);
}
