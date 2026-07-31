"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FeaturesSection } from "@/components/sections/features"

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <FeaturesSection />
      </main>
      <Footer />
    </>
  )
}
