"use client"

import { motion } from "framer-motion"

const metrics = [
    {
        value: "60%",
        label: "Faster Evaluation",
        description: "Reduce manual clause review time using AI extraction."
    },
    {
        value: "100%",
        label: "Clause Traceability",
        description: "Every requirement backed by structured evidence chains."
    },
    {
        value: "35%",
        label: "Risk Reduction",
        description: "Identify compliance gaps before submission."
    },
    {
        value: "3x",
        label: "Bid Prep Efficiency",
        description: "Generate structured documentation instantly."
    }
]

export function ImpactMetrics() {
    return (
        <section id="impact" className="py-24 bg-background relative overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl font-black tracking-tight sm:text-4xl text-slate-900">
                        Measurable Impact on Tender Evaluation
                    </h2>
                    <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
                        Designed to improve efficiency, compliance confidence, and bid readiness.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -4 }}
                            className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-md flex flex-col items-center text-center group"
                        >
                            <span className="text-5xl font-black text-blue-600 mb-4 tracking-tight">
                                {metric.value}
                            </span>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                {metric.label}
                            </h3>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">
                                {metric.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
