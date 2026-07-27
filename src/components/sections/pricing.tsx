"use client"

import { motion } from "framer-motion"
import { Check, Sparkles, ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PRICING_PLANS } from "@/lib/constants"

const planImages: Record<string, string> = {
  basic: "/product-images/plans/basic.png",
  advanced: "/product-images/plans/advanced.png",
  professional: "/product-images/plans/professional.png",
}

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Pricing</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text leading-[1.1] text-balance mb-5">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Choose the plan that fits your placement preparation. Start free, upgrade when ready.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-white rounded-3xl border-2 transition-all duration-300 flex flex-col overflow-hidden ${
                plan.popular
                  ? "border-primary shadow-2xl shadow-primary/15 scale-[1.04] z-10"
                  : "border-border hover:border-primary/20 card-shadow-lg"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <Badge variant="popular"><Sparkles size={12} className="mr-1" /> Most Popular</Badge>
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'bg-gradient-to-b from-primary/5 to-transparent' : ''}`}>
                <h3 className="text-xl font-bold text-text mb-1">{plan.name}</h3>
                <p className="text-sm text-text-secondary">{plan.tagline}</p>

                <div className="mt-5 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-text">{plan.priceLabel}</span>
                    <span className="text-sm text-text-secondary">{plan.period}</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-2">{plan.description}</p>
                </div>

                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                  <div className="flex-1 text-center">
                    <div className="text-xs text-text-secondary">Levels</div>
                    <div className="text-lg font-bold text-text mt-0.5">{plan.levels}</div>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div className="flex-1 text-center">
                    <div className="text-xs text-text-secondary">Interviews</div>
                    <div className="text-lg font-bold text-text mt-0.5">{plan.interviewCount}</div>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span className="text-sm text-text">{feature}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-text-secondary text-center mb-5">
                  Recommended for: {plan.recommendedFor}
                </p>
              </div>

              <div className="px-8 pb-8 mt-auto">
                <a href={plan.href} target="_blank" rel="noopener noreferrer" className="block">
                  <Button
                    variant={plan.popular ? "primary" : "gradient"}
                    size="lg"
                    className="w-full"
                    icon={<ArrowRight size={18} />}
                  >
                    {plan.cta}
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="text-sm text-text-secondary mb-3">Need a plan for your institution?</p>
          <a href="/enterprise">
            <Button variant="outline" size="lg" icon={<Star size={18} />}>
              View Institution Plans
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
