"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, ArrowRight } from "lucide-react"
import { Section, SectionHeader, SectionBackground } from "@/components/ui/section"
import { AnimatedSection } from "@/components/ui/animated-section"
import { JOURNEY_LEVELS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function PlacementJourney() {
  const [expandedLevel, setExpandedLevel] = useState<number | null>(1)

  return (
    <Section id="journey" className="bg-white">
      <SectionBackground variant="grid" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Placement Journey"
          title="Your Path to Placement Success"
          subtitle="A structured 6-level journey that progressively builds your skills from foundation to interview mastery."
        />

        <AnimatedSection>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-6 gap-4 mb-12">
              {JOURNEY_LEVELS.map((level, index) => {
                const isExpanded = expandedLevel === level.level
                return (
                  <motion.div
                    key={level.level}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="relative"
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      onClick={() => setExpandedLevel(isExpanded ? null : level.level)}
                      className={cn(
                        "rounded-2xl p-4 cursor-pointer transition-all duration-300 border-2 h-full",
                        isExpanded
                          ? "bg-white card-shadow-lg border-primary/30"
                          : "bg-white card-shadow border-border hover:border-primary/20"
                      )}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm mb-3"
                        style={{ backgroundColor: level.color + "15", color: level.color }}
                      >
                        {level.level}
                      </div>
                      <h3 className="text-sm font-bold text-text mb-1">{level.title}</h3>
                      <p className="text-xs text-text-secondary">{level.subtitle}</p>
                      <div className="mt-2 flex items-center gap-1">
                        <div className="w-4 h-4 rounded-full flex items-center justify-center bg-primary/10">
                          <span className="text-[8px] font-bold text-primary">{level.interviewCount}</span>
                        </div>
                        <span className="text-[10px] text-muted">interviews</span>
                      </div>
                    </motion.div>

                    {index < JOURNEY_LEVELS.length - 1 && (
                      <div className="hidden md:flex absolute top-1/2 -right-3 z-10 -translate-y-1/2">
                        <ArrowRight size={14} className="text-border" />
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              {expandedLevel && (
                <motion.div
                  key={expandedLevel}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border border-primary/10"
                >
                  {(() => {
                    const level = JOURNEY_LEVELS.find((l) => l.level === expandedLevel)
                    if (!level) return null
                    return (
                      <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                          <div className="flex items-center gap-3 mb-4">
                            <div
                              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg"
                              style={{ backgroundColor: level.color + "15", color: level.color }}
                            >
                              {level.level}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-text">Level {level.level}: {level.title}</h3>
                              <p className="text-sm text-text-secondary">{level.subtitle}</p>
                            </div>
                          </div>
                          <p className="text-text-secondary leading-relaxed mb-6">{level.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 size={16} className="text-primary" />
                              <span className="text-text-secondary">{level.interviewCount} AI Interviews</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 size={16} className="text-primary" />
                              <span className="text-text-secondary">{level.skills.length} Skills Unlocked</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-text mb-3 uppercase tracking-wider">Unlocked Skills</h4>
                          <div className="grid grid-cols-2 gap-3">
                            {level.skills.map((skill) => (
                              <div key={skill} className="flex items-center gap-2.5 bg-white rounded-xl p-3 card-shadow">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: level.color }} />
                                <span className="text-sm font-medium text-text">{skill}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="text-center mt-12">
            <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg" icon={<ArrowRight size={18} />}>
                Start Your Journey
              </Button>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}
