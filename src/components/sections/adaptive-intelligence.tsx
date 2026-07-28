"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Eye, Brain, SlidersHorizontal, TrendingUp } from "lucide-react"

const steps = [
  {
    num: "01",
    icon: Eye,
    label: "Signal captured",
    quote: "\"You paused before answering the second question.\"",
    tag: "Confidence dip detected",
    tagColor: "bg-red-50 text-red-600 border-red-200",
    dotColor: "bg-red-500",
  },
  {
    num: "02",
    icon: Brain,
    label: "Pattern identified",
    quote: "\"You explain concepts well but rush your conclusions.\"",
    tag: "Communication pattern flagged",
    tagColor: "bg-amber-50 text-amber-600 border-amber-200",
    dotColor: "bg-amber-500",
  },
  {
    num: "03",
    icon: SlidersHorizontal,
    label: "Adjustment made",
    quote: "\"Next interview slows down on structure, speeds up on technical depth.\"",
    tag: "Difficulty auto-tuned",
    tagColor: "bg-primary/10 text-primary border-primary/20",
    dotColor: "bg-primary",
  },
  {
    num: "04",
    icon: TrendingUp,
    label: "Outcome shown",
    quote: null,
    tag: "Measurable improvement",
    tagColor: "bg-secondary/10 text-secondary border-secondary/20",
    dotColor: "bg-secondary",
  },
]

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative flex items-start gap-5"
    >
      {/* Timeline node */}
      <div className="relative flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, delay: 0.2, type: "spring", stiffness: 200 }}
          className={`w-12 h-12 rounded-full flex items-center justify-center border-2 border-white card-shadow-md ${step.dotColor}`}
        >
          <step.icon size={20} className="text-white" />
        </motion.div>

        {/* Connecting line */}
        {index < steps.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="absolute left-1/2 top-12 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-border to-transparent origin-top"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono font-bold text-text-tertiary">{step.num}</span>
          <span className="text-xs font-bold text-text uppercase tracking-wider">{step.label}</span>
        </div>

        {step.quote ? (
          <p className="text-sm text-text-secondary leading-relaxed italic mb-3">
            {step.quote}
          </p>
        ) : (
          <div className="mb-3">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold font-mono text-red-500">58%</div>
                <div className="text-[9px] text-text-tertiary font-mono">INTERVIEW 1</div>
                <div className="text-[10px] text-text-secondary font-medium">Structure</div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="w-8 h-px bg-secondary" />
                <svg width="8" height="8" viewBox="0 0 8 8" className="text-secondary fill-current -mt-1">
                  <path d="M0 0 L4 4 L0 8 Z" />
                </svg>
              </motion.div>
              <div className="text-center">
                <div className="text-2xl font-bold font-mono text-secondary">84%</div>
                <div className="text-[9px] text-text-tertiary font-mono">INTERVIEW 4</div>
                <div className="text-[10px] text-text-secondary font-medium">Structure</div>
              </div>
            </div>
          </div>
        )}

        <span className={`inline-flex items-center text-[10px] font-mono font-bold px-2 py-1 rounded border ${step.tagColor}`}>
          {step.tag}
        </span>
      </div>
    </motion.div>
  )
}

export function AdaptiveIntelligence() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
            <Brain size={14} className="text-primary" />
            <span className="text-xs font-medium text-primary font-mono">ADAPTIVE AI</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            One interview in,<br className="hidden sm:block" />
            <span className="gradient-text">EDVOLS already knows you</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Every answer — what you say, how you say it, how fast you improve — feeds back into your next interview. No two students get the same path.
          </p>
        </motion.div>

        {/* Connected flow */}
        <div className="max-w-2xl mx-auto space-y-6">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} />
          ))}
        </div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-base text-text-secondary leading-relaxed max-w-xl mx-auto">
            Every answer — what you say, how you say it, how fast you improve — feeds back into your next interview. <span className="font-semibold text-text">No two students get the same path.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
