import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { MapPin, Package, Phone, Receipt, Smartphone, Truck } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import {
  formatMoney,
  orderStatusChip,
  orderTimelineSteps,
  runOrderLifecycle,
} from "@/lib/orders";
import { PageBanner } from "@/components/ui/page-banner";
import { Timeline } from "@/components/ui/timeline";
import { StateCard } from "@/components/ui/state-card";
import { OrderActions } from "@/components/orders/order-actions";
import { CopyButton } from "@/components/appointments/copy-button";

export const metadata: Metadata = { title: "Order details" };

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) redirect(`/account?next=${encodeURIComponent(`/orders/${params.id}`)}`);

  let order = await db.orders.find(params.id);
  if (!order || order.ownerId !== user.id) notFound();
  order = await runOrderLifecycle(order, db.orders.update);

  const chip = orderStatusChip[order.status];
  const steps = orderTimelineSteps(order);
  const itemCount = order.lines.reduce((s, l) => s + l.qty, 0);

  const addressLine = [
    order.address.locality,
    order.address.landmark,
    order.address.pin ? `PIN ${order.address.pin}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <PageBanner
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Orders", href: "/account/orders" },
          { label: order.ref },
        ]}
        title="Order details"
        description="Track fulfillment, review your quote, and manage the order request."
        image="/images/service-shop.jpg"
        imageAlt="Pet essentials on warm wooden shelves"
      />

      <div className="section">
        <div className="container-shell">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-lg border bg-elevated px-3 py-1.5 font-mono text-xs font-bold">
              Order ID: {order.ref}
              <CopyButton text={order.ref} label="Copy" />
            </span>
            <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${chip.cls}`}>{chip.label}</span>
            <span className="chip-demo">Demo shop</span>
          </div>

          {order.status === "requested" ? (
            <div className="mt-5 max-w-3xl">
              <StateCard
                tone="warning"
                title="Awaiting stock confirmation"
                body="The demo shop confirms stock automatically about 45 seconds after you place the order — or use the demo controls on this page."
              />
            </div>
          ) : null}

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
            <div className="space-y-5">
              <div className="surface-card p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden>
                    <Package size={20} />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold">{itemCount} item{itemCount === 1 ? "" : "s"}</h2>
                    <p className="text-sm text-muted">Placed {new Date(order.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</p>
                  </div>
                </div>
                <ul className="mt-4 divide-y border-t">
                  {order.lines.map((l) => (
                    <li key={l.sku} className="flex items-center gap-3 py-3 text-sm">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-canvas text-xs font-bold text-muted">
                        ×{l.qty}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{l.name}</span>
                        <span className="text-xs text-muted">{l.pack} · {formatMoney(l.unitPriceInr)} each <span className="chip-demo ml-1">Demo</span></span>
                      </span>
                      <span className="font-bold">{formatMoney(l.lineTotalInr)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card divide-y p-5 text-sm">
                {[
                  { icon: MapPin, label: "Delivery address", value: addressLine },
                  { icon: Phone, label: "Contact", value: order.address.phone },
                  { icon: Truck, label: "Delivery window", value: "Confirmed with the shop at confirmation (demo)" },
                ].map((r) => {
                  const Icon = r.icon;
                  return (
                    <div key={r.label} className="flex items-start gap-3 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/[0.07] text-primary" aria-hidden>
                        <Icon size={15} />
                      </span>
                      <span className="w-32 shrink-0 text-muted">{r.label}</span>
                      <span className="min-w-0 flex-1 text-right font-semibold">{r.value}</span>
                    </div>
                  );
                })}
              </div>

              <div className="surface-card p-5" id="order-timeline">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <Truck size={17} className="text-accent" aria-hidden /> Fulfillment timeline
                </h2>
                <div className="mt-5">
                  <Timeline steps={steps} />
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <OrderActions id={order.id} status={order.status} demo={order.demo} />

              <div className="surface-card p-5">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
                  <Receipt size={15} aria-hidden /> Payment details
                </h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted">Subtotal</dt>
                    <dd className="font-bold">{formatMoney(order.quote.subtotalInr)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Delivery fee</dt>
                    <dd className="font-bold">
                      {order.quote.deliveryFeeInr === 0 ? "Free" : formatMoney(order.quote.deliveryFeeInr)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <dt className="font-bold">Total</dt>
                    <dd className="text-lg font-extrabold">{formatMoney(order.quote.totalInr)}</dd>
                  </div>
                </dl>
                <p className="mt-3 flex items-center gap-2 rounded-lg border bg-success/5 px-3 py-2 text-xs font-bold text-success">
                  <Smartphone size={14} aria-hidden /> Pay on delivery
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">
                  Online payments are feature-flagged off (WF16). Quote locked at {new Date(order.quote.quotedAt).toLocaleTimeString("en-IN")} — demo catalogue pricing.
                </p>
              </div>

              <Link href="/account/orders" className="inline-flex text-sm font-bold text-primary hover:underline">
                ← All orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
