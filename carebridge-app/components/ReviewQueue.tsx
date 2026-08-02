"use client";

import { useState } from "react";
import { ScanLine, Check } from "lucide-react";
import { reviewQueue as initialQueue, type ReviewItem } from "@/lib/mockData";
import VerifyModal from "./VerifyModal";
import Citation from "./Citation";

type Status = "pending" | "verified" | "edited";

export default function ReviewQueue() {
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  const [active, setActive] = useState<ReviewItem | null>(null);

  const setStatus = (id: string, status: Status) => setStatuses((s) => ({ ...s, [id]: status }));
  const pendingCount = initialQueue.filter((i) => (statuses[i.id] ?? "pending") === "pending" && i.confidence < 0.98).length;

  return (
    <section className="rounded-2xl border border-mint-soft bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display font-semibold text-charcoal text-lg">Needs your review</h2>
        <span className="text-xs text-charcoal-soft">Confidence-gated verification</span>
      </div>
      <p className="text-sm text-charcoal-soft mb-4">
        The AI never adds a low-confidence reading quietly — it shows what it isn't sure about and waits for you to confirm it.
      </p>

      <ul className="space-y-2">
        {initialQueue.map((item) => {
          const status = statuses[item.id] ?? "pending";
          const lowConfidence = item.confidence < 0.98;
          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-mint-soft/70 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="font-data text-sm font-medium text-charcoal truncate">
                  {status === "verified" || status === "edited" || !lowConfidence ? item.text : item.maskedText}
                </p>
                <p className="text-xs text-charcoal-soft truncate mb-1">{item.detail}</p>
                <Citation text={item.source} />
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-data text-charcoal-soft hidden sm:inline">
                  {Math.round(item.confidence * 100)}% sure
                </span>
                {status === "verified" && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-mint-pale px-3 py-1.5 text-xs font-medium text-sage-deep">
                    <Check size={14} /> Confirmed
                  </span>
                )}
                {status === "edited" && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-mint-pale px-3 py-1.5 text-xs font-medium text-sage-deep">
                    <Check size={14} /> Edited
                  </span>
                )}
                {status === "pending" && lowConfidence && (
                  <button
                    onClick={() => setActive(item)}
                    className="pulse-amber inline-flex items-center gap-1.5 rounded-lg bg-amber px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-dark transition-colors"
                  >
                    <ScanLine size={14} /> Verify
                  </button>
                )}
                {status === "pending" && !lowConfidence && (
                  <button
                    onClick={() => setStatus(item.id, "edited")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-mint-soft px-3 py-1.5 text-xs font-medium text-charcoal-soft hover:bg-mint-pale transition-colors"
                  >
                    Edit
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {active && (
        <VerifyModal
          item={active}
          onClose={() => setActive(null)}
          onConfirm={() => {
            setStatus(active.id, "verified");
            setActive(null);
          }}
        />
      )}
    </section>
  );
}
