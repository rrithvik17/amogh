"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Building2, Mail, Globe, MapPin, ShieldCheck, Save } from "lucide-react"
import { toast } from "sonner"

export default function ProfilePage() {
    const [saving, setSaving] = React.useState(false)

    const handleSave = async () => {
        setSaving(true)
        await new Promise(resolve => setTimeout(resolve, 1000))
        setSaving(false)
        toast.success("Company profile updated successfully.")
    }

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-10">
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Company Profile</h1>
                    <p className="text-muted-foreground font-medium">Manage your organization&apos;s institutional knowledge and default settings.</p>
                </div>
                <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="h-11 px-8 rounded-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 gap-2"
                >
                    <Save className="h-4 w-4" />
                    {saving ? "Saving..." : "Save Changes"}
                </Button>
            </div>

            <div className="grid gap-8">
                <Card className="border-none shadow-sm rounded-3xl bg-card p-8">
                    <CardHeader className="px-0 pt-0">
                        <CardTitle className="text-lg font-black text-foreground flex items-center gap-2">
                            <Building2 className="h-5 w-5 text-primary" />
                            General Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-0 space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Company Name</Label>
                                <Input defaultValue="TenderTitan Enterprise" className="h-12 rounded-xl bg-muted/30 border-border" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Industry</Label>
                                <Input defaultValue="Software & IT Services" className="h-12 rounded-xl bg-muted/30 border-border" />
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Website</Label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input defaultValue="https://tendertitan.io" className="h-12 pl-10 rounded-xl bg-muted/30 border-border" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">HQ Location</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input defaultValue="Silicon Valley, CA" className="h-12 pl-10 rounded-xl bg-muted/30 border-border" />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm rounded-3xl bg-card p-8">
                    <CardHeader className="px-0 pt-0">
                        <CardTitle className="text-lg font-black text-foreground flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            Compliance Defaults
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-0 space-y-6">
                        <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                            These settings define the baseline for AI-driven requirement mapping and risk assessment.
                        </p>
                        <div className="space-y-4">
                            {[
                                { label: "Standard ISO Compliance", desc: "Automate mapping against ISO 27001 and 9001 standards." },
                                { label: "Risk Tolerance Level", desc: "Set to 'Low' for strict enterprise procurement audits." },
                                { label: "Knowledge Base Priority", desc: "Prefer institutional case studies from the last 24 months." },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border transition-colors hover:border-primary/20 hover:bg-card group">
                                    <div>
                                        <h4 className="text-sm font-bold text-foreground">{item.label}</h4>
                                        <p className="text-xs text-muted-foreground font-medium">{item.desc}</p>
                                    </div>
                                    <div className="h-6 w-10 bg-muted rounded-full cursor-pointer relative transition-colors group-hover:bg-primary/40">
                                        <div className="absolute right-1 top-1 h-4 w-4 bg-background rounded-full shadow-sm" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
