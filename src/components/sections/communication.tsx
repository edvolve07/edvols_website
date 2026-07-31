"use client"

import { motion } from "framer-motion"
import { MessageSquare, Mic, Users, Mail, Headphones } from "lucide-react"

const skills = [
  { icon: MessageSquare, title: "English Communication", desc: "Improve fluency, grammar, and vocabulary with AI-powered conversation practice.", color: "#1B4332" },
  { icon: Mic, title: "HR Communication", desc: "Practice professional communication for HR rounds — elevator pitch, behavioral responses.", color: "#2F7D5B" },
  { icon: Users, title: "Group Discussion", desc: "Simulate group discussions with AI participants. Practice initiating, summarizing, countering.", color: "#1A5743" },
  { icon: Mail, title: "Email Writing", desc: "Craft professional emails — follow-ups, thank-you notes, formal business communication.", color: "#123D32" },
  { icon: Headphones, title: "AI Feedback", desc: "Get instant feedback on pronunciation, fluency, tone, and clarity.", color: "#2F7D5B" },
]

export function CommunicationSection() {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
            <span className="text-xs font-medium text-primary font-mono">COMMUNICATION</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Communicate with <span className="gradient-text">confidence</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            AI-powered communication practice covering English fluency, HR communication, group discussions, and more.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Skills list */}
          <div className="space-y-3">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-4 group p-4 rounded-lg hover:bg-white transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: skill.color + "10" }}
                >
                  <skill.icon size={18} style={{ color: skill.color }} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text mb-0.5">{skill.title}</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">{skill.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Coded speech analysis mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white rounded-lg border border-border card-shadow-md overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white-mid border-b border-border">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded border border-border text-[11px] text-text-secondary font-mono">
                    app.edvols.in/communication/session
                  </div>
                </div>
              </div>

              <div className="p-5">
                {/* Session header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-xs font-mono font-bold text-text-secondary">COMMUNICATION PRACTICE</div>
                    <div className="text-[10px] text-text-tertiary mt-0.5">HR Communication · Session 3</div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-secondary/10 rounded">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                    <span className="text-[10px] font-mono font-bold text-secondary">REC</span>
                  </div>
                </div>

                {/* Waveform */}
                <div className="bg-white-mid rounded-lg p-4 mb-4 border border-border-light">
                  <div className="flex items-end gap-0.75 h-16 justify-center">
                    {[30, 55, 40, 52, 39, 31, 10, 61, 58, 56, 50, 20, 50, 11, 23, 44, 34, 69, 16, 63, 29, 23, 18, 14, 20, 48, 12, 58, 38, 69, 21, 37, 50, 56, 68, 38, 41, 36, 55, 69].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 max-w-1.5 min-w-0 bg-secondary/30 rounded-full"
                        style={{
                          height: `${h}%`,
                          backgroundColor: i > 30 ? "#52B788" : undefined,
                        }}
                      />
                    ))}
                  </div>
                  <div className="text-center mt-2 text-[10px] font-mono text-text-tertiary">00:42 / 02:00</div>
                </div>

                {/* AI Analysis */}
                <div className="space-y-3 mb-4">
                  <div className="text-[10px] font-mono font-bold text-text-secondary uppercase tracking-wider">AI Analysis</div>
                  
                  {[
                    { label: "Fluency", score: 82, color: "#1B4332" },
                    { label: "Pronunciation", score: 76, color: "#52B788" },
                    { label: "Confidence", score: 71, color: "#2D6A4F" },
                    { label: "Clarity", score: 88, color: "#40916C" },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] text-text-secondary">{metric.label}</span>
                        <span className="text-[11px] font-mono font-bold" style={{ color: metric.color }}>{metric.score}%</span>
                      </div>
                      <div className="h-1.5 bg-border-light rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${metric.score}%`, backgroundColor: metric.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Feedback */}
                <div className="p-3 bg-secondary/5 rounded-lg border border-secondary/10">
                  <div className="text-[10px] font-mono font-bold text-secondary mb-1">AI FEEDBACK</div>
                  <p className="text-[11px] text-text-secondary leading-relaxed">
                    Good fluency and clarity. Consider pausing more between sentences for emphasis. Your pronunciation of technical terms is excellent — keep practicing the &quot;th&quot; sounds.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
