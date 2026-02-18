"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { TrendingUp, Users, FileText, Zap, ArrowRight, ShieldCheck, Sparkles, Activity, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ComplianceTrendChart } from "@/components/charts/compliance-trend"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { cn } from "@/lib/utils"

export default function DashboardPage() {
    return (
        <div className="max-w-[1600px] mx-auto space-y-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">
                        Dashboard
                    </h1>
                    <p className="text-slate-500 font-medium">
                        Overview of your tender analysis performance.
                    </p>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">System Online</span>
                </div>
            </div>

            {/* Redesigned KPIs */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[
                    { title: "Active Tenders", value: "12", icon: FileText, color: "text-blue-600", bg: "bg-blue-50", trend: "+2 this week" },
                    { title: "Analyzed Tenders", value: "8", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", trend: "100% complete" },
                    { title: "Avg Compliance", value: "94%", icon: ShieldCheck, color: "text-indigo-600", bg: "bg-indigo-50", trend: "+4.1% vs avg" },
                    { title: "High Risk Tenders", value: "2", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50", trend: "Action Required" },
                ].map((stat, idx) => (
                    <Card key={idx} className="border border-slate-200 shadow-sm hover:shadow-md rounded-xl bg-white transition-all duration-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center", stat.bg)}>
                                    <stat.icon className={cn("h-5 w-5", stat.color)} />
                                </div>
                                <span className={cn("text-[11px] font-bold px-2 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-100")}>
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="space-y-1">
                                <span className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</span>
                                <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts & Activity */}
            <div className="grid gap-6 lg:grid-cols-7">
                <Card className="lg:col-span-4 border border-slate-200 shadow-sm rounded-xl bg-white">
                    <CardHeader className="pb-2 border-b border-slate-100">
                        <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Activity className="h-5 w-5 text-blue-600" />
                            Compliance Trend
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                        {/* Compliance Trend Chart with Dummy Data */}
                        <div className="h-[300px] w-full">
                            <ComplianceTrendChart data={[
                                { month: "Jan", score: 65 },
                                { month: "Feb", score: 72 },
                                { month: "Mar", score: 68 },
                                { month: "Apr", score: 85 },
                                { month: "May", score: 82 },
                                { month: "Jun", score: 94 },
                            ]} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-3 border border-slate-200 shadow-sm rounded-xl bg-white flex flex-col">
                    <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-100">
                        <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Users className="h-5 w-5 text-blue-600" />
                            Recent Activity
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="h-8 text-xs font-bold uppercase text-slate-500 hover:text-blue-600">
                            View All
                        </Button>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-auto p-0">
                        <RecentActivity data={[
                            { id: "1", action: "Upload", target: "Smart City RFP", time: "2m ago", status: "Analyzing", type: "upload" },
                            { id: "2", action: "Risk Alert", target: "Hospital Infra", time: "15m ago", status: "High Risk", type: "risk" },
                            { id: "3", action: "Analysis", target: "FinTech Audit", time: "1h ago", status: "Analyzed", type: "analysis" },
                            { id: "4", action: "Bid Draft", target: "Cloud Migration", time: "3h ago", status: "generated", type: "bid" },
                            { id: "5", action: "Upload", target: "Transport Network", time: "5h ago", status: "Uploaded", type: "upload" },
                        ]} />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
