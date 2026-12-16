import { PawIcon, ShieldCheckIcon, ClockIcon, PinIcon } from "./icons";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-accent/15 blur-2xl" aria-hidden />
      <div className="absolute -bottom-8 -right-6 h-40 w-40 rounded-full bg-primary/15 blur-2xl" aria-hidden />
      <div className="relative overflow-hidden rounded-[28px] border bg-elevated p-5 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-ink">
              <PawIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">Care circle</p>
              <p className="text-xs text-muted">Dhanbad • R1 pilot</p>
            </div>
          </div>
          <span className="chip"><ShieldCheckIcon className="h-3.5 w-3.5" /> Verified</span>
        </div>

        <div className="mt-5 rounded-2xl bg-gradient-to-br from-primary to-[#173f36] p-5 text-primary-ink">
          <p className="text-xs uppercase tracking-wide text-primary-ink/70">Vet visit request</p>
          <p className="mt-2 text-xl font-semibold">Clinic consultation</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-white/10 px-3 py-2"><ClockIcon className="h-4 w-4" /> Confirmed slot</div>
            <div className="rounded-lg bg-white/10 px-3 py-2"><PinIcon className="h-4 w-4" /> Dhanbad clinic</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border bg-canvas p-4">
            <p className="text-xs text-muted">Essentials</p>
            <p className="mt-1 font-semibold">Ready for quote</p>
            <p className="mt-3 text-xs text-accent">Server checked</p>
          </div>
          <div className="rounded-xl border bg-canvas p-4">
            <p className="text-xs text-muted">Pet profile</p>
            <p className="mt-1 font-semibold">Owner-managed</p>
            <p className="mt-3 text-xs text-primary">Private by default</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border bg-surface px-4 py-3">
          <div>
            <p className="text-sm font-medium">Safety notice</p>
            <p className="text-xs text-muted">No emergency claims</p>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">Refer first</span>
        </div>
      </div>
    </div>
  );
}
