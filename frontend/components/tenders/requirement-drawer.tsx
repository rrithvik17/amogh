"use client"

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { TenderRequirement } from "@/types"

interface RequirementDrawerProps {
    requirement: TenderRequirement | null
    open: boolean
    onClose: () => void
}

export function RequirementDrawer({ requirement, open, onClose }: RequirementDrawerProps) {
    if (!requirement) return null

    return (
        <Sheet open={open} onOpenChange={onClose}>
            <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
                <SheetHeader className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{requirement.category}</Badge>
                        <Badge variant={
                            requirement.status === 'Matched' ? 'default' :
                                requirement.status === 'Risk' ? 'destructive' : 'secondary'
                        }>
                            {requirement.status}
                        </Badge>
                    </div>
                    <SheetTitle className="text-lg">Requirement Detail</SheetTitle>
                    <SheetDescription>
                        Full text and analysis of the extracted requirement.
                    </SheetDescription>
                </SheetHeader>

                <div className="space-y-6">
                    <div>
                        <h4 className="text-sm font-medium mb-2">Requirement Text</h4>
                        <div className="p-3 bg-muted/50 rounded-lg text-sm border">
                            {requirement.text}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium mb-2">AI Explanation</h4>
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-100 rounded-lg text-sm border border-blue-200 dark:border-blue-800">
                            {requirement.explanation || "No explanation provided."}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium mb-2">Evidence Chain</h4>
                        <div className="p-3 bg-muted rounded-lg text-sm italic border-l-4 border-primary/50">
                            "{requirement.evidence || "No direct quote found."}"
                        </div>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label>Manual Override</Label>
                            <p className="text-xs text-muted-foreground">Mark as complied manually</p>
                        </div>
                        <Switch />
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}
