"use client"

import { ScanSearch, Scale, FileText, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"

const capabilities = [
  {
    title: "Intelligent Requirement Extraction",
    description: "Automated classification of mandatory, financial, technical, and legal clauses from complex tender documents.",
    icon: ScanSearch,
  },
  {
    title: "Multi-Criteria Evaluation & Matching",
    description: "Match extracted requirements against company capabilities with confidence scores and evidence chains.",
    icon: Scale,
  },
  {
    title: "Autonomous Bid Document Generation",
    description: "Generate structured technical proposals, compliance matrices, and ready-to-submit bid documents.",
    icon: FileText,
  },
  {
    title: "Compliance Validation & Gap Analysis",
    description: "Identify compliance risks and provide remediation suggestions with visual evidence.",
    icon: ShieldCheck,
  },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-sm font-bold text-muted-foreground/60 uppercase tracking-[0.2em] mb-4">
            Replaces manual effort with AI-driven precision at every stage of the bid process.
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-foreground">
            Services We Provide
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl border border-border/50 bg-card p-10 transition-all duration-300 hover:shadow-2xl hover:shadow-black/5 overflow-hidden"
            >
              <div className="relative mb-8 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/5 text-primary ring-1 ring-primary/10 group-hover:bg-primary/10 transition-colors">
                <capability.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-xl font-bold leading-tight text-primary">
                {capability.title}
              </h3>
              <p className="text-sm text-foreground/70 font-medium leading-relaxed">
                {capability.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
