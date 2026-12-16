import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "accent";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const styles = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
  }[variant];
  return (
    <Link href={href} className={`${styles} ${className}`.trim()}>
      {children}
    </Link>
  );
}
