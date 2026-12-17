"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { clearCart, loadCart } from "@/components/shop/cart-store";
import { formatMoney } from "@/lib/orders";

type Quote = {
  lines: { sku: string; name: string; qty: number; lineTotalInr: number }[];
  subtotalInr: number;
  deliveryFeeInr: number;
  totalInr: number;
  quotedAt: string;
};

export function CheckoutForm() {
  const router = useRouter();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [locality, setLocality] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pin, setPin] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const rawQuote = sessionStorage.getItem("dpc_quote");
      const loc = sessionStorage.getItem("dpc_locality") ?? "";
      if (!rawQuote || !loc || loadCart().length === 0) {
        router.replace("/cart");
        return;
      }
      setQuote(JSON.parse(rawQuote) as Quote);
      setLocality(loc);
      fetch("/api/auth/me", { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => {
          if (d.user?.phone) setPhone(d.user.phone);
        })
        .catch(() => undefined)
        .finally(() => setReady(true));
    } catch {
      router.replace("/cart");
    }
  }, [router]);

  const placeOrder = async () => {
    if (busy || !quote) return;
    setBusy(true);
    setError(null);
    try {
      const idempotencyKey =
        sessionStorage.getItem("dpc_order_key") ??
        (() => {
          const k = `key_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
          sessionStorage.setItem("dpc_order_key", k);
          return k;
        })();

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: loadCart(),
          locality,
          landmark,
          pin,
          phone,
          idempotencyKey,
        }),
      });
      const data = (await res.json()) as {
        order?: { id: string };
        error?: { message?: string };
      };
      if (!res.ok || !data.order) {
        setError(data.error?.message ?? "Could not place the order.");
        return;
      }
      clearCart();
      sessionStorage.removeItem("dpc_quote");
      sessionStorage.removeItem("dpc_locality");
      sessionStorage.removeItem("dpc_order_key");
      router.push(`/orders/${data.order.id}`);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (!ready || !quote) {
    return <p className="text-sm text-muted">Preparing checkout…</p>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
      <div className="surface-card p-6">
        <h2 className="text-base font-bold">Delivery address</h2>
        <p className="mt-1 text-sm text-muted">Dhanbad-only service — eligibility confirmed against the coverage list.</p>

        <label className="label mt-5 block" htmlFor="co-locality">Locality</label>
        <input id="co-locality" className="field mt-2" value={locality} onChange={(e) => setLocality(e.target.value)} required />

        <label className="label mt-4 block" htmlFor="co-landmark">
          Landmark <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="co-landmark" className="field mt-2" placeholder="e.g., near market road" value={landmark} onChange={(e) => setLandmark(e.target.value)} maxLength={120} />

        <label className="label mt-4 block" htmlFor="co-pin">
          PIN code <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="co-pin" className="field mt-2" inputMode="numeric" placeholder="826xxx" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} />

        <label className="label mt-4 block" htmlFor="co-phone">Mobile number</label>
        <input id="co-phone" className="field mt-2" inputMode="tel" autoComplete="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} required />

        <p className="mt-4 flex items-start gap-2 rounded-lg bg-primary/[0.06] px-3 py-2.5 text-xs leading-relaxed text-muted">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden />
          Payment is <strong>pay on delivery only</strong> — online payments are feature-flagged off in
          this build (WF16). No card or wallet data is collected.
        </p>

        {error ? (
          <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex items-center justify-between gap-3 border-t pt-5">
          <Link href="/cart" className="btn-secondary" aria-disabled={busy}>Back to cart</Link>
          <button type="button" onClick={placeOrder} disabled={busy} className="btn-primary disabled:opacity-60">
            {busy ? "Placing order…" : `Place order · ${formatMoney(quote.totalInr)}`}
          </button>
        </div>
      </div>

      <div className="surface-card h-fit p-6">
        <h2 className="text-base font-bold">Order summary</h2>
        <ul className="mt-4 divide-y text-sm">
          {quote.lines.map((l) => (
            <li key={l.sku} className="flex justify-between gap-3 py-2.5">
              <span className="text-muted">
                {l.name} <span className="text-xs">× {l.qty}</span>
              </span>
              <span className="font-semibold">{formatMoney(l.lineTotalInr)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-2 border-t pt-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd className="font-bold">{formatMoney(quote.subtotalInr)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Delivery</dt>
            <dd className="font-bold">{quote.deliveryFeeInr === 0 ? "Free" : formatMoney(quote.deliveryFeeInr)}</dd>
          </div>
          <div className="flex justify-between border-t pt-2">
            <dt className="font-bold">Total (pay on delivery)</dt>
            <dd className="text-lg font-extrabold">{formatMoney(quote.totalInr)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-[11px] text-muted">
          Server quote from {new Date(quote.quotedAt).toLocaleTimeString("en-IN")} — the server re-prices
          again when the order is placed.
        </p>
      </div>
    </div>
  );
}
