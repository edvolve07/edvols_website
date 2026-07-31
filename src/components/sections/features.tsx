"use client"

import { motion } from "framer-motion"
import { Mic, Code2, Calculator, MessageSquare, FileText, BarChart3, Video, Eye, Brain } from "lucide-react"

const modules = [
  {
    id: "interviews",
    title: "24 AI Interviews",
    description: "Face a real camera-based interview. Read the question, answer out loud, and get instant feedback on your voice, body language, and content — just like the real thing.",
    icon: Mic,
    color: "#1B4332",
    span: "col-span-1 lg:col-span-2",
    metrics: [
      { label: "Types", value: "8" },
      { label: "Avg. Duration", value: "22m" },
      { label: "Questions/session", value: "12" },
    ],
    mockContent: (
      <div className="space-y-2">
        {/* Question as text */}
        <div className="p-2 rounded bg-white border border-gray-200/60">
          <div className="text-[8px] font-mono text-secondary mb-0.5">QUESTION 3 OF 5</div>
          <p className="text-[10px] text-text leading-relaxed">Tell me about a time you led a team through a difficult technical challenge.</p>
        </div>
        {/* Camera preview placeholder */}
        <div className="flex gap-2">
          <div className="flex-1 h-16 bg-white-mid rounded border border-gray-200/60 flex items-center justify-center relative">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-[8px] font-bold text-text/50 font-mono">PS</span>
            </div>
            <div className="absolute bottom-1 left-1.5 flex items-center gap-1 text-[7px] text-text/40">
              <Video size={7} /> Camera On
            </div>
            <div className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          </div>
          <div className="w-16 space-y-1">
            <div className="p-1 bg-white rounded border border-white/5 flex items-center gap-1">
              <Mic size={7} className="text-secondary" />
              <div className="h-1 flex-1 bg-gray-50/80 rounded-full overflow-hidden"><div className="h-full w-[70%] bg-secondary/40 rounded-full" /></div>
            </div>
            <div className="p-1 bg-white rounded border border-white/5 flex items-center gap-1">
              <Eye size={7} className="text-blue-400" />
              <span className="text-[7px] text-text/50 font-mono">92%</span>
            </div>
            <div className="p-1 bg-white rounded border border-white/5 flex items-center gap-1">
              <Brain size={7} className="text-amber-400" />
              <span className="text-[7px] text-text/50 font-mono">87%</span>
            </div>
          </div>
        </div>
        {/* Feedback */}
        <div className="p-1.5 rounded bg-primary/5 border border-primary/10 text-[9px] text-primary font-mono">
          Voice: Clear · Eye contact: Strong · Content: STAR format detected
        </div>
      </div>
    ),
  },
  {
    id: "coding",
    title: "Programming Platform",
    description: "DSA problems with multi-language support, AI code evaluation, and time complexity analysis.",
    icon: Code2,
    color: "#52B788",
    span: "col-span-1",
    metrics: [
      { label: "Languages", value: "7" },
      { label: "Problems", value: "500+" },
    ],
    mockContent: (
      <div className="font-mono text-[11px] leading-relaxed">
        <div className="text-blue-500">def twoSum(nums, target):</div>
        <div className="text-slate-600 pl-3">seen = {"{}"}</div>
        <div className="text-slate-600 pl-3">for i, n in enumerate(nums):</div>
        <div className="text-slate-600 pl-6">if target - n in seen:</div>
        <div className="text-green-600 pl-9">return [seen[target-n], i]</div>
        <div className="text-slate-600 pl-6">seen[n] = i</div>
        <div className="mt-2 text-secondary text-[10px]">✓ O(n) time · O(n) space · All tests passed</div>
      </div>
    ),
  },
  {
    id: "aptitude",
    title: "Aptitude & Reasoning",
    description: "Quantitative, logical, verbal — with timed tests modeled after TCS, Infosys, Wipro patterns.",
    icon: Calculator,
    color: "#2D6A4F",
    span: "col-span-1",
    metrics: [
      { label: "Questions", value: "520+" },
      { label: "Timed Tests", value: "50+" },
    ],
    mockContent: (
      <div className="space-y-2">
        <div className="text-[10px] font-mono text-text-tertiary">QUANTITATIVE — Q.14</div>
        <div className="text-xs text-text">A pipe can fill a tank in 12 hours. Another pipe can empty it in 18 hours. If both are opened simultaneously, the tank will be full in:</div>
        <div className="flex flex-wrap gap-2 mt-2">
          {["24 hrs", "30 hrs", "36 hrs", "42 hrs"].map((opt, i) => (
            <span key={opt} className={`text-[10px] px-2 py-1 rounded border font-mono ${i === 2 ? "border-secondary bg-secondary/10 text-secondary" : "border-border text-text-secondary"}`}>{opt}</span>
          ))}
        </div>
        <div className="text-[10px] text-secondary font-mono mt-1">✓ Answer: 36 hrs · 73% students got this right</div>
      </div>
    ),
  },
  {
    id: "communication",
    title: "Communication Skills",
    description: "AI speech analysis for pronunciation, fluency, group discussions, and professional email writing.",
    icon: MessageSquare,
    color: "#1B4332",
    span: "col-span-1",
    metrics: [
      { label: "Speech Analysis", value: "Real-time" },
      { label: "GD Simulation", value: "Yes" },
    ],
    mockContent: (
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
            <MessageSquare size={14} className="text-secondary" />
          </div>
          <div className="flex-1">
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <div className="h-full w-[78%] bg-secondary rounded-full" />
            </div>
          </div>
          <span className="text-[10px] font-mono text-secondary font-bold">78%</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[10px]">
          <div className="text-center p-1.5 rounded bg-white-mid border border-border-light">
            <div className="font-bold text-text">82%</div>
            <div className="text-text-tertiary">Fluency</div>
          </div>
          <div className="text-center p-1.5 rounded bg-white-mid border border-border-light">
            <div className="font-bold text-text">75%</div>
            <div className="text-text-tertiary">Clarity</div>
          </div>
          <div className="text-center p-1.5 rounded bg-white-mid border border-border-light">
            <div className="font-bold text-text">71%</div>
            <div className="text-text-tertiary">Tone</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "resume",
    title: "Resume Builder + ATS",
    description: "ATS-optimized resume builder with real-time compatibility scoring and AI improvement suggestions.",
    icon: FileText,
    color: "#40916C",
    span: "col-span-1",
    metrics: [
      { label: "Templates", value: "6" },
      { label: "ATS Score", value: "Real-time" },
    ],
    mockContent: (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono font-bold text-text-tertiary">ATS COMPATIBILITY</span>
          <span className="text-sm font-bold font-mono text-secondary">84/100</span>
        </div>
        <div className="space-y-1.5">
          {[
            { label: "Format", score: 92 },
            { label: "Keywords", score: 78 },
            { label: "Sections", score: 88 },
            { label: "Impact", score: 76 },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="text-[10px] text-text-tertiary w-14">{item.label}</span>
              <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-secondary rounded-full" style={{ width: `${item.score}%` }} />
              </div>
              <span className="text-[10px] font-mono text-text-secondary w-6 text-right">{item.score}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "analytics",
    title: "Placement Analytics",
    description: "Skill gap analysis, progress tracking, placement readiness scoring, and institution-wide dashboards.",
    icon: BarChart3,
    color: "#1B4332",
    span: "col-span-1 lg:col-span-2",
    metrics: [
      { label: "Metrics Tracked", value: "40+" },
      { label: "Readiness Score", value: "AI-driven" },
    ],
    mockContent: (
      <div className="space-y-2">
        <div className="text-[10px] font-mono text-text-tertiary mb-1">PLACEMENT READINESS</div>
        <div className="flex items-end gap-1 h-12">
          {[35, 42, 48, 55, 62, 68, 74, 81, 84, 87, 89, 91].map((h, i) => (
            <div key={i} className="flex-1 bg-secondary/20 rounded-t" style={{ height: `${h}%` }}>
              {i === 11 && <div className="w-full h-full bg-secondary rounded-t" />}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[9px] font-mono text-text-tertiary">
          <span>Jan</span>
          <span>Dec</span>
        </div>
      </div>
    ),
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 md:py-32 bg-bg-alt overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded px-3 py-1.5 mb-4">
            <span className="text-xs font-medium text-primary font-mono">ALL-IN-ONE PLATFORM</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Everything you need. <span className="gradient-text">Nothing you don&apos;t.</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Six core modules, one platform. Each built for how engineering placements actually work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 auto-rows-auto">
          {modules.map((module, i) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`group bg-white rounded-lg border border-border p-5 card-shadow hover:border-primary/20 hover:card-shadow-md transition-all duration-300 ${module.span}`}
            >
              <div className="flex items-start justify-between gap-2 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: module.color + "10" }}
                >
                  <module.icon size={20} style={{ color: module.color }} />
                </div>
                <div className="flex flex-wrap justify-end gap-x-3 gap-y-1">
                  {module.metrics.map((m) => (
                    <div key={m.label} className="text-right">
                      <div className="text-[10px] text-text-tertiary">{m.label}</div>
                      <div className="text-xs font-bold font-mono text-text">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="text-base font-bold text-text mb-1.5">{module.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">{module.description}</p>

              <div className="bg-white-mid rounded-lg p-3 border border-border-light">
                {module.mockContent}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
