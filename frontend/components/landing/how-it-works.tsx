"use client"

import { Upload, ScanSearch, Scale, ShieldCheck, FileEdit } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
    {
        icon: Upload,
        title: "Upload Tender Document",
        subtitle: "PDF/Docx Ingestion",
    },
    {
        icon: ScanSearch,
        title: "AI Requirement Extraction",
        subtitle: "Requirement Parsing",
    },
    {
        icon: Scale,
        title: "Capability Matching",
        subtitle: "Evidence Scoring",
    },
    {
        icon: ShieldCheck,
        title: "Risk & Compliance Scoring",
        subtitle: "Compliance Check",
    },
    {
        icon: FileEdit,
        title: "Intelligent Bid Generation",
        subtitle: "Draft Proposal",
    },
]

export function HowItWorks() {
    return (
        <section id="process" className="py-32 lg:py-48 bg-background relative overflow-hidden">
            {/* Background Decorative Elements */}


            <div className="container relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-28 space-y-6">
                    <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-900 leading-tight">
                        From Chaos to Compliance
                    </h2>
                    <p className="text-xl text-slate-700 font-semibold leading-relaxed">
                        An autonomous workflow that turns complex, unstructured RFPs <br className="hidden md:block" /> into structured, winning enterprise bids.
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting Line - Animated Gradient */}
                    <div className="absolute top-[60px] left-[10%] right-[10%] h-[1px] hidden lg:block overflow-hidden rounded-full">
                        <motion.div
                            initial={{ x: "-100%" }}
                            whileInView={{ x: "100%" }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="w-full h-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
                        />
                        <div className="absolute inset-0 bg-slate-200/50" />
                    </div>

                    <div className="grid gap-8 lg:grid-cols-5 relative">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: index * 0.15 }}
                                className="flex flex-col items-center group relative"
                            >
                                {/* Step Number Badge - Changed to Blue */}
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 h-8 w-8 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-500">
                                    {index + 1}
                                </div>

                                {/* Icon Card - Changed to Light */}
                                <div className="relative mb-8 perspective-1000">
                                    <motion.div
                                        whileHover={{ rotateY: 15, rotateX: -10, y: -5 }}
                                        className="h-28 w-28 rounded-[2rem] bg-white border border-slate-200 flex items-center justify-center shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] group-hover:border-primary/40 group-hover:shadow-primary/10 transition-all duration-500 preserve-3d"
                                    >
                                        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <step.icon className="h-10 w-10 text-slate-600 group-hover:text-primary transition-all duration-500 transform group-hover:translate-z-10" />
                                    </motion.div>
                                </div>

                                <div className="text-center space-y-2">
                                    <h3 className="text-[17px] font-black tracking-tight text-slate-900 leading-snug">
                                        {step.title}
                                    </h3>
                                    <p className="text-[11px] text-primary font-black uppercase tracking-[0.25em] opacity-80 group-hover:opacity-100 transition-opacity">
                                        {step.subtitle}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
