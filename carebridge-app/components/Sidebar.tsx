"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Stethoscope,
  FolderOpen,
  CalendarDays,
  Users,
  IdCard,
  Leaf,
} from "lucide-react";
import PatientSwitcher from "./PatientSwitcher";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/specialist", label: "Specialists", icon: Stethoscope },
  { href: "/vault", label: "Reports Vault", icon: FolderOpen },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/family", label: "Family", icon: Users },
  { href: "/emergency-id", label: "Emergency ID", icon: IdCard },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-60 md:flex-col md:shrink-0 border-r border-mint-soft bg-white">
        <div className="flex items-center gap-2 px-6 py-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-deep text-white">
            <Leaf size={18} />
          </span>
          <span className="font-display text-lg font-semibold text-charcoal">CareBridge</span>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-sage-deep text-white font-medium"
                    : "text-charcoal-soft hover:bg-mint-pale hover:text-charcoal"
                }`}
              >
                <Icon size={18} strokeWidth={active ? 2.25 : 2} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-mint-soft p-3">
          <PatientSwitcher />
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-mint-soft flex justify-around py-2 px-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-md text-[10px] ${
                active ? "text-sage-deep" : "text-charcoal-soft"
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2.25 : 2} />
              {item.label.split(" ")[0]}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
