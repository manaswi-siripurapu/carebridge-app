import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { specialists } from "@/lib/mockData";
import SpecialistTabs from "./SpecialistTabs";

export function generateStaticParams() {
  return specialists.map((s) => ({ id: s.id }));
}

export default async function SpecialistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const specialist = specialists.find((s) => s.id === id);
  if (!specialist) notFound();

  return (
    <div className="space-y-6">
      <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-charcoal-soft hover:text-charcoal">
        <ArrowLeft size={15} /> Back to dashboard
      </Link>

      <header>
        <p className="text-sm text-charcoal-soft">{specialist.specialty}</p>
        <h1 className="font-display text-2xl font-semibold text-charcoal">{specialist.name}</h1>
      </header>

      <SpecialistTabs specialist={specialist} />
    </div>
  );
}
