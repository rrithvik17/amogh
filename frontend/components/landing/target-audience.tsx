"use client"

import { motion } from "framer-motion"
import { Building2, Server, HardHat, Landmark } from "lucide-react"

const audiences = [
    {
        icon: HardHat,
        title: "Infrastructure & EPC Firms",
        description: "Manage high-value public infrastructure tenders efficiently."
    },
    {
        icon: Server,
        title: "IT & Tech Providers",
        description: "Automate RFP analysis and compliance documentation."
    },
    {
        icon: Building2,
        title: "Construction Enterprises",
        description: "Track financial, legal, and technical eligibility criteria."
    },
    {
        icon: Landmark,
        title: "Government Contractors",
        description: "Improve audit readiness and risk visibility."
    }
]

export function TargetAudience() {
    return (
        <section id="audience" className="py-24 bg-background relative border-t border-slate-200/60">
            <div className="container px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl font-black tracking-tight sm:text-4xl text-slate-900">
                        Designed For Modern Procurement Teams
                    </h2>
                    <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
                        TenderTitan supports organizations handling complex bidding and compliance workflows.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {audiences.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                            className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md transition-all duration-300 flex flex-col items-start text-left group"
                        >
                            <div className="h-12 w-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                <item.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
