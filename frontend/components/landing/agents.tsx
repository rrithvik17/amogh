"use client"

import { Brain, Search, Scale, FileEdit } from "lucide-react"
import { motion } from "framer-motion"

const agents = [
    {
        name: "Extraction Agent",
        role: "Reads & Structures",
        icon: Search,
        description: "Parses unstructured PDFs into structured requirement maps."
    },
    {
        name: "Matching Agent",
        role: "Finds Evidence",
        icon: Scale,
        description: "Retrieves relevant case studies and answers from knowledge base."
    },
    {
        name: "Reasoning Agent",
        role: "Evaluates Fit",
        icon: Brain,
        description: "Scores requirements against capabilities with detailed rationale."
    },
    {
        name: "Generation Agent",
        role: "Drafts Content",
        icon: FileEdit,
        description: "Writes professional responses aligned with proposal themes."
    }
]

export function Agents() {
    return (
        <section id="agents" className="py-32 lg:py-48 bg-section-alt text-foreground rounded-[3rem] mx-4 my-8 md:mx-8 lg:mx-12 overflow-hidden relative">
            {/* Subtle Gradient Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-section-alt to-section-alt opacity-50 pointer-events-none" />

            <div className="container relative z-10 px-8">
                <div className="flex flex-col items-center text-center mb-28 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="px-5 py-2 rounded-full bg-white border border-border shadow-sm text-[11px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-2.5"
                    >
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </div>
                        Autonomous Coordination
                    </motion.div>
                    <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-4xl leading-[1.1] text-foreground">
                        Autonomous AI Agents <br /> Working in Coordination
                    </h2>
                    <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto leading-relaxed">
                        Independent intelligent agents collaborate to extract, reason, match, and generate with full transparency and human oversight.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-4 relative perspective-1000">
                    {agents.map((agent, index) => (
                        <div key={index} className="relative group preserve-3d">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
                                className="relative h-full bg-card border border-border/50 rounded-[2.5rem] p-10 flex flex-col items-center text-center shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/20 transition-all duration-500 preserve-3d"
                            >
                                <div className="h-16 w-16 rounded-[1.25rem] bg-section-alt border border-border flex items-center justify-center mb-8 group-hover:bg-primary/5 group-hover:border-primary/20 transition-all duration-500">
                                    <agent.icon className="h-8 w-8 text-primary/80 group-hover:text-primary transition-all duration-500 transform group-hover:scale-110" />
                                </div>
                                <h3 className="text-2xl font-semibold text-foreground mb-3 tracking-tight">{agent.name}</h3>
                                <p className="text-sm text-primary font-bold uppercase tracking-wider mb-4">{agent.role}</p>
                                <p className="text-[15px] text-muted-foreground font-medium leading-[1.6]">
                                    {agent.description}
                                </p>
                            </motion.div>

                            {/* Connecting Visual - Line between cards */}
                            {index < agents.length - 1 && (
                                <div className="absolute top-1/2 -right-4 -translate-y-1/2 hidden lg:block z-0">
                                    <div className="w-8 h-px bg-gradient-to-r from-border via-border/50 to-transparent" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-24 flex flex-wrap justify-center gap-12 text-xs font-black text-muted-foreground uppercase tracking-[0.4em]">
                    <div className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                        <span>Explainable AI</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                        <span>Human Oversight</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                        <span>Evidence-Backed</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
