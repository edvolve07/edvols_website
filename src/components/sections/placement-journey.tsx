"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, ChevronDown, Zap, Target, Crown, Award } from "lucide-react"
import { JOURNEY_LEVELS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const difficultyColor: Record<string, string> = {
  Easy: "bg-secondary/10 text-secondary border-secondary/20",
  Medium: "bg-primary-light/10 text-primary-light border-primary-light/20",
  Hard: "bg-primary/10 text-primary border-primary/20",
}

const nodeColor: Record<string, string> = {
  Easy: "border-secondary bg-white",
  Medium: "border-primary-light bg-white",
  Hard: "border-primary bg-white",
}

const nodeActiveColor: Record<string, string> = {
  Easy: "border-secondary bg-secondary text-white",
  Medium: "border-primary-light bg-primary-light text-white",
  Hard: "border-primary bg-primary text-white",
}

const planBadge: Record<string, { label: string; icon: React.ReactNode }> = {
  Basic: { label: "Basic Plan", icon: <Zap size={8} /> },
  Advanced: { label: "Advanced Plan", icon: <Target size={8} /> },
  Professional: { label: "Professional Plan", icon: <Crown size={8} /> },
}

const levelColors = ["#52B788", "#2D6A4F", "#1B4332", "#40916C", "#1B4332", "#52B788"]

export function PlacementJourney() {
  const [expandedLevel, setExpandedLevel] = useState<number | null>(1)

  return (
    <section id="journey" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
            <span className="text-xs font-medium text-primary font-mono">24 INTERVIEWS · 6 LEVELS · 1 PATH</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Your path to placement readiness
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A structured journey from Foundation to Placement Master. Each level unlocks harder interviews and new skill dimensions. Complete all 24 to prove you&apos;re ready.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical path line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-secondary/30 via-primary/40 to-secondary/30 md:-translate-x-px" />

          <div className="space-y-8">
            {JOURNEY_LEVELS.map((level, index) => {
              const isExpanded = expandedLevel === level.level
              const isLeft = index % 2 === 0
              const planInfo = level.planUnlock ? planBadge[level.planUnlock] : null
              const color = levelColors[index]

              return (
                <motion.div
                  key={level.level}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className={cn(
                    "relative flex items-start gap-6",
                    "md:gap-0",
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* Timeline node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <motion.button
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setExpandedLevel(isExpanded ? null : level.level)}
                      className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                        isExpanded
                          ? cn(nodeActiveColor[level.difficulty], "card-shadow-md")
                          : cn(nodeColor[level.difficulty], "hover:card-shadow-sm")
                      )}
                    >
                      <span className={cn(
                        "text-xs font-bold font-mono",
                        isExpanded ? "text-white" : "text-text"
                      )}>
                        L{level.level}
                      </span>
                    </motion.button>
                  </div>

                  {/* Content card */}
                  <div className={cn(
                    "flex-1 md:w-[calc(50%-2rem)]",
                    "ml-[72px] md:ml-0",
                    isLeft ? "md:pr-10" : "md:pl-10"
                  )}>
                    <motion.button
                      onClick={() => setExpandedLevel(isExpanded ? null : level.level)}
                      className={cn(
                        "w-full text-left rounded-lg p-4 transition-all duration-200 border group",
                        isExpanded
                          ? "bg-white card-shadow-md border-primary/30"
                          : "bg-white card-shadow-sm border-border hover:border-primary/20"
                      )}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "text-[11px] font-mono font-bold tracking-wider",
                            isExpanded ? "text-primary" : "text-text"
                          )}>
                            LEVEL {level.level}
                          </span>
                          <span className={cn(
                            "text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border",
                            difficultyColor[level.difficulty]
                          )}>
                            {level.difficulty}
                          </span>
                        </div>
                        <ChevronDown size={14} className={cn(
                          "text-text-tertiary transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )} />
                      </div>

                      <h3 className="text-sm font-bold text-text mb-0.5">{level.title}</h3>
                      <p className="text-[11px] text-text-tertiary font-mono">
                        Interviews {level.interviews[0].id}–{level.interviews[level.interviews.length - 1].id} · {level.unlock}
                      </p>

                      {planInfo && (
                        <div className="inline-flex items-center gap-1 mt-2 px-1.5 py-0.5 rounded bg-primary/5 border border-primary/10 text-[9px] font-mono font-bold text-primary">
                          {planInfo.icon}
                          {planInfo.label}
                        </div>
                      )}
                    </motion.button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2 bg-white rounded-lg border border-border p-3 card-shadow space-y-1.5">
                            {level.interviews.map((interview, i) => (
                              <motion.div
                                key={interview.id}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2, delay: i * 0.04 }}
                                className="flex items-start gap-2.5 p-2.5 rounded bg-background border border-border-light hover:border-primary/20 transition-colors"
                              >
                                <div
                                  className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                                  style={{ backgroundColor: color }}
                                />
                                <div className="flex-1 min-w-0">
                                  <span className="text-[11px] font-bold text-text">{interview.name}</span>
                                  <p className="text-[10px] text-text-secondary leading-relaxed mt-0.5">{interview.focus}</p>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Plan summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            { plan: "Basic", level: "Level 1", interviews: "1–4", color: "border-secondary/20 bg-secondary/5", text: "text-secondary" },
            { plan: "Advanced", level: "Levels 1–3", interviews: "1–12", color: "border-primary-light/20 bg-primary-light/5", text: "text-primary-light" },
            { plan: "Professional", level: "All 6 Levels", interviews: "1–24", color: "border-primary/20 bg-primary/5", text: "text-primary" },
          ].map((item) => (
            <div key={item.plan} className={cn("rounded-lg border p-4 text-center", item.color)}>
              <div className={cn("text-xs font-mono font-bold mb-1", item.text)}>{item.plan}</div>
              <div className="text-lg font-extrabold text-text">{item.level}</div>
              <div className="text-[11px] text-text-secondary font-mono">Interviews {item.interviews}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-center mt-10"
        >
          <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg" icon={<ArrowRight size={18} />}>
              Start Your Journey
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
