import Link from "next/link";
import { HeartPulse, Droplets, Bone } from "lucide-react";
import type { Organ } from "@/lib/mockData";
import Sparkline from "./Sparkline";
import TrendBadge from "./TrendBadge";

const ICONS = { HeartPulse, Droplets, Bone };

export default function OrganCard({ organ }: { organ: Organ }) {
  const Icon = ICONS[organ.icon];
  const attention = organ.status === "attention";

  return (
    <Link
      href={`/organ/${organ.id}`}
      className="group relative flex flex-col gap-3 rounded-2xl border border-mint-soft bg-white p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <div className="flex items-start justify-between">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            attention ? "bg-amber-soft text-amber-dark" : "bg-mint-pale text-sage-deep"
          }`}
        >
          <Icon size={20} />
        </span>
        <span
          className={`h-2.5 w-2.5 rounded-full mt-1 ${attention ? "bg-amber" : "bg-sage-deep"}`}
          title={attention ? "Needs attention" : "Stable"}
        />
      </div>

      <div>
        <h3 className="font-display font-semibold text-charcoal">{organ.name}</h3>
        <p className="text-xs text-charcoal-soft mt-0.5">{organ.latestLabel}</p>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="font-data text-xl font-medium text-charcoal">
            {organ.latestValue}
            <span className="text-xs text-charcoal-soft ml-1 font-body">{organ.unit}</span>
          </p>
          <div className="mt-1">
            <TrendBadge trend={organ.trend} goodDirection="down" />
          </div>
        </div>
        <Sparkline data={organ.history} color={attention ? "#D98E4A" : "#659287"} />
      </div>
    </Link>
  );
}
