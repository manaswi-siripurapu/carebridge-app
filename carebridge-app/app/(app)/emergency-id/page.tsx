import { Droplet, ShieldAlert, Pill, Phone } from "lucide-react";
import { emergencyId, patient } from "@/lib/mockData";

export default function EmergencyIdPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-semibold text-charcoal">Emergency ID</h1>
        <p className="text-sm text-charcoal-soft mt-1">
          Works offline &mdash; for ER use, separate from a planned specialist briefing.
        </p>
      </header>

      <div className="rounded-2xl border border-mint-soft bg-white p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-mint-soft pb-4">
          <div>
            <p className="text-xs text-charcoal-soft">Patient</p>
            <p className="font-display text-lg font-semibold text-charcoal">{patient.name}, {patient.age}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-soft px-3 py-1.5 text-sm font-data font-medium text-amber-dark">
            <Droplet size={14} /> {emergencyId.bloodGroup}
          </span>
        </div>

        <InfoRow icon={ShieldAlert} title="Allergies" items={emergencyId.allergies} />
        <InfoRow icon={ShieldAlert} title="Active conditions" items={emergencyId.conditions} />
        <InfoRow icon={Pill} title="Current medicines" items={emergencyId.currentMeds} />

        <div className="flex items-center gap-3 pt-2 border-t border-mint-soft">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mint-pale text-sage-deep">
            <Phone size={16} />
          </span>
          <div>
            <p className="text-xs text-charcoal-soft">Emergency contact</p>
            <p className="text-sm font-medium text-charcoal">
              {emergencyId.emergencyContact.name} &middot; {emergencyId.emergencyContact.phone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, title, items }: { icon: React.ElementType; title: string; items: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1.5">
        <Icon size={15} className="text-sage-deep" />
        <p className="text-sm font-medium text-charcoal">{title}</p>
      </div>
      <div className="flex flex-wrap gap-2 pl-6">
        {items.map((item) => (
          <span key={item} className="text-xs text-charcoal-soft bg-mint-pale rounded-full px-3 py-1">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
