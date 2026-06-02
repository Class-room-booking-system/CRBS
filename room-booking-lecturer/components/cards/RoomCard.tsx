import Link from "next/link";
import { Users, Info, MapPin } from "lucide-react";

import { StatusBadge } from "@/components/common/StatusBadge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Room } from "@/lib/types/room";
import { ROOM_TYPE_LABELS } from "@/lib/utils/constants";

export function RoomCard({ room }: { room: Room }) {
  return (
    <Link href={`/customer/rooms/${room.id}`} className="block group">
      <Card className="hover:border-primary/40 transition-colors h-full flex flex-col relative overflow-hidden">
        {/* Subtle left border based on status */}
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${
          room.status === "AVAILABLE" ? "bg-emerald-500" :
          room.status === "LIMITED" ? "bg-amber-500" : "bg-rose-500"
        }`} />
        
        <CardHeader className="pb-2 pt-5 px-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <CardTitle className="text-lg">{room.name}</CardTitle>
              </div>
              <CardDescription className="flex items-center text-xs mt-1 text-slate-500">
                 <MapPin className="mr-1 h-3 w-3" />
                {room.building} / Floor {room.floor}
              </CardDescription>
            </div>
            <StatusBadge status={room.status} />
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5 mt-auto flex flex-col justify-end gap-3">
           <div className="flex items-center gap-4 text-xs font-medium text-slate-600 bg-slate-50 rounded-lg p-2 border border-slate-100">
             <div className="flex items-center">
               <Info className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
               {ROOM_TYPE_LABELS[room.type]}
             </div>
             <div className="flex items-center">
               <Users className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
               Up to {room.capacity}
             </div>
           </div>
        </CardContent>
      </Card>
    </Link>
  );
}
