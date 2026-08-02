import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Specialist } from "@/lib/mockData";
import { safetyAlerts } from "@/lib/mockData";

export default function SpecialistCard({ specialist }: { specialist: Specialist }) {
  const flagged = safetyAlerts.some((a) => a.specialistIds.includes(specialist.id));

  return (
    <Link
      href={`/specialist/${specialist.id}`}
      className="group flex flex-col gap-3 rounded-2xl border border-mint-soft bg-white p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-charcoal-soft">{specialist.specialty}</p>
          <h3 className="font-display font-semibold text-charcoal">{specialist.name}</h3>
        </div>
        {flagged && (
          <span className="text-[10px] font-medium uppercase tracking-wide text-amber-dark bg-amber-soft rounded-full px-2 py-0.5">
            Flagged
          </span>
        )}
      </div>
      <p className="text-xs text-charcoal-soft">Last visit {specialist.lastVisit}</p>
      <div className="flex items-center justify-between text-sm mt-1">
        <span className="text-charcoal-soft">Next: {specialist.nextVisit}</span>
        <span className="inline-flex items-center gap-1 font-medium text-sage-deep group-hover:gap-1.5 transition-all">
          Briefing <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
