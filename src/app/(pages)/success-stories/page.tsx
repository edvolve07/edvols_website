"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TestimonialsSection } from "@/components/sections/testimonials"

export default function SuccessStoriesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  )
}
