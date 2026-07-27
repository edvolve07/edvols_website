"use client"

import { motion } from "framer-motion"
import { Building2, GraduationCap, Users, School } from "lucide-react"

const TRUSTED_ENTITIES = [
  { name: "Engineering Colleges", icon: Building2 },
  { name: "Universities", icon: GraduationCap },
  { name: "Training Institutes", icon: School },
  { name: "Placement Cells", icon: Users },
  { name: "Coaching Centers", icon: Building2 },
]

export function TrustedBy() {
  return (
    <section className="py-16 border-y border-border bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-muted mb-10 uppercase tracking-wider"
        >
          Trusted by leading educational institutions nationwide
        </motion.p>

        <div className="relative overflow-hidden">
          <div className="flex gap-20 animate-slide-scroll">
            {[...TRUSTED_ENTITIES, ...TRUSTED_ENTITIES, ...TRUSTED_ENTITIES].map((entity, i) => (
              <div
                key={`${entity.name}-${i}`}
                className="flex-shrink-0 flex items-center gap-3"
              >
                <div className="w-11 h-11 bg-primary/5 rounded-xl flex items-center justify-center">
                  <entity.icon size={20} className="text-primary" />
                </div>
                <span className="text-lg font-semibold text-text whitespace-nowrap">
                  {entity.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
