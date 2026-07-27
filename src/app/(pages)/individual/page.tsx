"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PricingSection } from "@/components/sections/pricing"
import { PlacementJourney } from "@/components/sections/placement-journey"
import { CTASection } from "@/components/sections/cta"

export default function IndividualPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative pt-32 pb-12 overflow-hidden">
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 mesh-gradient" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-4 py-1.5 mb-6">
              <span className="text-sm font-medium text-primary">For Individual Students</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text mb-4">
              Choose Your Preparation
              <br />
              <span className="gradient-text">Journey</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Select a plan that matches your goals. The longer you stay, the more you unlock.
            </p>
          </div>
        </section>
        <PricingSection />
        <PlacementJourney />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
