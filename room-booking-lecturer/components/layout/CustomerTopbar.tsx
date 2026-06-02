"use client";

import { useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AUTH_COOKIE_NAME } from "@/lib/utils/constants";

const titleMap: Record<string, string> = {
  "/customer/dashboard": "Dashboard",
  "/customer/rooms": "Rooms",
  "/customer/bookings": "My Bookings",
  "/customer/bookings/new": "New Booking",
  "/customer/issues": "My Issues",
  "/customer/issues/new": "Report Issue",
  "/customer/notifications": "Notifications",
  "/customer/profile": "Profile",
};

export function CustomerTopbar() {
  const pathname = usePathname();
  const router = useRouter();

  const title = useMemo(() => {
    const direct = titleMap[pathname];
    if (direct) return direct;
    if (pathname.startsWith("/customer/rooms/")) return "Room Details";
    if (pathname.startsWith("/customer/issues/")) return "Issue Details";
    return "UR Room Booking";
  }, [pathname]);

  const logout = () => {
    document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0`;
    router.push("/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-primary backdrop-blur supports-[backdrop-filter]:bg-primary/95 text-primary-foreground">
      <div className="mx-auto flex h-16 w-full max-w-md items-center justify-between px-4">
        <h1 className="text-lg font-bold tracking-tight">{title}</h1>
        <Button size="sm" variant="ghost" className="h-9 w-9 p-0 rounded-full border border-white !text-white hover:!text-secondary hover:!bg-white/20" onClick={logout} aria-label="Logout">
          <LogOut className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
