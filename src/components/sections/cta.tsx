"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

export function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary" />
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: "32px 32px" }}
      />

      {[
        { x: "10%", y: "20%", size: "w-64 h-64", delay: 0 },
        { x: "80%", y: "70%", size: "w-80 h-80", delay: 1 },
        { x: "50%", y: "30%", size: "w-48 h-48", delay: 2 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: orb.delay }}
          className={`absolute ${orb.size} bg-white/5 rounded-full blur-3xl`}
          style={{ left: orb.x, top: orb.y }}
        />
      ))}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 text-balance">
              Ready to Become Placement Ready?
            </h2>
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of students preparing for placements using AI-powered interviews, programming practice, aptitude tests, communication evaluation, resume optimization, and structured placement journeys.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="xl" icon={<ArrowRight size={18} />}>
                  Start Your Journey
                </Button>
              </a>
              <a href="/enterprise">
                <Button variant="ghost" size="xl" className="text-white border border-white/20 hover:bg-white/10" icon={<Play size={18} />}>
                  Book Demo
                </Button>
              </a>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  )
}
