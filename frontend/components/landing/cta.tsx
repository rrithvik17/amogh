import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Cta() {
    return (
        <section className="py-32 border-y border-border relative overflow-hidden">
            {/* Subtle Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/30 -z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50 -z-10" />

            <div className="container text-center relative z-10">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 max-w-3xl mx-auto text-foreground">
                    Transform Tender Evaluation Into an <span className="text-primary">Intelligent Workflow</span>
                </h2>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                    Join enterprise teams cutting proposal time by 60% while increasing compliance and win rates.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="px-8 shadow-lg shadow-primary/20 hover:shadow-primary/30" asChild>
                        <Link href="/register">Request Enterprise Demo</Link>
                    </Button>
                    <Button size="lg" variant="outline" className="px-8" asChild>
                        <Link href="/login">
                            Login to Platform <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
