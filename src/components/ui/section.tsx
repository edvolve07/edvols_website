"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  dark?: boolean
}

export function Section({ children, className, id, dark }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-24 md:py-32",
        dark && "bg-charcoal text-white",
        className
      )}
    >
      {children}
    </section>
  )
}

export function SectionHeader({
  title,
  subtitle,
  center = true,
  light = false,
  badge,
}: {
  title: string
  subtitle?: string
  center?: boolean
  light?: boolean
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
      <h2 className={cn(
        "text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-balance leading-[1.1]",
        light ? "text-white" : "text-text"
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "mt-5 text-base md:text-lg leading-relaxed max-w-2xl",
          center && "mx-auto",
          light ? "text-white/60" : "text-text-secondary"
        )}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export function SectionBackground({ variant = "grid" }: { variant?: "grid" | "dots" | "gradient" }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {variant === "gradient" && (
        <div className="absolute inset-0 hero-gradient" />
      )}
      {variant === "grid" && (
        <div className="absolute inset-0 grid-bg opacity-40" />
      )}
      {variant === "dots" && (
        <div className="absolute inset-0 dot-bg opacity-40" />
      )}
    </div>
  )
}
