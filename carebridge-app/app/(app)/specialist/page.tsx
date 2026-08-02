import { specialists } from "@/lib/mockData";
import SpecialistCard from "@/components/SpecialistCard";

export default function SpecialistsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-semibold text-charcoal">Specialists</h1>
        <p className="text-sm text-charcoal-soft mt-1">
          Pick a doctor to get a briefing for them, or a simple script for whoever&rsquo;s going along.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {specialists.map((s) => (
          <SpecialistCard key={s.id} specialist={s} />
        ))}
      </div>
    </div>
  );
}
