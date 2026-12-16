import { StateCard } from "./state-card";
import { ButtonLink } from "./button-link";

export function FeatureGate({
  title,
  description,
  backHref = "/",
  backLabel = "Go home",
}: {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="grid gap-4">
      <StateCard title={title} body={description} tone="warning" />
      <div>
        <ButtonLink href={backHref} variant="secondary">{backLabel}</ButtonLink>
      </div>
    </div>
  );
}
