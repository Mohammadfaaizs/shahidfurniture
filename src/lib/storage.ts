export const WISHLIST_KEY = "atelier-nord-wishlist";
export const CART_KEY = "atelier-nord-cart";

export function readIds(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function writeIds(key: string, ids: string[]) {
  window.localStorage.setItem(key, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent("atelier-storage-change", { detail: { key } }));
}

export function toggleId(key: string, id: string) {
  const ids = readIds(key);
  const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
  writeIds(key, next);
  return next;
}
