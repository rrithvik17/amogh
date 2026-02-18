import { Shield, Lock, UserCheck, Key, ClipboardCheck, Globe } from "lucide-react"

const features = [
    { icon: Key, title: "JWT Authentication", desc: "Secure session management" },
    { icon: UserCheck, title: "RBAC", desc: "Granular role-based access" },
    { icon: Shield, title: "Tenant Isolation", desc: "Data segregation at rest" },
    { icon: Lock, title: "Encryption", desc: "AES-256 for all data" },
    { icon: ClipboardCheck, title: "Audit Logs", desc: "Comprehensive trail" },
    { icon: Globe, title: "GDPR / SOC 2", desc: "Compliance ready" },
]

export function Security() {
    return (
        <section className="py-32" id="security">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                        Enterprise-Grade Security & Compliance
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-section-alt border border-transparent hover:border-border transition-colors">
                            <div className="p-2 bg-background rounded-md shadow-sm">
                                <feature.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-1">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
