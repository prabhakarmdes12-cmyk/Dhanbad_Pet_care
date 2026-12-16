import { PawIcon } from "@/components/ui/icons";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-ink shadow-sm ${className}`}>
      <PawIcon className="h-5 w-5" />
    </span>
  );
}
