"use client";

import { useState } from "react";
import { ScanLine, Check, ShieldQuestion } from "lucide-react";
import { vaultDocuments, brandCheckQueue, organs, type VaultDoc, type BrandItem } from "@/lib/mockData";
import DocumentThumbnail from "@/components/DocumentThumbnail";
import VerifyModal, { type VerifyTarget } from "@/components/VerifyModal";
import BrandCheckModal from "@/components/BrandCheckModal";
import Citation from "@/components/Citation";

type Status = "pending" | "verified" | "edited";

export default function VaultPage() {
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  const [active, setActive] = useState<{ id: string; target: VerifyTarget } | null>(null);
  const [activeBrand, setActiveBrand] = useState<BrandItem | null>(null);
  const [brandDone, setBrandDone] = useState<Record<string, boolean>>({});

  const setStatus = (id: string, status: Status) => setStatuses((s) => ({ ...s, [id]: status }));
  const organName = (id: string | null) => organs.find((o) => o.id === id)?.name ?? "Not organ-tracked";
  const toVerifyTarget = (doc: VaultDoc): VerifyTarget => ({
    maskedText: doc.maskedText ?? doc.text,
    text: doc.text,
    detail: `${doc.type} \u00b7 ${doc.doctor} \u00b7 ${doc.date}`,
    source: doc.source,
    confidence: doc.confidence,
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-semibold text-charcoal">Reports Vault</h1>
        <p className="text-sm text-charcoal-soft mt-1">
          Every report you&rsquo;ve uploaded, searchable in one place — including things that don&rsquo;t belong to
          any tracked organ, like dental or general checkups.
        </p>
      </header>

      <ul className="space-y-2">
        {vaultDocuments.map((doc) => {
          const status = statuses[doc.id] ?? "pending";
          const lowConfidence = doc.confidence < 0.98;
          const showMasked = lowConfidence && status === "pending" && doc.maskedText;

          return (
            <li key={doc.id} className="flex items-center gap-4 rounded-xl border border-mint-soft bg-white px-4 py-3 shadow-sm">
              <DocumentThumbnail kind={doc.kind} attention={lowConfidence} />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-charcoal truncate">{doc.name}</p>
                <p className="text-xs text-charcoal-soft">
                  {doc.type} &middot; {doc.date} &middot; {doc.doctor} &middot; {organName(doc.organId)}
                </p>
                <p className="font-data text-xs text-charcoal-soft mt-1 truncate">
                  {showMasked ? doc.maskedText : doc.text}
                </p>
                <Citation text={doc.source} className="mt-1" />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-data text-charcoal-soft hidden sm:inline">
                  {Math.round(doc.confidence * 100)}%
                </span>
                {status === "verified" || status === "edited" ? (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-mint-pale px-3 py-1.5 text-xs font-medium text-sage-deep">
                    <Check size={14} /> {status === "verified" ? "Confirmed" : "Edited"}
                  </span>
                ) : lowConfidence ? (
                  <button
                    onClick={() => setActive({ id: doc.id, target: toVerifyTarget(doc) })}
                    className="pulse-amber inline-flex items-center gap-1.5 rounded-lg bg-amber px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-dark transition-colors"
                  >
                    <ScanLine size={14} /> Verify
                  </button>
                ) : (
                  <button
                    onClick={() => setStatus(doc.id, "edited")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-mint-soft px-3 py-1.5 text-xs font-medium text-charcoal-soft hover:bg-mint-pale transition-colors"
                  >
                    Edit
                  </button>
                )}
              </div>
            </li>
          );
        })}

        {brandCheckQueue.map((item) => {
          const done = brandDone[item.id];
          return (
            <li key={item.id} className="flex items-center gap-4 rounded-xl border border-mint-soft bg-white px-4 py-3 shadow-sm">
              <DocumentThumbnail kind="prescription" attention={!done} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-charcoal truncate">
                  {item.brandName} {!done && <span className="text-amber-dark font-normal">— unverified brand</span>}
                </p>
                <p className="text-xs text-charcoal-soft">Prescription &middot; {organName(item.organId)}</p>
                <p className="font-data text-xs text-charcoal-soft mt-1">
                  {done ? item.suggestedGeneric : "Generic ingredient not yet confirmed"}
                </p>
                <Citation text={item.source} className="mt-1" />
              </div>
              <div className="shrink-0">
                {done ? (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-mint-pale px-3 py-1.5 text-xs font-medium text-sage-deep">
                    <Check size={14} /> Confirmed
                  </span>
                ) : (
                  <button
                    onClick={() => setActiveBrand(item)}
                    className="pulse-amber inline-flex items-center gap-1.5 rounded-lg bg-amber px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-dark transition-colors"
                  >
                    <ShieldQuestion size={14} /> Confirm
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {active && (
        <VerifyModal
          item={active.target}
          onClose={() => setActive(null)}
          onConfirm={() => {
            setStatus(active.id, "verified");
            setActive(null);
          }}
        />
      )}

      {activeBrand && (
        <BrandCheckModal
          item={activeBrand}
          onClose={() => setActiveBrand(null)}
          onConfirm={() => {
            setBrandDone((s) => ({ ...s, [activeBrand.id]: true }));
            setActiveBrand(null);
          }}
        />
      )}
    </div>
  );
}
