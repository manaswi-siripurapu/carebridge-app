import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import type { Trend } from "@/lib/mockData";

export default function TrendBadge({ trend, goodDirection = "down" }: { trend: Trend; goodDirection?: "up" | "down" }) {
  if (trend === "flat") {
    return (
      <span className="inline-flex items-center gap-0.5 text-xs text-charcoal-soft">
        <Minus size={13} /> steady
      </span>
    );
  }
  const isGood = trend === goodDirection;
  const Icon = trend === "up" ? ArrowUp : ArrowDown;
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${isGood ? "text-sage-deep" : "text-amber-dark"}`}>
      <Icon size={13} />
      {trend === "up" ? "rising" : "falling"}
    </span>
  );
}
