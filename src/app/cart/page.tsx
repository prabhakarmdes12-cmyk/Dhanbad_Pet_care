import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { CartView } from "@/components/shop/cart-view";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <PageShell
      eyebrow="Cart"
      title="Your cart"
      description="Prices, fees, and delivery coverage are quoted by the server — nothing is committed until you place the order."
    >
      <CartView />
    </PageShell>
  );
}
