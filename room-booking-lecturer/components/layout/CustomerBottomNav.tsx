"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, CalendarClock, AlertCircle, User } from "lucide-react";

import { MOBILE_NAV_ITEMS } from "@/lib/utils/constants";

const getIcon = (label: string) => {
  switch (label) {
    case "Home": return Home;
    case "Rooms": return Map;
    case "Bookings": return CalendarClock;
    case "Issues": return AlertCircle;
    case "Profile": return User;
    default: return Home;
  }
};

export function CustomerBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200/60 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto grid h-16 w-full max-w-md grid-cols-5 px-2">
        {MOBILE_NAV_ITEMS.map((item) => {
          const active = pathname === item.href || (pathname.startsWith(`${item.href}/`) && item.href !== "/customer/dashboard");
          const Icon = getIcon(item.label);
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
                active ? "text-primary" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${active ? "bg-primary/10" : "bg-transparent"}`}>
                <Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} />
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
