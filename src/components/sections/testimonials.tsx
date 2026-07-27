"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Section, SectionHeader, SectionBackground } from "@/components/ui/section"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react"
import { TESTIMONIALS } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [next])

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  }

  return (
    <Section id="testimonials" className="bg-white">
      <SectionBackground variant="grid" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Success Stories"
          title="Real Students, Real Results"
          subtitle="Hear from students and institutions who transformed their placement journey with EDVOLS."
        />

        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <div className="relative min-h-[280px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className="absolute inset-0"
                >
                  <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-10 border border-primary/10">
                    <Quote size={32} className="text-primary/20 mb-4" />
                    <p className="text-lg md:text-xl text-text leading-relaxed mb-6 italic">
                      &ldquo;{TESTIMONIALS[current].quote}&rdquo;
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 ${TESTIMONIALS[current].color} rounded-xl flex items-center justify-center text-white font-bold text-sm`}>
                          {TESTIMONIALS[current].avatar}
                        </div>
                        <div>
                          <h4 className="font-bold text-text">{TESTIMONIALS[current].name}</h4>
                          <p className="text-sm text-text-secondary">{TESTIMONIALS[current].role}</p>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl px-4 py-2 card-shadow text-center">
                        <div className="flex items-center gap-0.5 mb-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                        <div className="text-sm font-bold text-text">{TESTIMONIALS[current].score}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 bg-white rounded-xl card-shadow border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/20 transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all duration-300",
                      i === current ? "bg-primary w-8" : "bg-border hover:bg-primary/30"
                    )}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 bg-white rounded-xl card-shadow border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/20 transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}
