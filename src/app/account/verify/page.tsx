import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { VerifyOtp } from "@/components/auth/verify-otp";
import { SplitAuthShell } from "@/components/ui/split-auth-shell";

export const metadata: Metadata = { title: "Verify account" };

export default function VerifyPage({
  searchParams,
}: {
  searchParams: { c?: string; m?: string; next?: string };
}) {
  if (!searchParams.c) redirect("/account");

  const next =
    searchParams.next && searchParams.next.startsWith("/") && !searchParams.next.startsWith("//")
      ? searchParams.next
      : undefined;

  return (
    <SplitAuthShell
      headline={
        <>
          One quick check
          <br />
          <span className="text-accent">and you&apos;re in.</span>
        </>
      }
      subline="We verify every sign-in and signup with a one-time code — no shared passwords alone."
      image="/images/service-vet.jpg"
      imageAlt="Veterinarian caring for a dog"
    >
      <VerifyOtp
        challengeId={searchParams.c}
        maskedContact={searchParams.m}
        next={next}
      />
    </SplitAuthShell>
  );
}
