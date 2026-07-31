"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Search, MessageCircle, Mail, Phone } from "lucide-react"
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
    <section id="faq" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
            <span className="text-xs font-medium text-primary font-mono">FAQ</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Everything you need to know about EDVOLS and our placement preparation platform.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative max-w-md mx-auto mb-10"
        >
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-white text-sm text-text focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none card-shadow"
          />
        </motion.div>

        <div className="space-y-8">
          {filtered.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.05 }}
            >
              <h2 className="text-lg font-bold text-text mb-4">{cat.category}</h2>
              <div className="space-y-2">
                {cat.items.map((item, idx) => {
                  const isOpen = openIndex?.cat === catIdx && openIndex?.idx === idx
                  return (
                    <motion.div
                      key={item.q}
                      className={cn(
                        "bg-white rounded-lg border border-border overflow-hidden transition-all duration-300",
                        isOpen ? "card-shadow-md border-primary/20" : "card-shadow border-border"
                      )}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : { cat: catIdx, idx })}
                        className="w-full flex items-center justify-between gap-3 p-5 text-left"
                      >
                        <span className="flex-1 min-w-0 text-sm font-semibold text-text">{item.q}</span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown size={18} className="text-muted shrink-0" />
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
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-16 text-center bg-linear-to-br from-primary/5 to-secondary/5 rounded-lg p-8 border border-primary/10"
        >
          <MessageCircle size={32} className="mx-auto mb-3 text-primary" />
          <h3 className="text-xl font-bold text-text mb-2">Still have questions?</h3>
          <p className="text-sm text-text-secondary mb-6">We&apos;re here to help. Reach out to our support team.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:info@edvols.in" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors">
              <Mail size={16} /> info@edvols.in
            </a>
            <a href="tel:+919019382425" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors">
              <Phone size={16} /> +91 90193 82425
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
