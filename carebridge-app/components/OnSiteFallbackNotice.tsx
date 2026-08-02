import { Send } from "lucide-react";
import { onSiteFallback, specialists } from "@/lib/mockData";

export default function OnSiteFallbackNotice() {
  if (onSiteFallback.manuallyGenerated) return null;
  const specialist = specialists.find((s) => s.id === onSiteFallback.specialistId);
  if (!specialist) return null;

  return (
    <div className="flex items-start gap-3 rounded-xl border border-sage/40 bg-mint-pale/60 px-4 py-3 text-sm">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sage-deep text-white mt-0.5">
        <Send size={13} />
      </span>
      <p className="text-charcoal">
        <span className="font-medium">Safety net:</span> nobody made a briefing for {specialist.name} yet, and the
        appointment is in {onSiteFallback.appointmentIn}. An automatic Health Snapshot was sent to{" "}
        <span className="font-medium">{onSiteFallback.sentTo}</span> via {onSiteFallback.sentVia}{" "}
        {onSiteFallback.sentWhen}.
      </p>
    </div>
  );
}
