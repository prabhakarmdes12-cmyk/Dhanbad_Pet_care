"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="section">
      <div className="container-shell">
        <div className="surface-card max-w-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Error</p>
          <h1 className="mt-3 text-2xl font-semibold">Something went wrong</h1>
          <p className="mt-3 text-sm text-muted">Please try again. If this keeps happening, contact support during published hours.</p>
          <button onClick={reset} className="btn-primary mt-6">Try again</button>
        </div>
      </div>
    </div>
  );
}
