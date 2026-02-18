"use client"

import { ArrowRight, CheckCircle2, FileText } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32 bg-background">
            {/* Background Glow - Subtle & Clean */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none -z-10" />

            <div className="container relative z-10 px-4 md:px-6">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="space-y-6"
                    >
                        <Badge variant="outline" className="px-4 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                            Enterprise Ready v2.0
                        </Badge>
                        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl xl:text-8xl/none text-foreground drop-shadow-sm">
                            Win More Tenders <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">With Autonomous AI</span>
                        </h1>
                        <p className="max-w-[800px] mx-auto text-xl text-muted-foreground sm:text-2xl font-medium leading-relaxed">
                            The intelligent workspace for proposal teams. <br className="hidden md:block" />
                            Automate extraction, matching, and drafting with enterprise-grade precision.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
                    >
                        <Button size="lg" className="h-14 px-10 text-base font-bold shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all rounded-2xl bg-primary hover:bg-primary/90 text-white gap-2" asChild>
                            <Link href="/register">
                                Request Access <ArrowRight className="h-5 w-5" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="h-14 px-10 text-base font-bold border-border shadow-sm hover:shadow-md hover:bg-white hover:text-primary transition-all rounded-2xl bg-white text-foreground" asChild>
                            <Link href="/login">
                                Platform Login
                            </Link>
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Background Grid Decoration - Extremely Subtle */}
            <div className="absolute inset-0 -z-20 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </section>
    )
}
