export type CartItem = { productId: string; name: string; slug: string; priceKobo: number; imageUrl: string | null; shopName: string; quantity: number };
export const CART_STORAGE_KEY = "kasuwa_cart_v1";
export function readCart(): CartItem[] {
  try { const raw = localStorage.getItem(CART_STORAGE_KEY); const parsed = raw ? JSON.parse(raw) : []; return Array.isArray(parsed) ? parsed.filter((x): x is CartItem => x && typeof x.productId === "string" && typeof x.name === "string" && Number.isSafeInteger(x.priceKobo) && Number.isInteger(x.quantity) && x.quantity > 0) : []; } catch { return []; }
}
export function writeCart(items: CartItem[]) { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items)); }
