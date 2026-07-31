"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, ArrowRight, ChevronDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRICING_PLANS } from "@/lib/constants"
import { cn } from "@/lib/utils"

const planTags: Record<string, string> = {
  basic: "Getting started",
  advanced: "Recommended for final year",
  professional: "Maximum preparation",
}

export function PricingSection() {
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null)

  return (
    <section id="pricing" className="relative py-24 md:py-32 bg-white overflow-hidden">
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
            <span className="text-xs font-medium text-primary font-mono">PRICING</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Start free. Upgrade when you need more interviews and advanced features.
          </p>
        </motion.div>

        {/* Desktop: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 max-w-6xl mx-auto items-start">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={cn(
                "relative bg-white rounded-lg border-2 transition-all duration-200 flex flex-col overflow-hidden",
                plan.popular
                  ? "border-amber card-shadow-lg shadow-primary/10 scale-[1.02] z-10"
                  : "border-border hover:border-primary/20 card-shadow"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary via-amber to-secondary" />
              )}

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-text">{plan.name}</h3>
                    <p className="text-xs text-text-secondary mt-0.5">{plan.tagline}</p>
                  </div>
                  {plan.popular && (
                    <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-[10px] font-mono font-bold px-2 py-1 rounded">
                      <Sparkles size={10} />
                      POPULAR
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-text font-mono tracking-tight">{plan.priceLabel}</span>
                    <span className="text-sm text-text-secondary font-mono">{plan.period}</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1.5">{planTags[plan.id]}</p>
                </div>

                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-border">
                  <div className="flex-1 text-center">
                    <div className="text-[10px] text-text-secondary font-mono uppercase">Levels</div>
                    <div className="text-lg font-bold text-text font-mono mt-0.5">{plan.levels}</div>
                  </div>
                  <div className="w-px h-8 bg-border-light" />
                  <div className="flex-1 text-center">
                    <div className="text-[10px] text-text-secondary font-mono uppercase">Interviews</div>
                    <div className="text-lg font-bold text-text font-mono mt-0.5">{plan.interviewCount}</div>
                  </div>
                </div>

                <div className="space-y-2.5 mb-5">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 bg-secondary/10">
                        <Check size={12} className="text-secondary" strokeWidth={3} />
                      </div>
                      <span className="text-sm text-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-6 pb-6 mt-auto">
                <a href={plan.href} target="_blank" rel="noopener noreferrer" className="block">
                  <Button
                    variant={plan.popular ? "primary" : "outline"}
                    size="lg"
                    className="w-full"
                    icon={<ArrowRight size={16} />}
                  >
                    {plan.cta}
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: stacked accordion */}
        <div className="md:hidden space-y-3 max-w-lg mx-auto">
          {PRICING_PLANS.map((plan, i) => {
            const isExpanded = expandedPlan === plan.id
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className={cn(
                  "bg-white rounded-lg border transition-all duration-200 overflow-hidden",
                  plan.popular ? "border-amber card-shadow-md" : "border-border card-shadow"
                )}
              >
                <button
                  onClick={() => setExpandedPlan(isExpanded ? null : plan.id)}
                  className="w-full flex items-center justify-between gap-4 p-4 text-left"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-text">{plan.name}</h3>
                      {plan.popular && (
                        <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[8px] font-mono font-bold rounded">POPULAR</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-baseline gap-1 mt-1">
                      <span className="text-xl font-extrabold text-text font-mono">{plan.priceLabel}</span>
                      <span className="text-xs text-text-secondary font-mono">{plan.period}</span>
                    </div>
                  </div>
                  <ChevronDown size={16} className={cn("text-text-secondary transition-transform", isExpanded && "rotate-180")} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-border pt-3">
                    <div className="space-y-2 mb-4">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2">
                          <Check size={14} className="text-secondary mt-0.5 shrink-0" strokeWidth={3} />
                          <span className="text-xs text-text">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <a href={plan.href} target="_blank" rel="noopener noreferrer" className="block">
                      <Button variant={plan.popular ? "primary" : "outline"} className="w-full" icon={<ArrowRight size={14} />}>
                        {plan.cta}
                      </Button>
                    </a>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-text-secondary mb-3">Need a plan for your institution?</p>
          <a href="/enterprise">
            <Button variant="outline" size="lg">
              View Institution Plans
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
