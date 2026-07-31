"use client"

import { motion } from "framer-motion"
import { Shield } from "lucide-react"

const INSTITUTIONS = [
  "VIT Vellore",
  "SRM Chennai",
  "Amrita Vishwa",
  "Manipal",
  "NIT Trichy",
  "BITS Pilani",
  "PSG Tech",
  "SSN College",
  "RVCE Bangalore",
  "BMS College",
  "Thapar University",
  "LNMIIT Jaipur",
]

export function TrustedBy() {
  return (
    <section className="py-16 border-b border-border bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs font-mono font-medium text-text-tertiary mb-10 uppercase tracking-widest"
        >
          Trusted by placement cells across India
        </motion.p>

        <div className="relative overflow-hidden mb-10">
          <div className="flex gap-12 animate-slide-scroll">
            {[...INSTITUTIONS, ...INSTITUTIONS].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="shrink-0 flex items-center gap-3 px-5 py-2.5 rounded-lg border border-border bg-white"
              >
                <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold font-mono">{name.charAt(0)}</span>
                </div>
                <span className="text-sm font-semibold text-text-secondary whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-text-tertiary"
        >
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-primary" />
            <span className="font-mono">SOC 2 Compliant</span>
          </div>
          <div className="w-px h-4 bg-gray-100/80" />
          <span className="font-mono">End-to-end encrypted</span>
          <div className="w-px h-4 bg-gray-100/80" />
          <span className="font-mono">GDPR Ready</span>
        </motion.div>
      </div>
    </section>
  )
}
