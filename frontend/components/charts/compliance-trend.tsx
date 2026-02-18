"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Area, AreaChart } from "recharts"
import { BarChart3 } from "lucide-react"

interface ComplianceTrendChartProps {
    data?: { month: string; score: number }[];
}

export function ComplianceTrendChart({ data }: ComplianceTrendChartProps) {
    // If no data or empty array, show Empty State
    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full py-10 space-y-4 text-center">
                <div className="h-16 w-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-2">
                    <BarChart3 className="h-8 w-8 text-slate-300" />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-900">No compliance data available yet.</p>
                    <p className="text-xs text-slate-500 font-medium max-w-[240px] mx-auto">
                        Upload and analyze a tender to view performance trends over time.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full h-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis
                        dataKey="month"
                        stroke="#94A3B8"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        dy={10}
                        fontWeight={500}
                    />
                    <YAxis
                        stroke="#94A3B8"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}%`}
                        domain={[0, 100]}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#fff',
                            borderRadius: '12px',
                            border: '1px solid #E2E8F0',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                        itemStyle={{ color: '#0F172A', fontWeight: 'bold', fontSize: '12px' }}
                        labelStyle={{ color: '#64748B', marginBottom: '4px', fontSize: '11px' }}
                        cursor={{ stroke: '#2563EB', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#2563EB"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorScore)"
                        activeDot={{ r: 6, strokeWidth: 0, fill: '#2563EB' }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}
