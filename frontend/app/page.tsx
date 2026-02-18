import { Navbar } from "@/components/layout/navbar"
import { Hero } from "@/components/landing/hero"
import { Positioning } from "@/components/landing/positioning"
import { ProblemStatement } from "@/components/landing/problem-statement"
import { Capabilities } from "@/components/landing/capabilities"
import { HowItWorks } from "@/components/landing/how-it-works"
import { ImpactMetrics } from "@/components/landing/impact-metrics"
import { TargetAudience } from "@/components/landing/target-audience"
import { Agents } from "@/components/landing/agents"
import { Deployment } from "@/components/landing/deployment"
import { Cta } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F8FC] text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <Hero />
      <Positioning />
      <ProblemStatement />
      <Capabilities />
      <HowItWorks />
      <ImpactMetrics />
      <TargetAudience />
      <Agents />
      <Deployment />
      <Cta />
      <Footer />
    </main>
  )
}
