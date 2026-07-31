"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PlacementJourney } from "@/components/sections/placement-journey"

export default function JourneyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 [&>section]:pt-12 md:[&>section]:pt-16">
        <PlacementJourney />
      </main>
      <Footer />
    </>
  )
}
