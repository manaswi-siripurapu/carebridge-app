import type { DocKind } from "@/lib/mockData";

export default function DocumentThumbnail({ kind, attention = false }: { kind: DocKind; attention?: boolean }) {
  const accent = attention ? "#D98E4A" : "#659287";
  const soft = attention ? "#FBEAD9" : "#E6F2DD";

  return (
    <svg width="56" height="72" viewBox="0 0 56 72" className="shrink-0 rounded-md shadow-sm" aria-hidden>
      <rect x="0.5" y="0.5" width="55" height="71" rx="6" fill="white" stroke="#B1D3B9" />
      <rect x="0.5" y="0.5" width="55" height="16" rx="6" fill={soft} />
      <rect x="6" y="6" width="20" height="4" rx="2" fill={accent} />

      {kind === "lab" && (
        <>
          <rect x="6" y="24" width="44" height="2.5" rx="1.25" fill="#D9E6DD" />
          <rect x="6" y="30" width="34" height="2.5" rx="1.25" fill="#D9E6DD" />
          <rect x="6" y="36" width="40" height="2.5" rx="1.25" fill="#D9E6DD" />
          <rect x="6" y="45" width="20" height="14" rx="2" fill="none" stroke="#B1D3B9" />
          <rect x="30" y="45" width="20" height="14" rx="2" fill="none" stroke="#B1D3B9" />
          <line x1="16" y1="45" x2="16" y2="59" stroke="#D9E6DD" />
          <line x1="40" y1="45" x2="40" y2="59" stroke="#D9E6DD" />
        </>
      )}

      {kind === "prescription" && (
        <>
          <path d="M6 27 Q10 24 14 27 T22 27" stroke="#B1D3B9" fill="none" strokeWidth="1.4" />
          <path d="M6 34 Q12 31 18 34 T30 34" stroke="#B1D3B9" fill="none" strokeWidth="1.4" />
          <path d="M6 41 Q11 38 16 41 T26 41 T36 41" stroke="#B1D3B9" fill="none" strokeWidth="1.4" />
          <circle cx="42" cy="55" r="8" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.6" />
          <path d="M38 55 l3 3 l5 -6" stroke={accent} fill="none" strokeWidth="1.2" opacity="0.6" />
        </>
      )}

      {kind === "imaging" && (
        <>
          <rect x="6" y="22" width="44" height="38" rx="3" fill="#2B3A36" />
          <ellipse cx="28" cy="41" rx="12" ry="16" fill="none" stroke="#8AA6A0" strokeWidth="1.2" />
          <path d="M22 30 v22 M34 30 v22" stroke="#8AA6A0" strokeWidth="1" opacity="0.7" />
        </>
      )}

      {kind === "discharge" && (
        <>
          <rect x="6" y="24" width="44" height="2.2" rx="1.1" fill="#D9E6DD" />
          <rect x="6" y="29" width="44" height="2.2" rx="1.1" fill="#D9E6DD" />
          <rect x="6" y="34" width="30" height="2.2" rx="1.1" fill="#D9E6DD" />
          <rect x="6" y="41" width="44" height="2.2" rx="1.1" fill="#D9E6DD" />
          <rect x="6" y="46" width="44" height="2.2" rx="1.1" fill="#D9E6DD" />
          <rect x="6" y="51" width="24" height="2.2" rx="1.1" fill="#D9E6DD" />
          <circle cx="42" cy="55" r="6" fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
        </>
      )}
    </svg>
  );
}
