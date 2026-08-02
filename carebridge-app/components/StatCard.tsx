import type { LucideIcon } from "lucide-react";

export default function StatCard({
  icon: Icon,
  label,
  emphasis = false,
}: {
  icon: LucideIcon;
  label: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
        emphasis ? "border-amber-soft bg-amber-soft/60" : "border-mint-soft bg-white"
      }`}
    >
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          emphasis ? "bg-amber text-white" : "bg-mint-pale text-sage-deep"
        }`}
      >
        <Icon size={16} />
      </span>
      <p className={`text-sm font-medium ${emphasis ? "text-amber-dark" : "text-charcoal"}`}>{label}</p>
    </div>
  );
}
