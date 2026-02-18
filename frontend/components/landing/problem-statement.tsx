"use client"

import { CheckCircle2, FileText, AlertTriangle, Scan, Search, Database } from "lucide-react"
import { motion } from "framer-motion"

export function ProblemStatement() {
    return (
        <section id="problem" className="py-24 lg:py-40 overflow-hidden bg-background relative">
            <div className="container relative z-10">
                <div className="grid gap-20 lg:grid-cols-2 items-center">
                    <div className="flex flex-col gap-10">
                        <div className="space-y-6">
                            <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-foreground leading-[1.1]">
                                Why TenderTitan?
                            </h2>
                            <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-xl">
                                Tender evaluation is complex and slow when done manually. Traditional processes rely on spreadsheets and human review — leading to errors and missed clauses.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="h-px w-8 bg-primary/40" />
                                <h3 className="text-xs font-black text-primary uppercase tracking-[0.3em]">
                                    Automation with AI
                                </h3>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-y-6 gap-x-12">
                                {[
                                    "Faster extraction",
                                    "Accurate matching",
                                    "Evidence scoring",
                                    "Draft generation"
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="h-6 w-6 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 group-hover:bg-green-500/20 transition-colors">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                                        </div>
                                        <span className="text-[15px] font-bold text-foreground">{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="relative h-[500px] flex items-center justify-center lg:justify-end">
                        {/* AI Scanning Visualization */}
                        <div className="relative w-full max-w-[420px] aspect-square">
                            {/* Central Glow */}
                            <div className="absolute inset-0 bg-blue-500/5 blur-[100px] rounded-full" />

                            {/* Main Analysis Card */}
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                className="absolute inset-4 bg-white rounded-3xl border border-slate-200/60 shadow-2xl flex flex-col overflow-hidden"
                            >
                                {/* Header */}
                                <div className="h-14 border-b border-slate-100 flex items-center justify-between px-6 bg-slate-50/50">
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-2 rounded-full bg-red-400" />
                                        <div className="h-2 w-2 rounded-full bg-amber-400" />
                                        <div className="h-2 w-2 rounded-full bg-green-400" />
                                    </div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Analysis Protocol</div>
                                </div>

                                {/* Content Area */}
                                <div className="flex-1 p-8 relative">
                                    {/* Scanning Beam */}
                                    <motion.div
                                        animate={{ top: ["10%", "90%", "10%"] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                        className="absolute left-0 right-0 h-px bg-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10"
                                    />

                                    <div className="space-y-6">
                                        {/* Extracted Item 1 */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.5 }}
                                            className="flex gap-4 p-4 rounded-xl bg-slate-50/50 border border-slate-100 items-start"
                                        >
                                            <div className="h-8 w-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                                <Scan className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <div className="h-2 w-24 bg-slate-200 rounded-full mb-2" />
                                                <div className="h-1.5 w-40 bg-slate-100 rounded-full" />
                                            </div>
                                            <div className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">98%</div>
                                        </motion.div>
                                        {/* Extracted Item 2 */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.8 }}
                                            className="flex gap-4 p-4 rounded-xl bg-slate-50/50 border border-slate-100 items-start"
                                        >
                                            <div className="h-8 w-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                                                <Database className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <div className="h-2 w-20 bg-slate-200 rounded-full mb-2" />
                                                <div className="h-1.5 w-32 bg-slate-100 rounded-full" />
                                            </div>
                                            <div className="ml-auto text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">Mapping</div>
                                        </motion.div>

                                        {/* Floating Elements */}
                                        <motion.div
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                            className="absolute right-0 bottom-8 p-3 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center gap-3"
                                        >
                                            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-xs font-bold text-slate-700">Patterns Detected</span>
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
