"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FeaturesSection } from "@/components/sections/features"

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 [&>section]:pt-12 md:[&>section]:pt-16">
        <FeaturesSection />
      </main>
      <Footer />
    </>
  )
}
