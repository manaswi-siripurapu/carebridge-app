import { CalendarDays } from "lucide-react";
import { calendarItems } from "@/lib/mockData";

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-semibold text-charcoal">Calendar</h1>
        <p className="text-sm text-charcoal-soft mt-1">Upcoming appointments and repeat-test reminders.</p>
      </header>

      <ul className="space-y-2">
        {calendarItems.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-xl border border-mint-soft bg-white px-4 py-3 shadow-sm"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mint-pale text-sage-deep">
              <CalendarDays size={17} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-charcoal truncate">{item.title}</p>
              <p className="text-xs text-charcoal-soft">
                {item.type} &middot; {item.date}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
