"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CheckCircle2, AlertTriangle, TrendingUp, Eye, History as HistoryIcon } from "lucide-react"

export default function AnalysisHistoryPage() {
    return (
        <div className="p-8 space-y-10">
            <div className="space-y-2">
                <h1 className="text-3xl font-black tracking-tight text-foreground">Analysis History</h1>
                <p className="text-muted-foreground font-medium">Review and audit past tender evaluations and compliance footprints.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {[
                    { title: "TOTAL EVALUATED", value: "1", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-50" },
                    { title: "HIGH RISK FLAGS", value: "4", icon: AlertTriangle, color: "text-red-500", bg: "bg-red-50" },
                    { title: "AVG COMPLIANCE", value: "88.4%", icon: TrendingUp, color: "text-blue-500", bg: "bg-blue-50" },
                ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-2xl bg-card">
                        <CardContent className="p-6 flex items-center gap-6">
                            <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center">
                                <stat.icon className={cn("h-6 w-6", stat.color)} />
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.title}</p>
                                <p className="text-2xl font-black text-foreground">{stat.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="border-none shadow-sm rounded-3xl bg-card overflow-hidden">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader className="bg-muted/30">
                            <TableRow className="hover:bg-transparent border-border">
                                <TableHead className="text-[9px] font-black text-muted-foreground uppercase tracking-widest h-12">Tender Name</TableHead>
                                <TableHead className="text-[9px] font-black text-muted-foreground uppercase tracking-widest h-12">Compliance Score</TableHead>
                                <TableHead className="text-[9px] font-black text-muted-foreground uppercase tracking-widest h-12">Risk Level</TableHead>
                                <TableHead className="text-[9px] font-black text-muted-foreground uppercase tracking-widest h-12">Evaluation Date</TableHead>
                                <TableHead className="text-[9px] font-black text-muted-foreground uppercase tracking-widest h-12 text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow className="border-border hover:bg-muted/50 transition-colors group">
                                <TableCell className="py-6">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center">
                                            <HistoryIcon className="h-4 w-4 text-muted-foreground" />
                                        </div>
                                        <span className="font-bold text-foreground">Smart City RFP #4492</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <span className="font-black text-foreground text-xs">92%</span>
                                        <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                                            <div className="h-full bg-primary" style={{ width: "92%" }} />
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-none font-black text-[9px] px-2.5">
                                        LOW RISK
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 text-muted-foreground font-bold text-[11px]">
                                        <CheckCircle2 className="h-3 w-3" />
                                        2024-02-10
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary">
                                        <Eye className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </Card>
        </div>
    )
}
