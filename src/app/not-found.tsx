import { PageShell } from "@/components/ui/page-shell";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <PageShell
      eyebrow="404"
      title="Page not found"
      description="The page you requested does not exist or has moved."
      actions={<ButtonLink href="/">Go home</ButtonLink>}
    />
  );
}
