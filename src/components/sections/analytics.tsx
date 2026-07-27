"use client"

import { motion } from "framer-motion"
import { BarChart3, TrendingUp, Target, AlertTriangle, Users, Building2, Sparkles } from "lucide-react"

const metrics = [
  { icon: BarChart3, label: "Interview Score", value: "87%", change: "+12%", color: "#123D32" },
  { icon: TrendingUp, label: "Coding Score", value: "92%", change: "+8%", color: "#2F7D5B" },
  { icon: Target, label: "Readiness", value: "84%", change: "+15%", color: "#1A5743" },
]

export function AnalyticsSection() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-primary/[0.02] to-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Analytics</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text leading-[1.1] text-balance mb-5">
                Data that drives placement
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                Comprehensive dashboards with actionable insights for students, faculty, and institutions.
              </p>
            </motion.div>

            <div className="space-y-3">
              {[
                { icon: BarChart3, title: "Interview Performance", desc: "Track scores across all 8 interview types", color: "#123D32" },
                { icon: AlertTriangle, title: "Skill Gap Analysis", desc: "Identify areas needing improvement", color: "#2F7D5B" },
                { icon: TrendingUp, title: "Progress Tracking", desc: "Monitor improvement over time", color: "#1A5743" },
                { icon: Target, title: "Placement Readiness", desc: "Know exactly when you're ready", color: "#123D32" },
                { icon: Building2, title: "Department Analytics", desc: "Institution-wide performance views", color: "#2F7D5B" },
                { icon: Users, title: "Student Insights", desc: "Individual student performance data", color: "#1A5743" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: item.color + "10" }}
                  >
                    <item.icon size={14} style={{ color: item.color }} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text">{item.title}</h4>
                    <p className="text-xs text-text-secondary">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden card-shadow-2xl border border-border/50"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-gray-50 to-gray-100 relative">
                <img
                  src="/product-images/analytics/student-dashboard.png"
                  alt="EDVOLS Student Analytics Dashboard"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              </div>
            </motion.div>

            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="absolute bg-white rounded-2xl p-4 card-shadow-lg border border-border"
                style={{
                  top: i === 0 ? '8%' : i === 1 ? '35%' : '62%',
                  right: i === 0 ? '-2%' : i === 1 ? '2%' : '-1%',
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: metric.color + "10" }}>
                    <metric.icon size={14} style={{ color: metric.color }} />
                  </div>
                  <span className="text-xs text-text-secondary">{metric.label}</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-text">{metric.value}</span>
                  <span className="text-xs font-semibold text-green-600">{metric.change}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
