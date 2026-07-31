"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TestimonialsSection } from "@/components/sections/testimonials"

export default function SuccessStoriesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 [&>section]:pt-12 md:[&>section]:pt-16">
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  )
}
