import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, HeartPulse, Droplets, Bone } from "lucide-react";
import { organs } from "@/lib/mockData";
import Sparkline from "@/components/Sparkline";
import TrendBadge from "@/components/TrendBadge";

const ICONS = { HeartPulse, Droplets, Bone };

export function generateStaticParams() {
  return organs.map((o) => ({ id: o.id }));
}

export default async function OrganDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const organ = organs.find((o) => o.id === id);
  if (!organ) notFound();

  const Icon = ICONS[organ.icon];
  const attention = organ.status === "attention";

  return (
    <div className="space-y-6">
      <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-charcoal-soft hover:text-charcoal">
        <ArrowLeft size={15} /> Back to dashboard
      </Link>

      <header className="flex items-center gap-4">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            attention ? "bg-amber-soft text-amber-dark" : "bg-mint-pale text-sage-deep"
          }`}
        >
          <Icon size={22} />
        </span>
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal">{organ.name}</h1>
          <p className="text-sm text-charcoal-soft">{organ.records.length} records on file</p>
        </div>
      </header>

      <section className="rounded-2xl border border-mint-soft bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-charcoal-soft">{organ.latestLabel}, over time</p>
            <p className="font-data text-2xl font-medium text-charcoal mt-0.5">
              {organ.latestValue} <span className="text-sm text-charcoal-soft font-body">{organ.unit}</span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Sparkline data={organ.history} width={140} height={44} color={attention ? "#D98E4A" : "#659287"} />
            <TrendBadge trend={organ.trend} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display font-semibold text-charcoal mb-3">Records</h2>
        <ul className="space-y-2">
          {organ.records.map((r) => (
            <li
              key={r.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-mint-soft bg-white px-4 py-3"
            >
              <div className="min-w-0">
                <p className="font-data text-sm font-medium text-charcoal truncate">
                  {r.label}: {r.value}
                </p>
                <p className="text-xs text-charcoal-soft">
                  {r.date} &middot; {r.doctor}
                </p>
              </div>
              <button className="shrink-0 rounded-lg border border-mint-soft px-3 py-1.5 text-xs font-medium text-charcoal-soft hover:bg-mint-pale transition-colors">
                Edit
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
