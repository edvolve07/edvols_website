"use client"

import { motion } from "framer-motion"
import { Calculator, Brain, BookOpen, Clock, CheckCircle2 } from "lucide-react"

const categories = [
  { icon: Calculator, title: "Quantitative", desc: "Number systems, percentages, profit & loss, time & work, probability.", color: "#1B4332", questions: "200+" },
  { icon: Brain, title: "Logical Reasoning", desc: "Puzzles, series, coding-decoding, syllogisms, blood relations.", color: "#2D6A4F", questions: "150+" },
  { icon: BookOpen, title: "Verbal Ability", desc: "Reading comprehension, sentence correction, vocabulary, grammar.", color: "#1A5743", questions: "120+" },
  { icon: Clock, title: "Timed Assessments", desc: "Practice under real exam pressure with configurable timers.", color: "#123D32", questions: "50+" },
]

const companies = ["TCS", "Infosys", "Wipro", "Cognizant", "HCL", "Tech Mahindra", "Capgemini", "Mindtree"]

export function AptitudeSection() {
  return (
    <section className="relative py-24 md:py-32 bg-bg-alt overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
            <span className="text-xs font-medium text-primary font-mono">APTITUDE</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Ace your aptitude tests
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Comprehensive aptitude preparation with quantitative, logical, and verbal reasoning — all with AI-powered analytics.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Category cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-lg p-5 card-shadow border border-border group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: cat.color + "10" }}
                >
                  <cat.icon size={20} style={{ color: cat.color }} />
                </div>
                <h3 className="text-sm font-bold text-text mb-1">{cat.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-2">{cat.desc}</p>
                <div className="text-xs font-semibold text-primary font-mono">{cat.questions} Questions</div>
              </motion.div>
            ))}
          </div>

          {/* Coded aptitude test mockup */}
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
                    app.edvols.in/aptitude/assessment
                  </div>
                </div>
              </div>

              <div className="p-5">
                {/* Timer and progress */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-text-tertiary">TCS Pattern Test</span>
                    <span className="px-1.5 py-0.5 bg-secondary/10 text-secondary text-[10px] font-mono font-bold rounded">Q.14 of 30</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 rounded border border-red-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[11px] font-mono font-bold text-red-600">14:32</span>
                  </div>
                </div>

                {/* Question */}
                <div className="mb-4">
                  <div className="text-[10px] font-mono text-text-tertiary mb-2">QUANTITATIVE — Q.14</div>
                  <p className="text-sm text-text leading-relaxed">
                    A pipe can fill a tank in 12 hours. Another pipe can empty it in 18 hours. If both are opened simultaneously, the tank will be full in:
                  </p>
                </div>

                {/* Options */}
                <div className="space-y-2 mb-5">
                  {[
                    { label: "A", value: "24 hrs", correct: false },
                    { label: "B", value: "30 hrs", correct: false },
                    { label: "C", value: "36 hrs", correct: true },
                    { label: "D", value: "42 hrs", correct: false },
                  ].map((opt) => (
                    <div
                      key={opt.label}
                      className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                        opt.correct
                          ? "border-secondary bg-secondary/5"
                          : "border-border hover:border-primary/20 hover:bg-primary/5"
                      }`}
                    >
                      <div className={`w-7 h-7 rounded flex items-center justify-center text-[10px] font-bold font-mono ${
                        opt.correct ? "bg-secondary text-text" : "bg-white-mid text-text-secondary border border-border-light"
                      }`}>
                        {opt.correct ? <CheckCircle2 size={12} /> : opt.label}
                      </div>
                      <span className={`text-xs font-mono ${opt.correct ? "text-secondary font-bold" : "text-text-secondary"}`}>
                        {opt.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stats bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white-mid rounded-lg border border-border-light">
                  <div className="flex items-center gap-4 text-[10px] text-text-tertiary font-mono">
                    <span>Attempted: <span className="text-text font-bold">13/14</span></span>
                    <span>Correct: <span className="text-secondary font-bold">11</span></span>
                    <span>Accuracy: <span className="text-primary font-bold">85%</span></span>
                  </div>
                  <span className="text-[10px] text-secondary font-mono font-bold">73% got this right</span>
                </div>
              </div>
            </div>

            {/* Company patterns */}
            <div className="mt-4 p-4 bg-white rounded-lg border border-border card-shadow">
              <div className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-wider mb-3">Company Patterns</div>
              <div className="flex flex-wrap gap-2">
                {companies.map((company) => (
                  <span key={company} className="text-[11px] font-medium bg-white-mid px-2.5 py-1 rounded border border-border-light text-text-secondary font-mono">
                    {company}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
