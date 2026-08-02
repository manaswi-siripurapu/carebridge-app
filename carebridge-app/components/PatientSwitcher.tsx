"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronsUpDown, Check } from "lucide-react";
import { patient } from "@/lib/mockData";

const OPTIONS = [
  { name: patient.name, relation: patient.relation },
  { name: "Kamala", relation: "Mother-in-law" },
];

export default function PatientSwitcher() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      {open && (
        <div className="absolute bottom-full mb-2 left-0 right-0 rounded-lg border border-mint-soft bg-white shadow-md overflow-hidden">
          {OPTIONS.map((opt, i) => (
            <button
              key={opt.name}
              onClick={() => {
                setSelected(i);
                setOpen(false);
              }}
              className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left text-sm hover:bg-mint-pale"
            >
              <span>
                <span className="block font-medium text-charcoal">{opt.name}</span>
                <span className="block text-xs text-charcoal-soft">{opt.relation}</span>
              </span>
              {selected === i && <Check size={16} className="text-sage-deep" />}
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-mint-pale transition-colors"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint-soft font-display font-semibold text-charcoal">
          {OPTIONS[selected].name[0]}
        </span>
        <span className="flex-1 text-left">
          <span className="block text-sm font-medium text-charcoal">{OPTIONS[selected].name}</span>
          <span className="block text-xs text-charcoal-soft">{OPTIONS[selected].relation}</span>
        </span>
        <ChevronsUpDown size={16} className="text-charcoal-soft" />
      </button>
    </div>
  );
}
