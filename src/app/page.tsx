"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/sections/hero"
import { TrustedBy } from "@/components/sections/trusted-by"
import { AdaptiveIntelligence } from "@/components/sections/adaptive-intelligence"
import { ProductShowcase } from "@/components/sections/product-showcase"
import { AIInterviewSection } from "@/components/sections/ai-interview"
import { ProgrammingSection } from "@/components/sections/programming"
import { AptitudeSection } from "@/components/sections/aptitude"
import { CommunicationSection } from "@/components/sections/communication"
import { ResumeSection } from "@/components/sections/resume"
import { AnalyticsSection } from "@/components/sections/analytics"
import { InstitutionsSection } from "@/components/sections/institutions"
import { CTASection } from "@/components/sections/cta"

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustedBy />
        <AdaptiveIntelligence />
        <ProductShowcase />
        <AIInterviewSection />
        <ProgrammingSection />
        <AptitudeSection />
        <CommunicationSection />
        <ResumeSection />
        <AnalyticsSection />
        <InstitutionsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
