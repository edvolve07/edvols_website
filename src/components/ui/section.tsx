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
    <section id={id} className={cn("section-padding", className)}>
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
        <div className="section-badge">
          <span className="section-badge-text">{badge}</span>
        </div>
      )}
      <h2 className="section-title">
        {title}
      </h2>
      {subtitle && (
        <p className="section-subtitle mt-5 text-base md:text-lg leading-relaxed">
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
