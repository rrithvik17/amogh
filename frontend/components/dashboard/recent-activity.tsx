"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { Clock, CheckCircle2, AlertTriangle, FileText, ArrowRight } from "lucide-react"

interface ActivityItem {
    id: string;
    action: string;
    target: string;
    time: string;
    status: string; // 'Analyzed' | 'High Risk' | 'Uploaded'
    type: 'upload' | 'analysis' | 'risk' | 'bid';
}

interface RecentActivityProps {
    data?: ActivityItem[]; // Optional prop to handle null/undefined
    isLoading?: boolean;
}

export function RecentActivity({ data = [], isLoading }: RecentActivityProps) {
    if (isLoading) {
        return (
            <div className="space-y-4 p-6">
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-12 w-full rounded-xl" />
            </div>
        )
    }

    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 px-6 text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center mb-1">
                    <Clock className="h-6 w-6 text-slate-300" />
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-900">No recent activity detected.</p>
                    <p className="text-xs text-slate-500 font-medium max-w-[200px] mx-auto mt-1">Your activity will appear here once you upload and analyze tenders.</p>
                </div>
            </div>
        )
    }

    // Icon mapping based on activity type
    const getIcon = (type: string) => {
        switch (type) {
            case 'upload': return <FileText className="h-4 w-4 text-blue-600" />;
            case 'analysis': return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
            case 'risk': return <AlertTriangle className="h-4 w-4 text-amber-600" />;
            default: return <Clock className="h-4 w-4 text-slate-400" />;
        }
    }

    const getBgColor = (type: string) => {
        switch (type) {
            case 'upload': return "bg-blue-50";
            case 'analysis': return "bg-emerald-50";
            case 'risk': return "bg-amber-50";
            default: return "bg-slate-50";
        }
    }

    return (
        <div className="flex flex-col">
            {data.map((item, idx) => (
                <div key={item.id} className={cn(
                    "flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0",
                )}>
                    <div className={cn("h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0", getBgColor(item.type))}>
                        {getIcon(item.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                            {item.action}
                        </p>
                        <p className="text-xs text-slate-500 font-medium truncate">
                            {item.target}
                        </p>
                    </div>
                    <div className="text-xs font-bold text-slate-400 whitespace-nowrap">
                        {item.time}
                    </div>
                </div>
            ))}
        </div>
    )
}
