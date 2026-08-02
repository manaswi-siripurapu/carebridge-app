import { familyMembers } from "@/lib/mockData";

export default function FamilyPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-semibold text-charcoal">Family</h1>
        <p className="text-sm text-charcoal-soft mt-1">Everyone with access to Dad&rsquo;s care group.</p>
      </header>

      <ul className="space-y-2">
        {familyMembers.map((m) => (
          <li
            key={m.id}
            className="flex items-center gap-3 rounded-xl border border-mint-soft bg-white px-4 py-3 shadow-sm"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint-soft font-display font-semibold text-charcoal">
              {m.name[0]}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-charcoal">{m.name}</p>
              <p className="text-xs text-charcoal-soft">
                {m.relation} &middot; {m.location}
              </p>
            </div>
            <span className="text-xs font-medium text-sage-deep bg-mint-pale rounded-full px-3 py-1">{m.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
