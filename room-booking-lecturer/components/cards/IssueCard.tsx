import Link from "next/link";
import { Clock, MapPin, MessageSquareWarning } from "lucide-react";

import { StatusBadge } from "@/components/common/StatusBadge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Issue } from "@/lib/types/issue";
import { formatDateTime } from "@/lib/utils/format";

export function IssueCard({ issue }: { issue: Issue }) {
  return (
    <Link href={`/customer/issues/${issue.id}`} className="block group">
      <Card className="hover:border-rose-200 transition-colors h-full flex flex-col">
        <CardHeader className="pb-3 px-5 pt-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 h-8 w-8 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                 <MessageSquareWarning className="h-4 w-4 text-rose-500" />
              </div>
              <div>
                <CardTitle className="text-base line-clamp-1">{issue.title}</CardTitle>
                <CardDescription className="flex items-center text-xs mt-1">
                  <MapPin className="mr-1 h-3 w-3" />
                  {issue.roomName}
                </CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5 mt-auto flex flex-col gap-3">
          <p className="text-sm text-slate-600 line-clamp-2 px-1">{issue.description}</p>
          <div className="flex items-center justify-between mt-1 px-1">
            <div className="flex gap-2">
              <StatusBadge status={issue.status} />
              <StatusBadge status={issue.severity} />
            </div>
            <div className="flex items-center text-xs text-slate-400">
              <Clock className="mr-1 h-3 w-3" />
              {formatDateTime(issue.createdAt)}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
