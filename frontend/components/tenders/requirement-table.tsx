"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { TenderRequirement } from "@/types"
import { cn } from "@/lib/utils"

interface RequirementTableProps {
    requirements: TenderRequirement[]
    onSelect: (req: TenderRequirement) => void
}

export function RequirementTable({ requirements, onSelect }: RequirementTableProps) {
    if (requirements.length === 0) {
        return <div className="p-8 text-center text-muted-foreground">No requirements extracted yet.</div>
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[50%]">Requirement Text</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Match</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {requirements.map((req) => (
                    <TableRow
                        key={req.id}
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => onSelect(req)}
                    >
                        <TableCell className="font-medium">
                            <div className="line-clamp-2" title={req.text}>
                                {req.text}
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant="outline">{req.category}</Badge>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-16 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className={cn("h-full",
                                            req.match_score > 80 ? "bg-green-500" :
                                                req.match_score > 50 ? "bg-yellow-500" : "bg-red-500"
                                        )}
                                        style={{ width: `${req.match_score}%` }}
                                    />
                                </div>
                                <span className="text-xs text-muted-foreground">{req.match_score}%</span>
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant={
                                req.status === 'Matched' ? 'default' :
                                    req.status === 'Risk' ? 'destructive' : 'secondary'
                            }>
                                {req.status}
                            </Badge>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
