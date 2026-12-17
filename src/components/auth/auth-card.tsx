"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";

type Mode = "login" | "register";

type ChallengeResponse = {
  challengeId?: string;
  maskedContact?: string;
  devCode?: string;
  error?: { code?: string; message?: string };
};

export function AuthCard({ next }: { next?: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [regPw, setRegPw] = useState("");
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(false);

  const startChallenge = (data: ChallengeResponse) => {
    if (data.devCode) sessionStorage.setItem("dpc_devcode", data.devCode);
    const params = new URLSearchParams();
    if (data.challengeId) params.set("c", data.challengeId);
    if (data.maskedContact) params.set("m", data.maskedContact);
    if (next) params.set("next", next);
    router.push(`/account/verify?${params.toString()}`);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body:
          mode === "login"
            ? JSON.stringify({ identifier, password })
            : JSON.stringify({
                name,
                phone,
                email: email.trim(),
                password: regPw,
                consent: { terms, privacy },
              }),
      });
      const data = (await res.json()) as ChallengeResponse;
      if (!res.ok || !data.challengeId) {
        setError(data.error?.message ?? "Something went wrong. Please try again.");
        return;
      }
      startChallenge(data);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const tabCls = (active: boolean) =>
    `relative pb-3 text-sm font-bold transition-colors ${
      active ? "text-ink" : "text-muted hover:text-ink"
    }`;

  return (
    <div>
      <div className="flex gap-6 border-b" role="tablist" aria-label="Sign in or register">
        <button type="button" role="tab" aria-selected={mode === "login"} onClick={() => { setMode("login"); setError(null); }} className={tabCls(mode === "login")}>
          Login
          {mode === "login" ? <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" /> : null}
        </button>
        <button type="button" role="tab" aria-selected={mode === "register"} onClick={() => { setMode("register"); setError(null); }} className={tabCls(mode === "register")}>
          Register
          {mode === "register" ? <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" /> : null}
        </button>
      </div>

      {error ? (
        <div role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {error}
        </div>
      ) : null}

      {mode === "login" ? (
        <form onSubmit={submit} className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted">Sign in to your Dhanbad PetCare account.</p>

          <label className="label mt-6 block" htmlFor="identifier">Mobile number or email</label>
          <input
            id="identifier"
            className="field mt-2"
            autoComplete="username"
            placeholder="Enter mobile number or email"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />

          <label className="label mt-4 block" htmlFor="password">Password</label>
          <div className="relative mt-2">
            <input
              id="password"
              type={showPw ? "text" : "password"}
              className="field pr-12"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
            >
              {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <button type="submit" disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">
            {busy ? "Please wait…" : "Login →"}
          </button>

          <p className="mt-4 flex items-start gap-2 rounded-lg bg-primary/[0.06] px-3 py-2.5 text-xs leading-relaxed text-muted">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden />
            After your password we ask for a 6-digit OTP — sign-in stays verified (WF02).
          </p>

          <p className="mt-6 text-center text-sm text-muted">
            Don&apos;t have an account?{" "}
            <button type="button" onClick={() => { setMode("register"); setError(null); }} className="font-bold text-primary hover:underline">
              Register →
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={submit} className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted">One account per role. Verification happens on the next step.</p>

          <label className="label mt-5 block" htmlFor="name">Full name</label>
          <input id="name" className="field mt-2" autoComplete="name" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />

          <label className="label mt-4 block" htmlFor="phone">Mobile number</label>
          <input id="phone" className="field mt-2" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} required />

          <label className="label mt-4 block" htmlFor="email">
            Email <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="email" type="email" className="field mt-2" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label className="label mt-4 block" htmlFor="reg-password">Password</label>
          <input id="reg-password" type="password" className="field mt-2" autoComplete="new-password" placeholder="At least 8 characters" value={regPw} onChange={(e) => setRegPw(e.target.value)} required minLength={8} />

          <div className="mt-5 space-y-2.5">
            <label className="flex items-start gap-2.5 text-sm text-muted">
              <input type="checkbox" className="mt-0.5 h-4 w-4 rounded" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
              <span>
                I agree to the <Link href="/legal/terms" className="font-semibold text-primary underline underline-offset-2">Terms of Service</Link>.
              </span>
            </label>
            <label className="flex items-start gap-2.5 text-sm text-muted">
              <input type="checkbox" className="mt-0.5 h-4 w-4 rounded" checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} />
              <span>
                I accept the <Link href="/legal/privacy" className="font-semibold text-primary underline underline-offset-2">Privacy Notice</Link> for contact and verification.
              </span>
            </label>
          </div>

          <button type="submit" disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">
            {busy ? "Please wait…" : "Create account →"}
          </button>

          <p className="mt-6 text-center text-sm text-muted">
            Already have an account?{" "}
            <button type="button" onClick={() => { setMode("login"); setError(null); }} className="font-bold text-primary hover:underline">
              Login →
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
