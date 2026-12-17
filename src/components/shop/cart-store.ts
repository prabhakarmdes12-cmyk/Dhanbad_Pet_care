import { useEffect, useState } from "react";

/** Client-side cart: localStorage-backed, event-synced within the tab. */

export type CartLine = { sku: string; qty: number };

const KEY = "dpc_cart";
const EVENT = "dpc-cart-changed";

function read(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    return Array.isArray(parsed) ? parsed.filter((l) => l && typeof l.sku === "string") : [];
  } catch {
    return [];
  }
}

function write(lines: CartLine[]): void {
  localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(EVENT));
}

export function loadCart(): CartLine[] {
  return read();
}

export function addToCart(sku: string, qty = 1): CartLine[] {
  const lines = read();
  const existing = lines.find((l) => l.sku === sku);
  if (existing) existing.qty = Math.min(existing.qty + qty, 20);
  else lines.push({ sku, qty: Math.min(qty, 20) });
  write(lines);
  return lines;
}

export function setQty(sku: string, qty: number): CartLine[] {
  let lines = read();
  if (qty <= 0) lines = lines.filter((l) => l.sku !== sku);
  else {
    const existing = lines.find((l) => l.sku === sku);
    if (existing) existing.qty = Math.min(qty, 20);
    else lines.push({ sku, qty: Math.min(qty, 20) });
  }
  write(lines);
  return lines;
}

export function removeFromCart(sku: string): CartLine[] {
  const lines = read().filter((l) => l.sku !== sku);
  write(lines);
  return lines;
}

export function clearCart(): void {
  write([]);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((s, l) => s + l.qty, 0);
}

/** Reactive cart hook (re-renders on add/remove/qty changes and tab storage events). */
export function useCart(): [CartLine[], () => void] {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    setLines(read());
    const sync = () => setLines(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return [lines, () => setLines(read())];
}
