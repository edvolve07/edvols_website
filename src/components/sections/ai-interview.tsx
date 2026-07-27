"use client"

import { motion } from "framer-motion"
import { Users, Code2, Brain, Target, Layout, Crown, Zap, Award, Sparkles } from "lucide-react"
import { AI_INTERVIEW_TYPES } from "@/lib/constants"

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users size={18} />,
  Code2: <Code2 size={18} />,
  Brain: <Brain size={18} />,
  Target: <Target size={18} />,
  Layout: <Layout size={18} />,
  Crown: <Crown size={18} />,
  Zap: <Zap size={18} />,
  Award: <Award size={18} />,
}

const colorMap: Record<string, string> = {
  Users: "#123D32",
  Code2: "#2F7D5B",
  Brain: "#1A5743",
  Target: "#123D32",
  Layout: "#2F7D5B",
  Crown: "#1A5743",
  Zap: "#123D32",
  Award: "#2F7D5B",
}

export function AIInterviewSection() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-primary/[0.03] to-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-4 py-1.5 mb-4">
            <Sparkles size={14} className="text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text leading-[1.1] text-balance">
            24 interviews that feel real
          </h2>
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-3xl overflow-hidden card-shadow-2xl border border-border/50"
          >
            <div className="aspect-[21/9] bg-gradient-to-br from-gray-50 to-gray-100 relative">
              <img
                src="/product-images/interviews/interview-screen.png"
                alt="EDVOLS AI Interview Interface"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {AI_INTERVIEW_TYPES.slice(0, 4).map((interview, i) => (
              <motion.div
                key={interview.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="bg-white rounded-2xl p-4 card-shadow border border-border group hover:border-primary/20 transition-colors"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: (colorMap[interview.icon] || "#123D32") + "10" }}
                >
                  <span style={{ color: colorMap[interview.icon] || "#123D32" }}>
                    {iconMap[interview.icon]}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-text mb-1">{interview.type}</h4>
                <p className="text-xs text-text-secondary leading-relaxed">{interview.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
            {AI_INTERVIEW_TYPES.slice(4, 8).map((interview, i) => (
              <motion.div
                key={interview.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                className="bg-white rounded-2xl p-4 card-shadow border border-border group hover:border-primary/20 transition-colors"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: (colorMap[interview.icon] || "#123D32") + "10" }}
                >
                  <span style={{ color: colorMap[interview.icon] || "#123D32" }}>
                    {iconMap[interview.icon]}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-text mb-1">{interview.type}</h4>
                <p className="text-xs text-text-secondary leading-relaxed">{interview.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
