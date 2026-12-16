export function StateCard({
  title,
  body,
  tone = "neutral",
}: {
  title: string;
  body: string;
  tone?: "neutral" | "warning" | "danger";
}) {
  const toneClass = {
    neutral: "bg-surface",
    warning: "border-amber-300 bg-amber-50",
    danger: "border-red-200 bg-red-50",
  }[tone];
  return (
    <div className={`surface-card p-5 ${toneClass}`}>
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </div>
  );
}
