import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Package } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { formatMoney, orderStatusChip, runOrderLifecycle } from "@/lib/orders";
import { PageShell } from "@/components/ui/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Orders" };

export default async function OrdersPage() {
  const user = await getSessionUser();
  if (!user) redirect(`/account?next=${encodeURIComponent("/account/orders")}`);

  const list = await db.orders.listByOwner(user.id);
  const orders = await Promise.all(list.map((o) => runOrderLifecycle(o, db.orders.update)));

  return (
    <PageShell
      eyebrow="Orders"
      title="Your orders"
      description="Order requests and fulfillment status. Everything below is the demo catalogue — pay on delivery only."
      actions={<ButtonLink href="/shop">Back to shop</ButtonLink>}
    >
      {orders.length === 0 ? (
        <EmptyState
          icon={<Package size={26} />}
          title="No orders yet"
          body="Add everyday essentials to your cart, get a server quote, and place your first order request."
          action={<ButtonLink href="/shop">Browse essentials</ButtonLink>}
        />
      ) : (
        <div className="grid gap-4">
          {orders.map((o) => {
            const chip = orderStatusChip[o.status];
            const itemCount = o.lines.reduce((s, l) => s + l.qty, 0);
            return (
              <Link
                key={o.id}
                href={`/orders/${o.id}`}
                className="card-link group flex flex-col gap-3 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-muted">{o.ref}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${chip.cls}`}>
                      {chip.label}
                    </span>
                    <span className="chip-demo">Demo</span>
                  </div>
                  <p className="mt-2 font-bold">
                    {itemCount} item{itemCount === 1 ? "" : "s"} · {formatMoney(o.quote.totalInr)} · pay on delivery
                  </p>
                  <p className="text-sm text-muted">
                    {o.address.locality} ·{" "}
                    {new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                  Details <ArrowRight size={14} aria-hidden />
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </PageShell>
  );
}
