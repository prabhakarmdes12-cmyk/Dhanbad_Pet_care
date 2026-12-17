"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

/** Scan-page entry: type the code from a physical tag. */
export function ScanInput() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [err, setErr] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const clean = code.trim().toUpperCase().replace(/\s+/g, "");
    if (!/^DPC[-_]?[A-Z0-9]{6}$/.test(clean)) {
      setErr(true);
      return;
    }
    const normalized = clean.startsWith("DPC-") ? clean : `DPC-${clean.slice(3)}`;
    router.push(`/community-care/qr/${normalized}`);
  }

  return (
    <form onSubmit={submit} className="flex gap-2" noValidate>
      <label className="sr-only" htmlFor="scan-code">Tag code</label>
      <input
        id="scan-code"
        className="field flex-1 font-mono uppercase tracking-wider"
        placeholder="DPC-XXXXXX"
        value={code}
        onChange={(e) => { setCode(e.target.value); setErr(false); }}
        aria-invalid={err || undefined}
        aria-describedby={err ? "scan-err" : undefined}
      />
      <button type="submit" className="btn-primary">
        <Search size={15} aria-hidden /> Open
      </button>
      {err ? (
        <span id="scan-err" role="alert" className="sr-only">
          Enter a code like DPC-7K2M9Q
        </span>
      ) : null}
    </form>
  );
}
