"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Search, MessageCircle, Mail, Phone } from "lucide-react"
import { Section, SectionHeader, SectionBackground } from "@/components/ui/section"
import { AnimatedSection } from "@/components/ui/animated-section"
import { FAQ_DATA } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<{ cat: number; idx: number } | null>(null)
  const [search, setSearch] = useState("")

  const filtered = FAQ_DATA.map((cat) => ({
    ...cat,
    items: cat.items.filter((item) =>
      item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.items.length > 0)

  return (
    <Section id="faq">
      <SectionBackground variant="gradient" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about EDVOLS and our placement preparation platform."
        />

        <AnimatedSection>
          <div className="relative max-w-md mx-auto mb-10">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-white text-sm text-text focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none card-shadow"
            />
          </div>
        </AnimatedSection>

        <div className="space-y-8">
          {filtered.map((cat, catIdx) => (
            <AnimatedSection key={cat.category} delay={catIdx * 0.05}>
              <h2 className="text-lg font-bold text-text mb-4">{cat.category}</h2>
              <div className="space-y-2">
                {cat.items.map((item, idx) => {
                  const isOpen = openIndex?.cat === catIdx && openIndex?.idx === idx
                  return (
                    <motion.div
                      key={item.q}
                      className={cn(
                        "bg-white rounded-2xl border overflow-hidden transition-all duration-300",
                        isOpen ? "card-shadow-md border-primary/20" : "card-shadow border-border"
                      )}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : { cat: catIdx, idx })}
                        className="w-full flex items-center justify-between p-5 text-left"
                      >
                        <span className="text-sm font-semibold text-text pr-4">{item.q}</span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown size={18} className="text-muted flex-shrink-0" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 text-sm text-text-secondary leading-relaxed">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <div className="mt-16 text-center bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border border-primary/10">
            <MessageCircle size={32} className="mx-auto mb-3 text-primary" />
            <h3 className="text-xl font-bold text-text mb-2">Still have questions?</h3>
            <p className="text-sm text-text-secondary mb-6">We&apos;re here to help. Reach out to our support team.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:support@edvols.com" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                <Mail size={16} /> support@edvols.com
              </a>
              <a href="tel:+919876543210" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                <Phone size={16} /> +91 98765 43210
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}
