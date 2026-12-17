"use client";

import { useState } from "react";
import Link from "next/link";
import { Bone, Check, Package, PawPrint, ShoppingBag, SprayCan, ShoppingCart } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { DemoCategory } from "@/config/demo-catalogue";
import { demoCategories, demoProducts } from "@/config/demo-catalogue";
import { addToCart, cartCount, useCart } from "@/components/shop/cart-store";

const categoryIcons: Record<DemoCategory, LucideIcon> = {
  Food: Bone,
  Hygiene: SprayCan,
  Accessories: PawPrint,
  "Litter & cleanup": Package,
};

const tones: Record<DemoCategory, string> = {
  Food: "bg-amber-50 text-amber-700",
  Hygiene: "bg-sky-50 text-sky-700",
  Accessories: "bg-primary/10 text-primary",
  "Litter & cleanup": "bg-emerald-50 text-emerald-700",
};

export function ShopCatalogue() {
  const [active, setActive] = useState<DemoCategory | "All">("All");
  const [cart, refreshCart] = useCart();
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const shown = active === "All" ? demoProducts : demoProducts.filter((p) => p.category === active);
  const options: (DemoCategory | "All")[] = ["All", ...demoCategories];
  const count = cartCount(cart);

  const add = (sku: string) => {
    addToCart(sku, 1);
    refreshCart();
    setJustAdded(sku);
    setTimeout(() => setJustAdded(null), 1400);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
        {options.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
              active === c
                ? "border-primary bg-primary text-primary-ink"
                : "bg-elevated text-muted hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
        <span className="chip-demo ml-1">Demo catalogue</span>
        {count > 0 ? (
          <Link href="/cart" className="ml-auto inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-bold text-primary-ink transition-colors hover:bg-primary/90">
            <ShoppingCart size={15} aria-hidden /> View cart ({count})
          </Link>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => {
          const Icon = categoryIcons[p.category];
          const inCart = cart.find((l) => l.sku === p.id)?.qty ?? 0;
          const added = justAdded === p.id;
          return (
            <article key={p.id} className="surface-card flex flex-col overflow-hidden">
              <div className={`flex aspect-[16/10] items-center justify-center ${tones[p.category]}`}>
                <Icon size={56} strokeWidth={1.4} aria-hidden />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="chip-demo">Demo</span>
                  <span className="font-mono text-[11px] text-muted">{p.id}</span>
                </div>
                <h3 className="mt-2 font-bold leading-snug">{p.name}</h3>
                <p className="mt-0.5 text-sm text-muted">{p.pack}</p>
                <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3">
                  <p className="text-lg font-extrabold">
                    ₹{p.priceInr}
                    <span className="ml-1 text-xs font-medium text-muted">MRP</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => add(p.id)}
                    className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      added
                        ? "bg-success/10 text-success"
                        : "btn-secondary min-h-9 px-3 py-1.5 text-xs"
                    }`}
                  >
                    {added ? (
                      <span className="inline-flex items-center gap-1"><Check size={13} aria-hidden /> Added</span>
                    ) : inCart > 0 ? (
                      <span className="inline-flex items-center gap-1"><ShoppingBag size={13} aria-hidden /> In cart ({inCart})</span>
                    ) : (
                      "Add to cart"
                    )}
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-muted">Server quote at checkout · demo price</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
