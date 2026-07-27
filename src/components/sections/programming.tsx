"use client"

import { motion } from "framer-motion"
import { Code2, Terminal, Trophy, TrendingUp, CheckCircle, Sparkles } from "lucide-react"

const features = [
  { icon: Code2, title: "Multi-Language", desc: "Python, Java, C++, JavaScript" },
  { icon: Terminal, title: "Online Compiler", desc: "Run code in browser" },
  { icon: TrendingUp, title: "Difficulty Levels", desc: "Easy to Hard problems" },
  { icon: Trophy, title: "Leaderboard", desc: "Compete with peers" },
  { icon: CheckCircle, title: "AI Evaluation", desc: "Instant feedback" },
]

export function ProgrammingSection() {
  return (
    <section className="relative py-24 md:py-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: "32px 32px" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 mb-5">
              <Code2 size={14} className="text-green-400" />
              <span className="text-sm font-medium text-white/80">Programming</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1] text-balance mb-5">
              Code your way to placement
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              Practice coding problems with multi-language support, AI evaluation, and real-time performance tracking.
            </p>

            <div className="space-y-3">
              {features.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
                    <item.icon size={16} className="text-green-400" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-white">{item.title}</span>
                    <span className="text-sm text-white/40 ml-2">{item.desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden border border-white/10 card-shadow-lg">
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                </div>
                <span className="text-xs text-white/40 ml-2">solution.py</span>
              </div>
              <div className="bg-slate-950 p-5 font-mono text-sm leading-relaxed">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <p className="text-green-400"># Two Sum Problem</p>
                  <p className="text-blue-400">def <span className="text-yellow-300">two_sum</span>(nums, target):</p>
                  <p className="text-slate-300 pl-4">seen = {"{}"}</p>
                  <p className="text-slate-300 pl-4">for i, num in enumerate(nums):</p>
                  <p className="text-slate-300 pl-8">comp = target - num</p>
                  <p className="text-slate-300 pl-8">if comp in seen:</p>
                  <p className="text-green-400 pl-12">return [seen[comp], i]</p>
                  <p className="text-slate-300 pl-8">seen[num] = i</p>
                  <p className="text-slate-500 mt-3"># AI Evaluation: Time O(n), Space O(n) ✓</p>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="absolute -bottom-4 -right-4 bg-green-500 rounded-xl px-4 py-2.5 flex items-center gap-2 card-shadow-lg"
            >
              <Sparkles size={16} className="text-white" />
              <span className="text-sm font-bold text-white">92% Score</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
