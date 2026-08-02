"use client";

import { ScanLine, X, ShieldCheck } from "lucide-react";

export type VerifyTarget = {
  maskedText: string;
  text: string;
  detail: string;
  source: string;
  confidence: number;
};

export default function VerifyModal({
  item,
  onClose,
  onConfirm,
}: {
  item: VerifyTarget;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 p-4" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-mint-soft px-5 py-4">
          <h3 className="font-display font-semibold text-charcoal">Verify this reading</h3>
          <button onClick={onClose} className="text-charcoal-soft hover:text-charcoal">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5">
          <div className="rounded-xl border border-dashed border-mint-soft bg-mint-pale/60 flex flex-col items-center justify-center gap-2 p-6 min-h-[160px] text-center">
            <ScanLine size={26} className="text-sage-deep" />
            <p className="text-xs text-charcoal-soft">scanned image crop</p>
            <p className="text-[11px] text-charcoal-soft/70">(placeholder — original photo would appear here)</p>
          </div>
          <div className="rounded-xl border border-mint-soft p-4">
            <p className="text-xs text-charcoal-soft mb-1">AI read this as</p>
            <p className="font-data text-lg font-medium text-charcoal mb-3">{item.maskedText}</p>
            <p className="text-xs text-charcoal-soft mb-1">Context</p>
            <p className="text-sm text-charcoal mb-3">{item.detail}</p>
            <p className="text-xs text-charcoal-soft mb-1">Source</p>
            <p className="text-xs text-charcoal-soft font-data">{item.source}</p>
            <p className="mt-3 text-xs font-data text-amber-dark">
              {Math.round(item.confidence * 100)}% confident — below our 98% bar
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-mint-soft px-5 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-mint-soft px-4 py-2 text-sm font-medium text-charcoal-soft hover:bg-mint-pale transition-colors"
          >
            Edit manually
          </button>
          <button
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sage-deep px-4 py-2 text-sm font-medium text-white hover:bg-sage-deep-dark transition-colors"
          >
            <ShieldCheck size={16} /> Confirm: {item.text}
          </button>
        </div>
      </div>
    </div>
  );
}
