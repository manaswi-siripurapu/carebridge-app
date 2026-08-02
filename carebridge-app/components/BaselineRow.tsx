import Link from "next/link";
import { FolderOpen, CalendarDays, Users, IdCard } from "lucide-react";

const ITEMS = [
  { href: "/vault", label: "Reports Vault", icon: FolderOpen },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/family", label: "Family", icon: Users },
  { href: "/emergency-id", label: "Emergency ID", icon: IdCard },
];

export default function BaselineRow() {
  return (
    <section>
      <p className="text-xs uppercase tracking-wide text-charcoal-soft/70 mb-2">Also in your app</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-2 rounded-xl border border-mint-soft/70 bg-mint-pale/40 px-3 py-2.5 text-xs text-charcoal-soft hover:bg-mint-pale hover:text-charcoal transition-colors"
          >
            <item.icon size={15} />
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
