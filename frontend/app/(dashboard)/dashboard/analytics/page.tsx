"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, ShieldAlert, Zap, Calendar } from "lucide-react"
import { ComplianceTrendChart } from "@/components/charts/compliance-trend"
import {
    Bar,
    BarChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts"

const requirementData = [
    { name: "Technical", value: 150 },
    { name: "Financial", value: 85 },
    { name: "Legal", value: 70 },
]

const trendData = [
    { month: "Jan", score: 78 },
    { month: "Feb", score: 82 },
    { month: "Mar", score: 85 },
    { month: "Apr", score: 84 },
    { month: "May", score: 89 },
    { month: "Jun", score: 87 },
]

export default function AnalyticsPage() {
    return (
        <div className="p-8 space-y-10">
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Performance Analytics</h1>
                    <p className="text-muted-foreground font-medium">Aggregated insights across the entire tender evaluation lifecycle.</p>
                </div>
                <div className="flex items-center gap-3 bg-card px-5 py-2.5 rounded-2xl shadow-sm border border-border">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs font-black text-foreground uppercase">Global Aggregate: 2024</span>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
                {[
                    { title: "WIN PROBABILITY", value: "68.2%", trend: "+4.1% VS L30D", icon: TrendingUp, color: "text-blue-600" },
                    { title: "EFFICIENCY GAIN", value: "450h", trend: "+120h VS L30D", icon: Zap, color: "text-green-600" },
                    { title: "COMPLIANCE RISK", value: "Low", trend: "-12% VS L30D", icon: ShieldAlert, color: "text-amber-600" },
                    { title: "MANUAL EFFORT", value: "-85%", trend: "Dynamic VS L30D", icon: Users, color: "text-red-600" },
                ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-2xl bg-card">
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.title}</p>
                                <div className="space-y-1">
                                    <p className={`text-2xl font-black text-foreground`}>{stat.value}</p>
                                    <p className="text-[9px] font-black text-green-500 uppercase flex items-center gap-1">
                                        <TrendingUp className="h-2 w-2" />
                                        {stat.trend}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
                <Card className="lg:col-span-7 border-none shadow-sm rounded-3xl bg-card p-8">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <TrendingUp className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-base font-black text-foreground">Compliance Evolution</h3>
                                <p className="text-xs text-muted-foreground font-medium">Historical matching accuracy vs industry baseline.</p>
                            </div>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ComplianceTrendChart data={trendData} />
                    </div>
                </Card>

                <Card className="lg:col-span-5 border-none shadow-sm rounded-3xl bg-card p-8">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Zap className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-base font-black text-foreground">Requirement Load</h3>
                                <p className="text-xs text-muted-foreground font-medium">Distribution of requirements extracted by enterprise agents.</p>
                            </div>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={requirementData}>
                                <XAxis
                                    dataKey="name"
                                    stroke="currentColor"
                                    className="text-muted-foreground"
                                    fontSize={10}
                                    fontWeight={800}
                                    axisLine={false}
                                    tickLine={false}
                                    dy={10}
                                />
                                <YAxis hide />
                                <Tooltip
                                    cursor={{ fill: 'hsl(var(--muted)/0.3)' }}
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="bg-card p-3 rounded-xl shadow-xl border border-border">
                                                    <p className="text-xs font-black text-foreground uppercase mb-1">{payload[0].name}</p>
                                                    <p className="text-sm font-black text-primary">{payload[0].value} Requirements</p>
                                                </div>
                                            )
                                        }
                                        return null
                                    }}
                                />
                                <Bar
                                    dataKey="value"
                                    fill="hsl(var(--primary))"
                                    radius={[8, 8, 8, 8]}
                                    barSize={32}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    )
}
