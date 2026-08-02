import { FileText } from "lucide-react";

export default function Citation({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`inline-flex items-start gap-1 text-[11px] text-charcoal-soft/80 font-data ${className}`}>
      <FileText size={11} className="mt-0.5 shrink-0" />
      <span>{text}</span>
    </span>
  );
}
