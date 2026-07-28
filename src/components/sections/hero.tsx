"use client"

import { motion } from "framer-motion"
import { ArrowRight, Video, Mic, Eye, Brain, Wifi, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

const stats = [
  { value: "20,847", label: "Students placed" },
  { value: "214", label: "Partner institutions" },
  { value: "89%", label: "Avg. readiness" },
  { value: "4.2", label: "Avg. interview score" },
]

export function HeroSection() {
  const [analysisStep, setAnalysisStep] = useState(0)
  const [waveformHeights, setWaveformHeights] = useState<number[]>(Array(20).fill(30))

  useEffect(() => {
    const timer = setInterval(() => {
      setAnalysisStep((prev) => (prev + 1) % 4)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setWaveformHeights((prev) =>
        prev.map(() => Math.random() * 60 + 15)
      )
    }, 150)
    return () => clearInterval(timer)
  }, [])

  const analysisTags = [
    { icon: Mic, text: "Analyzing tone...", color: "text-secondary" },
    { icon: Eye, text: "Analyzing expression...", color: "text-violet-light" },
    { icon: Brain, text: "Evaluating content...", color: "text-secondary" },
    { icon: Wifi, text: "Processing response...", color: "text-violet-light" },
  ]

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-charcoal">
      {/* Dot grid — violet tint, lower opacity under headline */}
      <div className="absolute inset-0 dark-dot-bg opacity-30" />
      <div className="absolute inset-0 dark-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-charcoal via-charcoal/80 to-transparent pointer-events-none" />

      {/* Violet glow blob behind demo panel area */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 translate-x-1/4 bg-violet/[0.06] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-secondary/[0.04] rounded-full blur-[100px] pointer-events-none" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-violet/10 border border-violet/20 rounded px-3 py-1.5 mb-6"
            >
              <Video size={14} className="text-violet" />
              <span className="text-xs font-medium text-violet font-mono">Camera-based AI interviews</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08] text-balance"
            >
              Placement prep{" "}
              <br className="hidden sm:block" />
              <span className="gradient-text">built for engineers</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-slate-400 leading-relaxed max-w-lg"
            >
              Face a real camera-based interview. Read the question, answer out loud, and get instant feedback on your voice, body language, and content — just like the real thing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg" icon={<ArrowRight size={18} />}>
                  Start Free Trial
                </Button>
              </a>
              <a href="/enterprise">
                <Button
                  variant="outline"
                  size="lg"
                  icon={<Play size={16} />}
                  className="border-white/20 text-white hover:bg-white/10 hover:border-violet/40 hover:text-violet-light"
                >
                  Watch Demo
                </Button>
              </a>
            </motion.div>

            {/* Stats — even 4-column grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 grid grid-cols-4 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                >
                  <span className="text-2xl font-bold text-white font-mono tracking-tight block">
                    {stat.value}
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5 block">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Video interview mockup — distinct card with glow */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              {/* Glow behind panel */}
              <div className="absolute -inset-4 bg-gradient-to-br from-violet/10 via-transparent to-secondary/5 rounded-2xl blur-xl pointer-events-none" />

              <div className="relative rounded-lg overflow-hidden border border-white/[0.08] bg-[#1a1f27] shadow-2xl shadow-violet/10">
                {/* Top bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#141820] border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-violet rounded flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold font-mono">E</span>
                    </div>
                    <span className="text-xs font-bold text-white">Technical Interview</span>
                    <span className="px-1.5 py-0.5 bg-violet/15 text-violet-light text-[9px] font-mono rounded">Level 3</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-red-500/20 rounded border border-red-500/30">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[10px] font-mono font-bold text-red-400">REC</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">07:42</span>
                  </div>
                </div>

                <div className="flex">
                  {/* Main video area */}
                  <div className="flex-1 relative min-h-[280px]">
                    {/* Question display */}
                    <div className="absolute top-3 left-3 right-3 z-10">
                      <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                        <div className="text-[9px] font-mono text-violet-light mb-1">QUESTION 3 OF 5</div>
                        <p className="text-xs text-white leading-relaxed">
                          Tell me about a time you had to debug a critical production issue. What was your approach and what was the outcome?
                        </p>
                      </div>
                    </div>

                    {/* Camera preview */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f27] to-[#141820] flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-violet/15 border-2 border-violet/25 flex items-center justify-center">
                        <span className="text-3xl font-bold text-white/40 font-mono">PS</span>
                      </div>
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2 py-1 bg-black/40 rounded text-[9px] text-white/60">
                        <Video size={10} />
                        <span>Camera On</span>
                      </div>
                    </div>

                    {/* Mini PiP */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 }}
                      className="absolute bottom-3 right-3 w-20 h-14 rounded border-2 border-white/20 bg-[#141820] overflow-hidden card-shadow-md z-10"
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <Video size={12} className="text-white/20" />
                      </div>
                      <div className="absolute bottom-0.5 right-1 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    </motion.div>
                  </div>

                  {/* Right sidebar — live analysis */}
                  <div className="w-[130px] bg-[#141820] border-l border-white/[0.06] p-3 space-y-3 hidden md:block">
                    <div className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">Live Analysis</div>

                    {/* Waveform */}
                    <div className="bg-[#1a1f27] rounded p-2 border border-white/[0.04]">
                      <div className="text-[8px] font-mono text-slate-500 mb-1">VOICE</div>
                      <div className="flex items-end gap-[2px] h-6">
                        {waveformHeights.map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-violet/40 rounded-t transition-all duration-100"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Analysis tags */}
                    <div className="space-y-1.5">
                      {analysisTags.map((tag, i) => (
                        <motion.div
                          key={tag.text}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: analysisStep === i ? 1 : 0.5 }}
                          transition={{ duration: 0.3 }}
                          className="flex items-center gap-1.5 px-2 py-1 bg-[#1a1f27] rounded border border-white/[0.04]"
                        >
                          <tag.icon size={9} className={analysisStep === i ? tag.color : "text-slate-500"} />
                          <span className={`text-[8px] font-mono ${analysisStep === i ? "text-white" : "text-slate-400"}`}>
                            {tag.text}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Confidence meter — mint for success */}
                    <div className="bg-[#1a1f27] rounded p-2 border border-white/[0.04]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[8px] font-mono text-slate-500">CONFIDENCE</span>
                        <span className="text-[8px] font-mono text-secondary font-bold">87%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-secondary rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "87%" }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Eye contact — mint */}
                    <div className="bg-[#1a1f27] rounded p-2 border border-white/[0.04]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[8px] font-mono text-slate-500">EYE CONTACT</span>
                        <span className="text-[8px] font-mono text-secondary font-bold">92%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-secondary/70 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "92%" }}
                          transition={{ duration: 1.5, delay: 0.7 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom bar */}
                <div className="px-4 py-2.5 bg-[#141820] border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-500 font-mono">
                      Q3 of 5 · <span className="text-violet-light">Answering</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-600 font-mono">Voice + Video captured</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Placement Readiness card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-5 left-4 bg-[#1a1f27] border border-white/[0.08] rounded-lg px-3 py-2 flex items-center gap-2 shadow-lg shadow-black/30 z-20"
              >
                <div className="w-6 h-6 rounded bg-secondary/20 flex items-center justify-center">
                  <span className="text-secondary text-xs font-bold">+</span>
                </div>
                <div>
                  <span className="text-xs font-medium text-white block">Placement Readiness</span>
                  <span className="text-[10px] text-slate-400 font-mono">Level 4 / 6 unlocked</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
