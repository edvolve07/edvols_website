"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section id={id} className={cn("relative py-24 md:py-32", className)}>
      {children}
    </section>
  )
}

export function SectionHeader({
  title,
  subtitle,
  center = true,
  badge,
}: {
  title: string
  subtitle?: string
  center?: boolean
  badge?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn("max-w-3xl mb-16", center && "mx-auto text-center")}
    >
      {badge && (
        <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
          <span className="text-xs font-medium text-primary font-mono">{badge}</span>
        </div>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text text-balance leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export function SectionBackground({ variant = "grid" }: { variant?: "grid" | "dots" }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {variant === "grid" && (
        <div className="absolute inset-0 grid-bg opacity-30" />
      )}
    </div>
  )
}
