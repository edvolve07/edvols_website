"use client"

import { motion } from "framer-motion"
import { FileText, ScanLine, Sparkles, CheckCircle } from "lucide-react"

const features = [
  { icon: FileText, title: "Drag & Drop Builder", desc: "Create professional resumes with our intuitive builder. Choose from ATS-optimized templates.", color: "#1B4332" },
  { icon: ScanLine, title: "ATS Score Analysis", desc: "Get your resume analyzed against real ATS systems. Know exactly how recruiters will see it.", color: "#2F7D5B" },
  { icon: Sparkles, title: "AI Improvements", desc: "Receive AI-powered suggestions to improve content, keywords, formatting, and impact.", color: "#1A5743" },
  { icon: CheckCircle, title: "Recruiter Friendly", desc: "Ensure your resume passes screening with optimized sections and keywords.", color: "#123D32" },
]

export function ResumeSection() {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Coded resume mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="bg-white rounded-lg border border-border card-shadow-md overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border-b border-border/60">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded border border-border/50 text-[11px] text-text-tertiary font-mono">
                    app.edvols.in/resume/builder
                  </div>
                </div>
              </div>

              <div className="flex min-h-[340px]">
                {/* Resume preview */}
                <div className="flex-1 p-4 border-r border-border/50">
                  <div className="bg-white rounded border border-border p-4 text-[10px] space-y-3">
                    <div className="text-center border-b border-border pb-2">
                      <div className="text-sm font-bold text-text">Priya Sharma</div>
                      <div className="text-[9px] text-text-tertiary mt-0.5">priya.sharma@email.com · +91 98765 43210 · Bengaluru</div>
                    </div>
                    <div>
                      <div className="text-[9px] font-bold text-primary uppercase tracking-wider mb-1">Education</div>
                      <div className="text-text-secondary">B.Tech CSE · SRM Chennai · 8.5 CGPA</div>
                    </div>
                    <div>
                      <div className="text-[9px] font-bold text-primary uppercase tracking-wider mb-1">Experience</div>
                      <div className="text-text-secondary">SDE Intern · Infosys · Jun-Aug 2024</div>
                      <div className="text-[9px] text-text-tertiary mt-0.5">• Led microservices migration reducing latency by 40%</div>
                    </div>
                    <div>
                      <div className="text-[9px] font-bold text-primary uppercase tracking-wider mb-1">Skills</div>
                      <div className="text-text-secondary">Python, Java, React, Node.js, PostgreSQL, Redis</div>
                    </div>
                  </div>
                </div>

                {/* ATS Analysis panel */}
                <div className="w-[180px] p-4 bg-background">
                  <div className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-wider mb-3">ATS Analysis</div>
                  
                  {/* Overall score */}
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold font-mono text-secondary">87</div>
                    <div className="text-[9px] text-text-tertiary">/100</div>
                    <div className="text-[9px] font-mono text-secondary mt-0.5">GOOD</div>
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-2.5">
                    {[
                      { label: "Format", score: 92 },
                      { label: "Keywords", score: 84 },
                      { label: "Sections", score: 88 },
                      { label: "Impact", score: 79 },
                      { label: "Length", score: 95 },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[9px] text-text-secondary">{item.label}</span>
                          <span className="text-[9px] font-mono font-bold text-text">{item.score}</span>
                        </div>
                        <div className="h-1 bg-border rounded-full overflow-hidden">
                          <div className="h-full bg-secondary rounded-full" style={{ width: `${item.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* AI Suggestions */}
                  <div className="mt-4 p-2 bg-white rounded border border-border">
                    <div className="text-[9px] font-mono font-bold text-primary mb-1">AI SUGGESTIONS</div>
                    <div className="space-y-1">
                      <div className="text-[8px] text-text-secondary">• Add quantified achievements</div>
                      <div className="text-[8px] text-text-secondary">• Include more keywords</div>
                      <div className="text-[8px] text-text-secondary">• Strengthen action verbs</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
              <span className="text-xs font-medium text-primary font-mono">RESUME BUILDER</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
              Build a resume that gets you hired
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              AI-powered resume builder with ATS optimization, smart suggestions, and industry-specific templates.
            </p>

            <div className="space-y-4">
              {features.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: item.color + "10" }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text mb-0.5">{item.title}</h4>
                    <p className="text-xs text-text-secondary">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
