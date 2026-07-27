"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PricingSection } from "@/components/sections/pricing"

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <PricingSection />
      </main>
      <Footer />
    </>
  )
}
