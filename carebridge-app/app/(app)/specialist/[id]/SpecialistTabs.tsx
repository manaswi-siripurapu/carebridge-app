"use client";

import { useState } from "react";
import { Link2, Volume2, Languages, TrendingUp, Pill, AlertTriangle, Sparkles } from "lucide-react";
import type { Specialist, Cited } from "@/lib/mockData";
import Citation from "@/components/Citation";

const LANGUAGES = ["English", "Hindi", "Tamil"];

export default function SpecialistTabs({ specialist }: { specialist: Specialist }) {
  const [tab, setTab] = useState<"briefing" | "mention">("briefing");
  const [playing, setPlaying] = useState(false);
  const [lang, setLang] = useState("English");
  const [copied, setCopied] = useState(false);

  function handlePlay() {
    setPlaying(true);
    setTimeout(() => setPlaying(false), 2000);
  }

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
        <div className="inline-flex rounded-xl border border-mint-soft bg-white p-1">
          <button
            onClick={() => setTab("briefing")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === "briefing" ? "bg-sage-deep text-white" : "text-charcoal-soft hover:text-charcoal"
            }`}
          >
            Doctor Briefing
          </button>
          <button
            onClick={() => setTab("mention")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === "mention" ? "bg-sage-deep text-white" : "text-charcoal-soft hover:text-charcoal"
            }`}
          >
            What to Mention
          </button>
        </div>
        {!specialist.briefingReady && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-dark bg-amber-soft rounded-full px-3 py-1">
            <Sparkles size={12} /> Not generated yet — showing an auto-built draft
          </span>
        )}
      </div>

      {tab === "briefing" ? (
        <div className="rounded-2xl border border-mint-soft bg-white p-6 shadow-sm space-y-5 font-body">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-charcoal-soft">Briefing for</p>
              <h2 className="font-display text-lg font-semibold text-charcoal">
                {specialist.name} &middot; {specialist.specialty}
              </h2>
            </div>
            <button
              onClick={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-mint-soft px-3 py-1.5 text-xs font-medium text-charcoal-soft hover:bg-mint-pale transition-colors"
            >
              <Link2 size={13} /> {copied ? "Link copied" : "Copy link"}
            </button>
          </div>

          <BriefingBlock icon={TrendingUp} title="Key trends" items={specialist.briefing.trends} />
          <BriefingBlock icon={Pill} title="Active medicines" items={specialist.briefing.activeMeds} />
          <BriefingBlock icon={AlertTriangle} title="Flags to check" items={specialist.briefing.flags} amber />
        </div>
      ) : (
        <div className="rounded-2xl border border-mint-soft bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <p className="text-sm text-charcoal-soft">For whoever&rsquo;s in the room with Dad</p>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-mint-pale px-3 py-1.5 text-xs font-medium text-sage-deep hover:bg-mint-soft transition-colors"
              >
                <Volume2 size={14} /> {playing ? "Playing..." : "Read aloud"}
              </button>
              <div className="relative inline-flex items-center gap-1.5 rounded-lg border border-mint-soft px-3 py-1.5 text-xs font-medium text-charcoal-soft">
                <Languages size={14} />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="bg-transparent focus:outline-none"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <ol className="space-y-6">
            {specialist.whatToMention.map((line, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-deep text-white font-display font-semibold text-sm">
                  {i + 1}
                </span>
                <div>
                  <p className="text-xl sm:text-2xl leading-snug text-charcoal font-display">{line.text}</p>
                  <Citation text={line.source} className="mt-1.5" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

function BriefingBlock({
  icon: Icon,
  title,
  items,
  amber = false,
}: {
  icon: React.ElementType;
  title: string;
  items: Cited[];
  amber?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Icon size={15} className={amber ? "text-amber-dark" : "text-sage-deep"} />
        <h3 className="text-sm font-medium text-charcoal">{title}</h3>
      </div>
      <ul className="space-y-2.5 pl-6">
        {items.map((item, i) => (
          <li key={i} className={`text-sm list-disc ${amber ? "marker:text-amber" : "marker:text-sage-deep"}`}>
            <span className={amber ? "text-amber-dark" : "text-charcoal-soft"}>{item.text}</span>
            <div className="mt-0.5">
              <Citation text={item.source} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
