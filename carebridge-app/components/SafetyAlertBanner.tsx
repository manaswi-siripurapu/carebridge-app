import { Workflow, ShieldAlert } from "lucide-react";
import { organs, type SafetyAlert } from "@/lib/mockData";
import Citation from "./Citation";

const KIND_LABEL = {
  ripple: "Ripple check",
  interaction: "Interaction check",
};

export default function SafetyAlertBanner({ alert }: { alert: SafetyAlert }) {
  const linkedOrgans = organs.filter((o) => alert.organIds.includes(o.id));
  const Icon = alert.kind === "ripple" ? Workflow : ShieldAlert;

  return (
    <section className="rounded-2xl border-l-4 border-amber bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-soft text-amber-dark">
          <Icon size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-display font-semibold text-charcoal">
              {alert.kind === "ripple" ? "Cross-organ alert" : "Drug interaction alert"}
            </h2>
            <span className="text-[11px] uppercase tracking-wide text-amber-dark font-medium bg-amber-soft rounded-full px-2 py-0.5">
              {KIND_LABEL[alert.kind]}
            </span>
          </div>
          <p className="text-sm text-charcoal mt-1">{alert.message}</p>

          <div className="mt-2 space-y-1">
            {alert.citations.map((c, i) => (
              <Citation key={i} text={c} />
            ))}
          </div>

          {linkedOrgans.length > 0 && (
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              {linkedOrgans.map((o) => (
                <span key={o.id} className="text-xs font-medium text-sage-deep bg-mint-pale rounded-full px-3 py-1">
                  {o.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
