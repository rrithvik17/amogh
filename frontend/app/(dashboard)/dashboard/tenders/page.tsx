"use client"

import * as React from "react"
import Link from "next/link"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Search,
    Plus,
    FileText,
    Calendar,
    ArrowUpRight,
    FolderOpen
} from "lucide-react"

// Mock Data - Set to empty array to test/show empty state if needed, or keep populated. 
// For this file update, I will keep the mock data but ADD the empty state logic.
const tenders = [
    {
        id: "T-2024-001",
        title: "Smart City Traffic Management System",
        client: "Dept of Transportation",
        deadline: "2024-03-15",
        value: "$2.5M",
        status: "Analyzed",
        score: 94
    },
    {
        id: "T-2024-002",
        title: "Hospital Network Infrastructure Upgrade",
        client: "National Health Service",
        deadline: "2024-04-01",
        value: "$1.2M",
        status: "Analyzing",
        score: 0
    },
    {
        id: "T-2024-003",
        title: "Cybersecurity Audit Services",
        client: "Finance Corp",
        deadline: "2024-03-20",
        value: "$500k",
        status: "High Risk",
        score: 45
    },
    {
        id: "T-2024-004",
        title: "Cloud Migration Strategy",
        client: "EduTech Solutions",
        deadline: "2024-05-10",
        value: "$850k",
        status: "Uploaded",
        score: 0
    }
]

export default function TendersPage() {
    // Logic to handle empty state
    const hasTenders = tenders && tenders.length > 0;

    return (
        <div className="space-y-8 max-w-[1600px] mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Tenders</h1>
                    <p className="text-slate-500 font-medium">Manage and analyze your active proposals.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 font-bold h-11 px-6 rounded-xl gap-2" asChild>
                    <Link href="/dashboard/tenders/upload">
                        <Plus className="h-5 w-5" />
                        Upload Tender
                    </Link>
                </Button>
            </div>

            {/* Filters (Only show if there are tenders) */}
            {hasTenders && (
                <div className="flex gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search tenders..."
                            className="pl-10 h-11 bg-white border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20"
                        />
                    </div>
                </div>
            )}

            {/* Table or Empty State */}
            {!hasTenders ? (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
                    <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center mb-6">
                        <FolderOpen className="h-10 w-10 text-slate-300" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No tenders uploaded yet</h3>
                    <p className="text-slate-500 text-center max-w-sm mb-8">
                        Upload your first tender document to start the autonomous analysis process.
                    </p>
                    <Button variant="outline" className="h-11 border-slate-200 text-slate-700 hover:bg-slate-50 font-bold" asChild>
                        <Link href="/dashboard/tenders/upload">
                            Upload Document
                        </Link>
                    </Button>
                </div>
            ) : (
                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                    <Table>
                        <TableHeader className="bg-slate-50 border-b border-slate-200">
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="py-4 pl-6 text-xs font-black text-slate-500 uppercase tracking-widest">Tender Details</TableHead>
                                <TableHead className="py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Client</TableHead>
                                <TableHead className="py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Deadline</TableHead>
                                <TableHead className="py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Value</TableHead>
                                <TableHead className="py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Status</TableHead>
                                <TableHead className="py-4 text-xs font-black text-slate-500 uppercase tracking-widest text-right pr-6">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tenders.map((tender) => (
                                <TableRow key={tender.id} className="group hover:bg-[#F1F5F9] transition-colors border-b border-slate-100 last:border-0">
                                    <TableCell className="pl-6 py-5">
                                        <div className="flex items-start gap-4">
                                            <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100 mt-1">
                                                <FileText className="h-5 w-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                                                    {tender.title}
                                                </div>
                                                <div className="text-xs text-slate-500 font-medium mt-0.5">
                                                    ID: {tender.id}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium text-slate-700">{tender.client}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2 text-slate-600 font-medium text-sm">
                                            <Calendar className="h-4 w-4 text-slate-400" />
                                            {tender.deadline}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-bold text-slate-900">{tender.value}</TableCell>
                                    <TableCell>
                                        {tender.status === 'Analyzed' && (
                                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-none shadow-none font-bold">
                                                Analyzed
                                            </Badge>
                                        )}
                                        {tender.status === 'Analyzing' && (
                                            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none shadow-none font-bold animate-pulse">
                                                Analyzing
                                            </Badge>
                                        )}
                                        {tender.status === 'High Risk' && (
                                            <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-none shadow-none font-bold">
                                                High Risk
                                            </Badge>
                                        )}
                                        {tender.status === 'Uploaded' && (
                                            <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-200 border-none shadow-none font-bold">
                                                Uploaded
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right pr-6">
                                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg" asChild>
                                            <Link href={`/dashboard/tenders/${tender.id}`}>
                                                <ArrowUpRight className="h-5 w-5" />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    )
}
