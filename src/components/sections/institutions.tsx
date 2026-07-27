"use client"

import { motion } from "framer-motion"
import { Building2, BarChart3, Users, ArrowRight, Shield, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductScreenshot } from "@/components/ui/product-screenshot"

const stats = [
  { value: "200+", label: "Institutions" },
  { value: "20K+", label: "Students" },
  { value: "95%", label: "Readiness" },
]

export function InstitutionsSection() {
  return (
    <section className="relative py-24 md:py-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)`, backgroundSize: "40px 40px" }}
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
              <Building2 size={14} className="text-green-400" />
              <span className="text-sm font-medium text-white/80">For Institutions</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1] text-balance mb-5">
              Enterprise placement management
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              Comprehensive dashboards, analytics, and management tools for colleges, universities, and training institutes.
            </p>

            <div className="flex gap-8 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                >
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3 mb-10">
              {[
                { icon: Shield, title: "Master Admin", desc: "Complete institution control & analytics" },
                { icon: Users, title: "Placement Officer", desc: "Drive management & student readiness" },
                { icon: BarChart3, title: "HOD / Faculty", desc: "Department insights & student tracking" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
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

            <div className="flex flex-wrap gap-3">
              <a href="/enterprise">
                <Button variant="secondary" size="lg" icon={<ArrowRight size={18} />}>
                  Request Demo
                </Button>
              </a>
              <a href="/enterprise">
                <Button variant="ghost" size="lg" className="text-white border border-white/20 hover:bg-white/10">
                  Talk to Sales
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ProductScreenshot
              title="Institution Dashboard"
              image="/product-images/institution/dashboard.png"
              alt="EDVOLS Institution Management Dashboard"
              caption="Complete institution control with analytics and student management"
              highlight="Enterprise"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
