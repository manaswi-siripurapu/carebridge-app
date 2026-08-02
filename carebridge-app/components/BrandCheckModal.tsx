"use client";

import { X, ShieldCheck, HelpCircle } from "lucide-react";
import type { BrandItem } from "@/lib/mockData";

export default function BrandCheckModal({
  item,
  onClose,
  onConfirm,
}: {
  item: BrandItem;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-mint-soft px-5 py-4">
          <h3 className="font-display font-semibold text-charcoal">Confirm this medicine</h3>
          <button onClick={onClose} className="text-charcoal-soft hover:text-charcoal">
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-start gap-2 rounded-lg bg-amber-soft px-3 py-2.5">
            <HelpCircle size={16} className="text-amber-dark mt-0.5 shrink-0" />
            <p className="text-xs text-amber-dark">
              We read this brand name correctly, but don&rsquo;t yet know the generic medicine it maps to. This is
              never guessed — we ask you once, and remember it after.
            </p>
          </div>

          <div>
            <p className="text-xs text-charcoal-soft mb-1">Brand name found</p>
            <p className="font-data text-lg font-medium text-charcoal">{item.brandName}</p>
          </div>
          <div>
            <p className="text-xs text-charcoal-soft mb-1">This usually means</p>
            <p className="text-sm text-charcoal">{item.suggestedGeneric}</p>
          </div>
          <div>
            <p className="text-xs text-charcoal-soft mb-1">Source</p>
            <p className="text-xs text-charcoal-soft font-data">{item.source}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-mint-soft px-5 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-mint-soft px-4 py-2 text-sm font-medium text-charcoal-soft hover:bg-mint-pale transition-colors"
          >
            Not sure
          </button>
          <button
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sage-deep px-4 py-2 text-sm font-medium text-white hover:bg-sage-deep-dark transition-colors"
          >
            <ShieldCheck size={16} /> Yes, that&rsquo;s right
          </button>
        </div>
      </div>
    </div>
  );
}
