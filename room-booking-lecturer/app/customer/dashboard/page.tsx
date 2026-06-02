"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus, AlertTriangle, Map, CalendarClock, AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { listMyBookings } from "@/lib/services/bookings.service";
import { listMyIssues } from "@/lib/services/issues.service";
import { listRooms } from "@/lib/services/rooms.service";

export default function CustomerDashboardPage() {
  const [roomsCount, setRoomsCount] = useState(0);
  const [bookingsCount, setBookingsCount] = useState(0);
  const [issuesCount, setIssuesCount] = useState(0);

  useEffect(() => {
    async function loadData() {
      const [rooms, bookings, issues] = await Promise.all([
        listRooms(),
        listMyBookings(),
        listMyIssues(),
      ]);
      setRoomsCount(rooms.length);
      setBookingsCount(bookings.length);
      setIssuesCount(issues.length);
    }
    void loadData();
  }, []);

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-primary to-primary-hover text-white border-0 shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="text-white text-2xl font-bold">Welcome back</CardTitle>
          <CardDescription className="text-white/80 text-sm mt-1">Manage bookings and report room issues quickly from your phone.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
             <Button asChild className="w-full font-bold shadow-md text-secondary-foreground" variant="secondary">
              <Link href="/customer/bookings/new">
                <Plus className="mr-2 h-5 w-5" /> Book Room
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm font-semibold text-slate-800">Overview</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Card className="hover:border-primary/50 transition-colors">
            <Link href="/customer/rooms" className="block h-full">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                  <Map className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 leading-none">{roomsCount}</p>
                  <p className="text-xs font-medium text-slate-500 mt-1">Rooms</p>
                </div>
              </CardContent>
            </Link>
          </Card>
          
          <Card className="hover:border-primary/50 transition-colors">
            <Link href="/customer/bookings" className="block h-full">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1">
                  <CalendarClock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 leading-none">{bookingsCount}</p>
                  <p className="text-xs font-medium text-slate-500 mt-1">Bookings</p>
                </div>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:border-primary/50 transition-colors">
            <Link href="/customer/issues" className="block h-full">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                <div className="h-10 w-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-1">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 leading-none">{issuesCount}</p>
                  <p className="text-xs font-medium text-slate-500 mt-1">Issues</p>
                </div>
              </CardContent>
            </Link>
          </Card>
        </div>
      </div>

      <Card className="border-rose-100 bg-rose-50/50 shadow-none">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="h-10 w-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Spotted an issue?</p>
                <p className="text-xs text-slate-500">Report broken equipment</p>
              </div>
          </div>
          <Button asChild size="sm" variant="outline" className="border-rose-200 bg-white hover:bg-rose-50 text-rose-600">
            <Link href="/customer/issues/new">Report</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
