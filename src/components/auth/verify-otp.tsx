"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, RotateCw } from "lucide-react";
import { OtpInput } from "@/components/ui/otp-input";

type VerifyResponse = {
  ok?: boolean;
  error?: { code?: string; message?: string };
};

const RESEND_SECONDS = 30;
const DEV_CODE_KEY = "dpc_devcode";

export function VerifyOtp({
  challengeId,
  maskedContact,
  next,
}: {
  challengeId: string;
  maskedContact?: string;
  next?: string;
}) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [devCode, setDevCode] = useState<string | null>(null);

  useEffect(() => {
    setDevCode(sessionStorage.getItem(DEV_CODE_KEY));
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || code.length !== 6) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId, code }),
      });
      const data = (await res.json()) as VerifyResponse;
      if (!res.ok || !data.ok) {
        setError(data.error?.message ?? "Verification failed. Please try again.");
        setCode("");
        return;
      }
      sessionStorage.removeItem(DEV_CODE_KEY);
      router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/account");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    if (seconds > 0 || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/otp/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId }),
      });
      const data = (await res.json()) as { devCode?: string; error?: { message?: string } };
      if (!res.ok) {
        setError(data.error?.message ?? "Could not resend. Please try again.");
        return;
      }
      if (data.devCode) {
        sessionStorage.setItem(DEV_CODE_KEY, data.devCode);
        setDevCode(data.devCode);
      }
      setCode("");
      setSeconds(RESEND_SECONDS);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <Link
          href="/account"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-primary"
        >
          <ArrowLeft size={16} aria-hidden /> Back
        </Link>
        <span className="text-xs font-bold uppercase tracking-wider text-accent">Step 2 of 2</span>
      </div>

      <h1 className="mt-6 text-2xl font-extrabold tracking-tight">Enter OTP</h1>
      <p className="mt-1.5 text-sm text-muted">
        Enter the 6-digit code sent to{" "}
        <span className="font-semibold text-ink">{maskedContact ?? "your contact"}</span>.
      </p>

      <form onSubmit={verify} className="mt-6">
        <p className="label">OTP</p>
        <div className="mt-2">
          <OtpInput value={code} onChange={setCode} disabled={busy} />
        </div>

        {error ? (
          <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-800">
            {error}
          </p>
        ) : null}

        {devCode ? (
          <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
            <span className="font-bold">Dev preview:</span> your code is{" "}
            <span className="font-mono text-sm font-bold tracking-widest">{devCode}</span> — shown only
            because APP_ENV is not production (no SMS provider in this build).
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy || code.length !== 6}
          className="btn-primary mt-6 w-full disabled:opacity-60"
        >
          {busy ? "Verifying…" : "Verify & Continue →"}
        </button>
      </form>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-muted" aria-live="polite">
          {seconds > 0 ? `Resend code in ${seconds}s` : "Didn't receive the code?"}
        </span>
        <button
          type="button"
          onClick={resend}
          disabled={seconds > 0 || busy}
          className="inline-flex items-center gap-1.5 font-bold text-primary underline underline-offset-4 disabled:text-muted disabled:no-underline"
        >
          <RotateCw size={13} aria-hidden /> Resend
        </button>
      </div>

      <p className="mt-6 border-t pt-5 text-center text-sm text-muted">
        <Link href="/account" className="font-bold text-primary hover:underline">
          Use a different number or email
        </Link>
      </p>
    </div>
  );
}
