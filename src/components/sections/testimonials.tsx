"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react"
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
    const interval = setInterval(next, 6000)
    return () => clearInterval(interval)
  }, [next])

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  }

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-bg-alt overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
            <span className="text-xs font-medium text-primary font-mono">SUCCESS STORIES</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Real students. <span className="gradient-text">Real results.</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Verified outcomes from students and institutions across India.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {/* Featured testimonial - spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="md:col-span-2 bg-white rounded-lg border border-border p-6 card-shadow-md"
          >
            <Quote size={20} className="text-primary/15 mb-3" />
            <p className="text-base text-text leading-relaxed mb-5">
              &ldquo;{TESTIMONIALS[0].quote}&rdquo;
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${TESTIMONIALS[0].color} rounded-lg flex items-center justify-center text-text font-bold text-xs font-mono`}>
                  {TESTIMONIALS[0].avatar}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-text text-sm">{TESTIMONIALS[0].name}</h4>
                    <BadgeCheck size={13} className="text-secondary" />
                  </div>
                  <p className="text-xs text-text-secondary">{TESTIMONIALS[0].role}</p>
                </div>
              </div>
              <div className="bg-primary/5 border border-primary/10 rounded-lg px-3 py-2 text-center">
                <div className="text-sm font-bold text-primary font-mono">{TESTIMONIALS[0].score}</div>
                <div className="text-[9px] text-text-tertiary font-mono">PLACED</div>
              </div>
            </div>
          </motion.div>

          {/* Regular testimonials */}
          {TESTIMONIALS.slice(1, 4).map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              className="bg-white rounded-lg border border-border p-5 card-shadow"
            >
              <Quote size={16} className="text-primary/15 mb-2" />
              <p className="text-xs text-text leading-relaxed mb-4">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 ${testimonial.color} rounded-lg flex items-center justify-center text-text font-bold text-[10px] font-mono`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <h4 className="font-bold text-text text-xs">{testimonial.name}</h4>
                      <BadgeCheck size={11} className="text-secondary" />
                    </div>
                    <p className="text-[10px] text-text-secondary">{testimonial.role}</p>
                  </div>
                </div>
                <div className="bg-primary/5 border border-primary/10 rounded px-2 py-1 text-center">
                  <div className="text-xs font-bold text-primary font-mono">{testimonial.score}</div>
                  <div className="text-[8px] text-text-tertiary font-mono">
                    {testimonial.type === "student" ? "PLACED" : "OUTCOME"}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Bottom row - 2 regular + institution quote */}
          {TESTIMONIALS.slice(4).map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
              className={cn(
                "bg-white rounded-lg border border-border p-5 card-shadow",
                i === 0 && "md:col-span-1"
              )}
            >
              <Quote size={16} className="text-primary/15 mb-2" />
              <p className="text-xs text-text leading-relaxed mb-4">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 ${testimonial.color} rounded-lg flex items-center justify-center text-text font-bold text-[10px] font-mono`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <h4 className="font-bold text-text text-xs">{testimonial.name}</h4>
                      <BadgeCheck size={11} className="text-secondary" />
                    </div>
                    <p className="text-[10px] text-text-secondary">{testimonial.role}</p>
                  </div>
                </div>
                <div className="bg-primary/5 border border-primary/10 rounded px-2 py-1 text-center">
                  <div className="text-xs font-bold text-primary font-mono">{testimonial.score}</div>
                  <div className="text-[8px] text-text-tertiary font-mono">OUTCOME</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-9 h-9 bg-white rounded-lg card-shadow border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/20 transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === current ? "bg-primary w-6" : "bg-border hover:bg-primary/30 w-1.5"
                )}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-9 h-9 bg-white rounded-lg card-shadow border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/20 transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
