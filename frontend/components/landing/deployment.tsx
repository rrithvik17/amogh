"use client"

import { Cloud, Server, Check } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Deployment() {
    return (
        <section className="py-32 bg-section-alt" id="deployment">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Flexible Deployment Options
                    </h2>
                    <p className="text-lg text-muted-foreground mt-4">
                        Deploy on our secure cloud or entirely within your air-gapped infrastructure.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
                    {/* Cloud Panel */}
                    <motion.div
                        whileHover={{ y: -8 }}
                        className="group relative bg-background border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                    >
                        <div className="absolute top-6 right-6">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">Enterprise Ready</Badge>
                        </div>
                        <div className="mb-6 h-14 w-14 rounded-xl bg-blue-500/10 flex items-center justify-center">
                            <Cloud className="h-7 w-7 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Cloud Deployment</h3>
                        <p className="text-muted-foreground mb-8">Fully managed, auto-scaling SaaS on AWS.</p>

                        <ul className="space-y-4 mb-8">
                            {[
                                "AWS ECS & Fargate Scaling",
                                "RDS (PostgreSQL) Managed DB",
                                "S3 Secure Document Storage",
                                "SOC 2 Type II Compliant"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <Check className="h-4 w-4 text-green-500" />
                                    <span className="text-sm font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <Button className="w-full" variant="outline">Learn about Cloud</Button>
                    </motion.div>

                    {/* On-Prem Panel */}
                    <motion.div
                        whileHover={{ y: -8 }}
                        className="group relative bg-background border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                    >
                        <div className="absolute top-6 right-6">
                            <Badge variant="outline" className="border-zinc-500/30 text-zinc-600 dark:text-zinc-400">Full Data Sovereignty</Badge>
                        </div>
                        <div className="mb-6 h-14 w-14 rounded-xl bg-purple-500/10 flex items-center justify-center">
                            <Server className="h-7 w-7 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">On-Premises</h3>
                        <p className="text-muted-foreground mb-8">Run locally via Docker for complete control.</p>

                        <ul className="space-y-4 mb-8">
                            {[
                                "Docker Compose / Kubernetes",
                                "Local PostgreSQL & Redis",
                                "Local Vector DB (Chroma/Weaviate)",
                                "Zero External Data Egress"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <Check className="h-4 w-4 text-green-500" />
                                    <span className="text-sm font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <Button className="w-full" variant="outline">View Self-Hosted Docs</Button>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
