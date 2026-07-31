"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FAQSection } from "@/components/sections/faq"

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="flex-1 [&>section]:pt-12 md:[&>section]:pt-16">
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}
