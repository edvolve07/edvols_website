"use client"

import { motion, AnimatePresence, useInView } from "framer-motion"
import { ArrowRight, Video, Mic, Eye, Brain, Wifi, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"

const stats = [
  { value: 20847, label: "Students placed", decimals: 0 },
  { value: 214, label: "Partner institutions", decimals: 0 },
  { value: 89, label: "Avg. readiness", suffix: "%", decimals: 0 },
  { value: 4.2, label: "Avg. interview score", decimals: 1 },
]

const interviewQuestions = [
  {
    title: "DEBUGGING",
    question:
      "Tell me about a time you had to debug a critical production issue. What was your approach and what was the outcome?",
  },
  {
    title: "SYSTEM DESIGN",
    question:
      "How would you design a URL shortener that can handle 10 million requests a day? Walk me through your approach.",
  },
  {
    title: "DATA STRUCTURES",
    question:
      "Given a large dataset, how would you find the top 10 most frequently occurring elements with minimal memory usage?",
  },
  {
    title: "CODING",
    question:
      "Explain how you would optimise a slow SQL query that is causing a page to load 8 seconds slower than the target.",
  },
  {
    title: "BEHAVIOURAL",
    question:
      "Describe a situation where you disagreed with a teammate on a technical decision. How did you handle it?",
  },
  {
    title: "PROJECTS",
    question:
      "Walk me through your most challenging project. What were the biggest technical hurdles you overcame?",
  },
]

interface AnimatedNumberProps {
  target: number
  decimals?: number
  suffix?: string
  delay?: number
}

function AnimatedNumber({ target, decimals = 0, suffix = "", delay = 0 }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-20px" })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frame: number
    const start = performance.now() + delay * 1000
    const duration = 1800
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, target, delay])

  return (
    <span ref={ref}>
      {value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  )
}

export function HeroSection() {
  const [analysisStep, setAnalysisStep] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(2)
  const [waveformHeights, setWaveformHeights] = useState<number[]>(Array(20).fill(30))

  useEffect(() => {
    const timer = setInterval(() => {
      setAnalysisStep((prev) => (prev + 1) % 4)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setQuestionIndex((prev) => (prev + 1) % interviewQuestions.length)
    }, 3500)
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
    { icon: Eye, text: "Analyzing expression...", color: "text-primary-light" },
    { icon: Brain, text: "Evaluating content...", color: "text-secondary" },
    { icon: Wifi, text: "Processing response...", color: "text-primary-light" },
  ]

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative container-layout py-20 md:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="section-badge bg-primary/10 border-primary/20 mb-6"
            >
              <Video size={14} className="text-primary" />
              <span className="section-badge-text">Camera-based AI interviews</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.08] text-balance"
            >
              Placement prep{" "}
              <br className="hidden sm:block" />
              <span className="text-primary">built for engineers</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-text-secondary leading-relaxed max-w-lg"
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
                  Get Started
                </Button>
              </a>
              <a href="/enterprise">
                <Button
                  variant="outline"
                  size="lg"
                  icon={<Play size={16} />}
                >
                  For Institutions
                </Button>
              </a>
            </motion.div>

            {/* Stats — even 4-column grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-6"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                >
                  <span className="text-2xl font-bold text-text font-mono tracking-tight block">
                    <AnimatedNumber target={stat.value} decimals={stat.decimals} suffix={stat.suffix ?? ""} delay={0.7 + i * 0.15} />
                  </span>
                  <span className="text-[11px] text-text-tertiary mt-0.5 block">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Video interview mockup — white card with subtle shadow */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              <div className="relative rounded-lg overflow-hidden card-base card-shadow-lg">
                {/* Top bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border-b border-border">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-primary rounded flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold font-mono">E</span>
                    </div>
                    <span className="text-xs font-bold text-text">Technical Interview</span>
                    <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[9px] font-mono rounded">Level 3</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-red-50 rounded border border-red-200">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[10px] font-mono font-bold text-red-600">REC</span>
                    </div>
                    <span className="text-[10px] font-mono text-text-tertiary">07:42</span>
                  </div>
                </div>

                <div className="flex">
                  {/* Main video area */}
                  <div className="flex-1 relative min-h-70">
                    {/* Question display */}
                    <div className="absolute top-3 left-3 right-3 z-10">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-border shadow-sm">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={questionIndex}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="text-[9px] font-mono text-primary font-bold mb-1">
                              QUESTION {questionIndex + 1} OF {interviewQuestions.length} —{" "}
                              {interviewQuestions[questionIndex].title}
                            </div>
                            <p className="text-xs text-text leading-relaxed">
                              {interviewQuestions[questionIndex].question}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Camera preview */}
                    <div className="absolute inset-0 bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                        <span className="text-3xl font-bold text-primary/30 font-mono">PS</span>
                      </div>
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2 py-1 bg-white/80 border border-border rounded text-[9px] text-text-tertiary">
                        <Video size={10} />
                        <span>Camera On</span>
                      </div>
                    </div>

                    {/* Mini PiP */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 }}
                      className="absolute bottom-3 right-3 w-20 h-14 rounded border-2 border-gray-200 bg-white overflow-hidden card-shadow-md z-10"
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <Video size={12} className="text-text-tertiary/40" />
                      </div>
                      <div className="absolute bottom-0.5 right-1 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    </motion.div>
                  </div>

                  {/* Right sidebar — live analysis */}
                  <div className="w-32.5 bg-gray-50 border-l border-border p-3 space-y-3 hidden md:block">
                    <div className="text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-wider">Live Analysis</div>

                    {/* Waveform */}
                    <div className="bg-white rounded p-2 border border-border">
                      <div className="text-[8px] font-mono text-text-tertiary mb-1">VOICE</div>
                      <div className="flex items-end gap-0.5 h-6">
                        {waveformHeights.map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-primary/30 rounded-t transition-all duration-100"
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
                          className="flex items-center gap-1.5 px-2 py-1 bg-white rounded border border-border"
                        >
                          <tag.icon size={9} className={analysisStep === i ? tag.color : "text-text-tertiary"} />
                          <span className={`text-[8px] font-mono ${analysisStep === i ? "text-text" : "text-text-tertiary"}`}>
                            {tag.text}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Confidence meter */}
                    <div className="bg-white rounded p-2 border border-border">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[8px] font-mono text-text-tertiary">CONFIDENCE</span>
                        <span className="text-[8px] font-mono text-secondary font-bold">87%</span>
                      </div>
                      <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-secondary rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "87%" }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Eye contact */}
                    <div className="bg-white rounded p-2 border border-border">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[8px] font-mono text-text-tertiary">EYE CONTACT</span>
                        <span className="text-[8px] font-mono text-secondary font-bold">92%</span>
                      </div>
                      <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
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
                <div className="px-4 py-2.5 bg-gray-50 border-t border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-text-tertiary font-mono">
                      Q{questionIndex + 1} of {interviewQuestions.length} · <span className="text-primary font-medium">Answering</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-text-tertiary font-mono">Voice + Video captured</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Placement Readiness card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-5 left-4 bg-white border border-border rounded-lg px-3 py-2 flex items-center gap-2 card-shadow z-20"
              >
                <div className="w-6 h-6 rounded bg-amber/10 flex items-center justify-center">
                  <span className="text-amber text-xs font-bold">+</span>
                </div>
                <div>
                  <span className="text-xs font-medium text-text block">Placement Readiness</span>
                  <span className="text-[10px] text-text-secondary font-mono">Level 4 / 6 unlocked</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
