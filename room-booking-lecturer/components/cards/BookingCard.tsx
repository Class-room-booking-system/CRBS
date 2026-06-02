import { CalendarClock, MapPin, Users, CheckCircle2, Clock, XCircle } from "lucide-react";

import { StatusBadge } from "@/components/common/StatusBadge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Booking } from "@/lib/types/booking";
import { formatDateTime, formatDateTimeRange } from "@/lib/utils/format";

export function BookingCard({ booking }: { booking: Booking }) {
  return (
    <Card className="hover:border-primary/30 transition-colors">
      <CardHeader className="pb-3 px-5 pt-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">{booking.roomName}</CardTitle>
            <CardDescription className="flex items-center text-xs mt-1">
              <MapPin className="mr-1 h-3 w-3" />
              {booking.building} - {booking.roomCode}
            </CardDescription>
          </div>
          <StatusBadge status={booking.status} />
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5 space-y-3">
        <div className="flex items-center text-sm font-medium text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
           <CalendarClock className="mr-2 h-4 w-4 text-primary" />
           {formatDateTimeRange(booking.startAt, booking.endAt)}
        </div>
        <div className="space-y-1.5 text-sm text-slate-600 px-1">
          <p className="line-clamp-2">{booking.purpose}</p>
          <div className="flex items-center text-xs text-slate-500">
             <Users className="mr-1.5 h-3.5 w-3.5" />
             {booking.attendees} Attendees
          </div>
          <div className="flex items-center text-xs text-slate-400 mt-2">
            <Clock className="mr-1 h-3 w-3" />
            Submitted {formatDateTime(booking.submittedAt)}
          </div>
        </div>
        
        {booking.reviewerNote && (
          <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 p-3 text-xs flex items-start gap-2">
             {booking.status === "APPROVED" ? (
               <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
             ) : booking.status === "REJECTED" ? (
               <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
             ) : (
               <div className="h-4 w-4 shrink-0" />
             )}
             <div>
                <span className="font-semibold text-slate-700 block mb-0.5">Reviewer Note:</span>
                <span className="text-slate-600">{booking.reviewerNote}</span>
             </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
