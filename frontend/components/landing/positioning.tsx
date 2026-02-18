import { Shield, Users, FileText, Cloud } from "lucide-react"

export function Positioning() {
    return (
        <section className="border-y border-border bg-card/50 backdrop-blur-sm">
            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
                    <div className="flex items-center justify-center gap-3 py-6 px-4">
                        <Shield className="h-5 w-5 text-primary/80" />
                        <span className="text-sm font-medium">Multi-Tenant Architecture</span>
                    </div>
                    <div className="flex items-center justify-center gap-3 py-6 px-4">
                        <Users className="h-5 w-5 text-primary/80" />
                        <span className="text-sm font-medium">Role-Based Access</span>
                    </div>
                    <div className="flex items-center justify-center gap-3 py-6 px-4">
                        <FileText className="h-5 w-5 text-primary/80" />
                        <span className="text-sm font-medium">Full Audit Logging</span>
                    </div>
                    <div className="flex items-center justify-center gap-3 py-6 px-4">
                        <Cloud className="h-5 w-5 text-primary/80" />
                        <span className="text-sm font-medium">Cloud & On-Prem</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
