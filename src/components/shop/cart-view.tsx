"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingCart, Trash2, Truck } from "lucide-react";
import { demoProducts } from "@/config/demo-catalogue";
import { publicConfig } from "@/config/public";
import { clearCart, setQty, useCart } from "@/components/shop/cart-store";
import { EmptyState } from "@/components/ui/empty-state";
import { formatMoney } from "@/lib/orders";

type Quote = {
  lines: { sku: string; name: string; pack: string; qty: number; unitPriceInr: number; lineTotalInr: number }[];
  subtotalInr: number;
  deliveryFeeInr: number;
  totalInr: number;
  quotedAt: string;
};

const QUOTE_KEY = "dpc_quote";

export function CartView() {
  const router = useRouter();
  const [cart, refreshCart] = useCart();
  const [locality, setLocality] = useState("");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setSignedIn(Boolean(d.user)))
      .catch(() => setSignedIn(false));
    try {
      const raw = sessionStorage.getItem(QUOTE_KEY);
      if (raw) setQuote(JSON.parse(raw) as Quote);
    } catch { /* ignore */ }
  }, []);

  const detailed = cart.map((l) => {
    const p = demoProducts.find((d) => d.id === l.sku);
    return { ...l, product: p, lineTotal: p ? p.priceInr * l.qty : 0 };
  });
  const subtotal = detailed.reduce((s, l) => s + l.lineTotal, 0);

  const getQuote = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/cart/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart, locality }),
      });
      const data = (await res.json()) as { quote?: Quote; error?: { message?: string } };
      if (!res.ok || !data.quote) {
        setError(data.error?.message ?? "Could not build a quote.");
        setQuote(null);
        return;
      }
      setQuote(data.quote);
      sessionStorage.setItem(QUOTE_KEY, JSON.stringify(data.quote));
      sessionStorage.setItem("dpc_locality", locality);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const subtotalChanged = quote && quote.subtotalInr !== subtotal;
  const localityChanged = quote && locality.trim() !== (sessionStorage.getItem("dpc_locality") ?? "");

  if (cart.length === 0 && !quote) {
    return (
      <EmptyState
        icon={<ShoppingCart size={26} />}
        title="Your cart is empty"
        body="Browse the demo catalogue and add everyday essentials — quotes are priced on the server."
        action={<Link href="/shop" className="btn-primary">Go to shop</Link>}
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_.7fr]">
      <div className="surface-card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold">Cart items</h2>
          <button
            type="button"
            onClick={() => { clearCart(); refreshCart(); setQuote(null); }}
            className="text-xs font-bold text-muted hover:text-red-600"
          >
            Clear cart
          </button>
        </div>

        <ul className="mt-4 divide-y">
          {detailed.map((l) => (
            <li key={l.sku} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{l.product?.name ?? l.sku}</p>
                <p className="text-xs text-muted">
                  {l.product?.pack} · {formatMoney(l.product?.priceInr ?? 0)} each
                  <span className="chip-demo ml-2">Demo</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={`Decrease ${l.product?.name}`}
                  onClick={() => { setQty(l.sku, l.qty - 1); refreshCart(); }}
                  className="flex h-8 w-8 items-center justify-center rounded-md border bg-elevated hover:bg-canvas"
                >
                  <Minus size={13} aria-hidden />
                </button>
                <span className="w-6 text-center text-sm font-bold">{l.qty}</span>
                <button
                  type="button"
                  aria-label={`Increase ${l.product?.name}`}
                  onClick={() => { setQty(l.sku, l.qty + 1); refreshCart(); }}
                  className="flex h-8 w-8 items-center justify-center rounded-md border bg-elevated hover:bg-canvas"
                >
                  <Plus size={13} aria-hidden />
                </button>
              </div>
              <p className="w-16 text-right text-sm font-bold">{formatMoney(l.lineTotal)}</p>
              <button
                type="button"
                aria-label={`Remove ${l.product?.name}`}
                onClick={() => { setQty(l.sku, 0); refreshCart(); }}
                className="text-muted hover:text-red-600"
              >
                <Trash2 size={15} aria-hidden />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl border bg-primary/[0.04] p-4">
          <label className="label flex items-center gap-2" htmlFor="cart-locality">
            <Truck size={15} className="text-primary" aria-hidden /> Delivery locality
          </label>
          <input
            id="cart-locality"
            className="field mt-2"
            list="cart-areas"
            placeholder={`e.g. ${publicConfig.coverage.candidateAreas[0]}`}
            value={locality}
            onChange={(e) => { setLocality(e.target.value); setError(null); }}
          />
          <datalist id="cart-areas">
            {publicConfig.coverage.candidateAreas.map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>
          <p className="mt-2 text-xs text-muted">
            Delivery limited to: {publicConfig.coverage.candidateAreas.join(", ")}.
          </p>
          <button type="button" onClick={getQuote} disabled={busy || cart.length === 0} className="btn-primary mt-4 disabled:opacity-60">
            {busy ? "Pricing…" : quote && !subtotalChanged && !localityChanged ? "Refresh quote" : "Get server quote"}
          </button>
        </div>
      </div>

      <div className="surface-card h-fit p-5">
        <h2 className="text-base font-bold">Quote</h2>
        {!quote ? (
          <p className="mt-3 text-sm text-muted">
            Add items and get a server-side quote — prices, fees, and coverage are confirmed there, not
            in your browser.
          </p>
        ) : (
          <>
            {subtotalChanged || localityChanged ? (
              <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                Cart changed since quoting — refresh the quote to continue.
              </p>
            ) : null}
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal ({quote.lines.reduce((s, l) => s + l.qty, 0)} items)</dt>
                <dd className="font-bold">{formatMoney(quote.subtotalInr)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery fee</dt>
                <dd className="font-bold">
                  {quote.deliveryFeeInr === 0 ? "Free" : formatMoney(quote.deliveryFeeInr)}
                </dd>
              </div>
              <div className="flex justify-between border-t pt-2">
                <dt className="font-bold">Total (pay on delivery)</dt>
                <dd className="text-lg font-extrabold">{formatMoney(quote.totalInr)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[11px] text-muted">Quoted {new Date(quote.quotedAt).toLocaleTimeString("en-IN")} · demo catalogue</p>

            {error ? (
              <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-800">
                {error}
              </p>
            ) : null}

            {signedIn === false ? (
              <Link href={`/account?next=${encodeURIComponent("/cart")}`} className="btn-primary mt-5 w-full">
                Sign in to place order
              </Link>
            ) : (
              <button
                type="button"
                disabled={Boolean(subtotalChanged || localityChanged)}
                onClick={() => router.push("/checkout")}
                className="btn-primary mt-5 w-full disabled:opacity-60"
              >
                Proceed to checkout →
              </button>
            )}
          </>
        )}
        {error && quote ? null : error ? (
          <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-800">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
