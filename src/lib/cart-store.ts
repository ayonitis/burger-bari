import { getProductById } from "@/data/menu";
import type { CartItem } from "@/types";

/**
 * Tiny external store for cart state, consumed with useSyncExternalStore.
 * Persists only { productId, quantity } to localStorage and validates
 * everything on read, so missing/corrupt/tampered data is safely ignored.
 * Prices always come from the product catalogue, never from storage.
 */

const STORAGE_KEY = "burgerbari-cart-v1";
export const MAX_QUANTITY = 20;

const EMPTY: readonly CartItem[] = [];

let items: readonly CartItem[] = EMPTY;
let hydrated = false;
let storageListenerAttached = false;
const listeners = new Set<() => void>();

function parseStored(raw: string | null): readonly CartItem[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;

    const merged = new Map<string, number>();
    for (const entry of data) {
      if (typeof entry !== "object" || entry === null) continue;
      const { productId, quantity } = entry as Record<string, unknown>;
      if (typeof productId !== "string" || typeof quantity !== "number") continue;
      if (!Number.isInteger(quantity) || quantity < 1) continue;
      if (!getProductById(productId)) continue;
      const total = Math.min((merged.get(productId) ?? 0) + quantity, MAX_QUANTITY);
      merged.set(productId, total);
    }
    const result = Array.from(merged, ([productId, quantity]) => ({ productId, quantity }));
    return result.length > 0 ? result : EMPTY;
  } catch {
    return EMPTY;
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

function persist() {
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  } catch {
    // Storage may be unavailable (private mode / quota). Cart still works in memory.
  }
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    items = parseStored(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    items = EMPTY;
  }
}

function commit(next: readonly CartItem[]) {
  hydrate();
  items = next.length > 0 ? next : EMPTY;
  persist();
  notify();
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    if (!storageListenerAttached && typeof window !== "undefined") {
      storageListenerAttached = true;
      // Keep multiple tabs in sync.
      window.addEventListener("storage", (event) => {
        if (event.key === STORAGE_KEY || event.key === null) {
          items = parseStored(event.newValue);
          notify();
        }
      });
    }
    return () => {
      listeners.delete(listener);
    };
  },

  getSnapshot(): readonly CartItem[] {
    hydrate();
    return items;
  },

  getServerSnapshot(): readonly CartItem[] {
    return EMPTY;
  },

  add(productId: string, quantity = 1) {
    if (!getProductById(productId)) return;
    hydrate();
    const existing = items.find((item) => item.productId === productId);
    if (existing) {
      commit(
        items.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
            : item,
        ),
      );
    } else {
      commit([...items, { productId, quantity: Math.min(quantity, MAX_QUANTITY) }]);
    }
  },

  increase(productId: string) {
    hydrate();
    commit(
      items.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
          : item,
      ),
    );
  },

  decrease(productId: string) {
    hydrate();
    commit(
      items.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item,
      ),
    );
  },

  remove(productId: string) {
    hydrate();
    commit(items.filter((item) => item.productId !== productId));
  },

  clear() {
    commit(EMPTY);
  },
};
