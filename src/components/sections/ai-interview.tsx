"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Users, Code2, Brain, Target, Layout, Crown, Zap, Award, Terminal, Video, Mic, Eye } from "lucide-react"
import { AI_INTERVIEW_TYPES } from "@/lib/constants"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users size={16} />,
  Code2: <Code2 size={16} />,
  Brain: <Brain size={16} />,
  Target: <Target size={16} />,
  Layout: <Layout size={16} />,
  Crown: <Crown size={16} />,
  Zap: <Zap size={16} />,
  Award: <Award size={16} />,
}

const colorMap: Record<string, string> = {
  Users: "#1B4332",
  Code2: "#52B788",
  Brain: "#2D6A4F",
  Target: "#1B4332",
  Layout: "#52B788",
  Crown: "#2D6A4F",
  Zap: "#1B4332",
  Award: "#52B788",
}

const interviews = [
  {
    type: "HR Interview",
    question: "Tell me about yourself and why you're interested in this role.",
    questionNum: "Q1 of 5",
    duration: "03:12",
    voiceScore: 85,
    videoScore: 90,
    contentScore: 87,
    overallScore: 87,
    feedback: "Strong STAR response. Good eye contact and confident tone. Used specific metrics from internship.",
  },
  {
    type: "Technical Interview",
    question: "Design a URL shortener like bit.ly. Walk me through your architecture for handling 100M URLs.",
    questionNum: "Q3 of 5",
    duration: "05:48",
    voiceScore: 88,
    videoScore: 82,
    contentScore: 94,
    overallScore: 91,
    feedback: "Excellent system design thinking. Clear architecture decisions. Slight hesitation when discussing caching strategy.",
  },
  {
    type: "Stress Interview",
    question: "Your project deadline is in 2 days and 3 critical bugs are reported. Your lead is unreachable. What do you do?",
    questionNum: "Q2 of 5",
    duration: "02:34",
    voiceScore: 72,
    videoScore: 78,
    contentScore: 84,
    overallScore: 79,
    feedback: "Good prioritization framework. Voice showed slight nervousness — could improve escalation strategies and maintain calmer pace.",
  },
]

export function AIInterviewSection() {
  const [activeInterview, setActiveInterview] = useState(0)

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
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded px-3 py-1.5 mb-4">
            <Terminal size={14} className="text-primary" />
            <span className="text-xs font-medium text-primary font-mono">8 INTERVIEW TYPES · 24 SESSIONS</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance">
            Interviews that feel <span className="gradient-text">real</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Featured interview — video interface */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg border border-border p-5 card-shadow-md h-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-text-tertiary uppercase tracking-wider">Interview Session</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-red-500">REC</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {interviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveInterview(i)}
                      className={cn(
                        "px-2 py-1 rounded text-[10px] font-medium transition-all",
                        i === activeInterview ? "bg-primary text-text" : "bg-white-mid text-text-secondary hover:text-text"
                      )}
                    >
                      {interviews[i].type}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInterview}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Video interview interface */}
                  <div className="rounded-lg overflow-hidden border border-border bg-white mb-4">
                    {/* Top bar */}
                    <div className="flex items-center justify-between px-3 py-2 bg-white-mid border-b border-gray-200/60">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-text">{interviews[activeInterview].type}</span>
                        <span className="text-[9px] font-mono text-text-tertiary">{interviews[activeInterview].questionNum}</span>
                      </div>
                      <span className="text-[10px] font-mono text-text-tertiary">{interviews[activeInterview].duration}</span>
                    </div>

                    <div className="flex min-h-50">
                      {/* Main video area */}
                      <div className="flex-1 relative">
                        {/* Question as text */}
                        <div className="absolute top-2 left-2 right-2 z-10">
                          <div className="bg-black/60 backdrop-blur-sm rounded px-2.5 py-1.5 border border-gray-200/60">
                            <p className="text-[10px] text-text leading-relaxed">{interviews[activeInterview].question}</p>
                          </div>
                        </div>

                        {/* Camera preview */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center">
                            <span className="text-lg font-bold text-text/40 font-mono">PS</span>
                          </div>
                        </div>

                        {/* Camera label */}
                        <div className="absolute bottom-2 left-2 flex items-center gap-1 px-1.5 py-0.5 bg-black/40 rounded text-[7px] text-text/50">
                          <Video size={7} /> Camera On
                        </div>

                        {/* Mini self-view */}
                        <div className="absolute bottom-2 right-2 w-14 h-10 rounded border border-gray-200 bg-white-mid overflow-hidden z-10">
                          <div className="w-full h-full flex items-center justify-center bg-primary/10">
                            <span className="text-[8px] font-bold text-text/40 font-mono">PS</span>
                          </div>
                        </div>
                      </div>

                      {/* Analysis sidebar */}
                      <div className="w-22.5 sm:w-25 bg-white-mid border-l border-gray-200/60 p-2 space-y-2">
                        <div className="text-[7px] font-mono text-text-tertiary uppercase">Analysis</div>
                        
                        <div className="space-y-1.5">
                          <div className="p-1.5 bg-white rounded border border-white/5">
                            <div className="flex items-center gap-1 mb-0.5">
                              <Mic size={7} className="text-secondary" />
                              <span className="text-[7px] text-text-secondary">Voice</span>
                            </div>
                            <div className="text-[10px] font-mono font-bold text-secondary">{interviews[activeInterview].voiceScore}%</div>
                          </div>
                          <div className="p-1.5 bg-white rounded border border-white/5">
                            <div className="flex items-center gap-1 mb-0.5">
                              <Eye size={7} className="text-blue-400" />
                              <span className="text-[7px] text-text-secondary">Video</span>
                            </div>
                            <div className="text-[10px] font-mono font-bold text-blue-400">{interviews[activeInterview].videoScore}%</div>
                          </div>
                          <div className="p-1.5 bg-white rounded border border-white/5">
                            <div className="flex items-center gap-1 mb-0.5">
                              <Brain size={7} className="text-amber-400" />
                              <span className="text-[7px] text-text-secondary">Content</span>
                            </div>
                            <div className="text-[10px] font-mono font-bold text-amber-400">{interviews[activeInterview].contentScore}%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Feedback panel */}
                  <div className="flex items-center gap-3 p-3 bg-white-mid rounded-lg border border-border-light">
                    <div className="text-center">
                      <div className="text-xl font-bold font-mono text-secondary">{interviews[activeInterview].overallScore}</div>
                      <div className="text-[8px] text-text-tertiary font-mono">SCORE</div>
                    </div>
                    <div className="w-px h-8 bg-gray-100/80" />
                    <p className="text-[11px] text-text-secondary leading-relaxed flex-1">{interviews[activeInterview].feedback}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Interview types grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {AI_INTERVIEW_TYPES.map((interview, i) => (
              <motion.div
                key={interview.type}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                className="bg-white rounded-lg p-3 border border-border hover:border-primary/20 hover:card-shadow transition-all duration-200 group cursor-pointer"
              >
                <div
                  className="w-8 h-8 rounded flex items-center justify-center mb-2 transition-transform group-hover:scale-105"
                  style={{ backgroundColor: (colorMap[interview.icon] || "#1B4332") + "10" }}
                >
                  <span style={{ color: colorMap[interview.icon] || "#1B4332" }}>
                    {iconMap[interview.icon]}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-text mb-0.5">{interview.type}</h4>
                <p className="text-[10px] text-text-secondary leading-relaxed">{interview.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
