import { Grid2x2, AlertTriangle, CalendarClock } from "lucide-react";
import { organs, specialists, patient, safetyAlerts, getPendingReviewCount } from "@/lib/mockData";
import StatCard from "@/components/StatCard";
import OrganCard from "@/components/OrganCard";
import ReviewQueue from "@/components/ReviewQueue";
import SafetyAlertBanner from "@/components/SafetyAlertBanner";
import SpecialistCard from "@/components/SpecialistCard";
import BaselineRow from "@/components/BaselineRow";
import OnSiteFallbackNotice from "@/components/OnSiteFallbackNotice";

export default function DashboardPage() {
  const pending = getPendingReviewCount();

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm text-charcoal-soft">Good morning, Arjun</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
          {patient.name}&rsquo;s health, at a glance
        </h1>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard icon={Grid2x2} label={`${organs.length} organs tracked`} />
        <StatCard
          icon={AlertTriangle}
          label={`${pending} ${pending === 1 ? "needs" : "need"} your review`}
          emphasis={pending > 0}
        />
        <StatCard icon={CalendarClock} label="Next: Cardiology, in 2 days" />
      </div>

      <OnSiteFallbackNotice />

      <section>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-display text-lg font-semibold text-charcoal">Health Tree</h2>
          <span className="text-xs text-charcoal-soft">Organised by body system, not by document date</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {organs.map((organ) => (
            <OrganCard key={organ.id} organ={organ} />
          ))}
        </div>
      </section>

      <ReviewQueue />

      <div className="space-y-4">
        {safetyAlerts.map((alert) => (
          <SafetyAlertBanner key={alert.id} alert={alert} />
        ))}
      </div>

      <section>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-display text-lg font-semibold text-charcoal">Specialists</h2>
          <span className="text-xs text-charcoal-soft">Tap one for a doctor briefing or a waiting-room script</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {specialists.map((s) => (
            <SpecialistCard key={s.id} specialist={s} />
          ))}
        </div>
      </section>

      <BaselineRow />
    </div>
  );
}
