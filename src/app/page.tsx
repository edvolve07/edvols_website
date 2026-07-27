"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/sections/hero"
import { TrustedBy } from "@/components/sections/trusted-by"
import { FeaturesSection } from "@/components/sections/features"
import { PlacementJourney } from "@/components/sections/placement-journey"
import { AIInterviewSection } from "@/components/sections/ai-interview"
import { ProgrammingSection } from "@/components/sections/programming"
import { AptitudeSection } from "@/components/sections/aptitude"
import { CommunicationSection } from "@/components/sections/communication"
import { ResumeSection } from "@/components/sections/resume"
import { AnalyticsSection } from "@/components/sections/analytics"
import { InstitutionsSection } from "@/components/sections/institutions"
import { PricingSection } from "@/components/sections/pricing"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { FAQSection } from "@/components/sections/faq"
import { CTASection } from "@/components/sections/cta"

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustedBy />
        <FeaturesSection />
        <PlacementJourney />
        <AIInterviewSection />
        <ProgrammingSection />
        <AptitudeSection />
        <CommunicationSection />
        <ResumeSection />
        <AnalyticsSection />
        <InstitutionsSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
