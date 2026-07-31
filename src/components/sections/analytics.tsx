"use client"

import { motion } from "framer-motion"
import { BarChart3, TrendingUp, Target, AlertTriangle, Users, Building2 } from "lucide-react"

const features = [
  { icon: BarChart3, title: "Interview Performance", desc: "Track scores across all 8 interview types", color: "#1B4332" },
  { icon: AlertTriangle, title: "Skill Gap Analysis", desc: "Identify areas needing improvement", color: "#52B788" },
  { icon: TrendingUp, title: "Progress Tracking", desc: "Monitor improvement over time", color: "#2D6A4F" },
  { icon: Target, title: "Placement Readiness", desc: "Know exactly when you're ready", color: "#1B4332" },
  { icon: Building2, title: "Department Analytics", desc: "Institution-wide performance views", color: "#52B788" },
  { icon: Users, title: "Student Insights", desc: "Individual student performance data", color: "#2D6A4F" },
]

const weeklyScores = [
  { day: "Mon", score: 72 },
  { day: "Tue", score: 78 },
  { day: "Wed", score: 74 },
  { day: "Thu", score: 85 },
  { day: "Fri", score: 81 },
  { day: "Sat", score: 88 },
  { day: "Sun", score: 87 },
]

const skillBreakdown = [
  { name: "HR & Behavioral", score: 87, color: "#1B4332" },
  { name: "DSA & Algorithms", score: 91, color: "#52B788" },
  { name: "System Design", score: 68, color: "#D97706" },
  { name: "Aptitude", score: 74, color: "#2D6A4F" },
  { name: "Communication", score: 82, color: "#40916C" },
]

export function AnalyticsSection() {
  return (
    <section className="relative py-24 md:py-32 bg-bg-alt overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Left: content */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
                <span className="text-xs font-medium text-primary font-mono">ANALYTICS</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
                Data that drives placement
              </h2>
              <p className="text-base text-text-secondary leading-relaxed mb-8">
                Comprehensive dashboards with actionable insights for students, faculty, and institutions.
              </p>
            </motion.div>

            <div className="space-y-2.5">
              {features.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.color + "10" }}
                  >
                    <item.icon size={14} style={{ color: item.color }} />
                  </div>
                  <div>
                    <h4 className="block text-sm font-bold text-text">{item.title}</h4>
                    <p className="block text-xs text-text-secondary mt-0.5">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: coded dashboard mockup */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-lg border border-border card-shadow-md overflow-hidden"
            >
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white-mid border-b border-border">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded border border-border text-[11px] text-text-secondary font-mono">
                    app.edvols.in/analytics
                  </div>
                </div>
              </div>

              <div className="p-5">
                {/* Stats row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  {[
                    { label: "Interviews Done", value: "18", sub: "of 24", color: "#1B4332" },
                    { label: "Avg. Score", value: "83", sub: "%", color: "#52B788" },
                    { label: "Day Streak", value: "12", sub: "days", color: "#D97706" },
                    { label: "Readiness", value: "81", sub: "%", color: "#2D6A4F" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white-mid rounded-lg p-3 border border-border-light">
                      <div className="text-[9px] text-text-tertiary mb-1">{stat.label}</div>
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-lg font-bold font-mono text-text">{stat.value}</span>
                        <span className="text-[10px] text-text-secondary font-mono">{stat.sub}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Weekly chart */}
                  <div className="bg-white-mid rounded-lg p-4 border border-border-light">
                    <div className="text-[10px] font-mono font-bold text-text-secondary mb-3">SCORE PROGRESS</div>
                    <div className="flex items-end gap-2 h-24">
                      {weeklyScores.map((item, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full rounded-t"
                            style={{
                              height: `${(item.score / 100) * 80}px`,
                              backgroundColor: i === weeklyScores.length - 1 ? "#52B788" : "#1B433230",
                            }}
                          />
                          <span className="text-[8px] font-mono text-text-tertiary">{item.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skill breakdown */}
                  <div className="bg-white-mid rounded-lg p-4 border border-border-light">
                    <div className="text-[10px] font-mono font-bold text-text-tertiary mb-3">SKILL BREAKDOWN</div>
                    <div className="space-y-2">
                      {skillBreakdown.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="text-[9px] text-text-secondary">{skill.name}</span>
                            <span className="text-[9px] font-mono font-bold" style={{ color: skill.color }}>{skill.score}%</span>
                          </div>
                          <div className="h-1 bg-border-light rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${skill.score}%`, backgroundColor: skill.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
