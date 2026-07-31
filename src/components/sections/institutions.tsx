"use client"

import { motion } from "framer-motion"
import { Building2, BarChart3, Users, ArrowRight, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "200+", label: "Institutions" },
  { value: "20K+", label: "Students" },
  { value: "95%", label: "Readiness" },
]

const departmentData = [
  { name: "CSE", students: 240, avg: 84, ready: 78 },
  { name: "ECE", students: 180, avg: 79, ready: 71 },
  { name: "EEE", students: 120, avg: 76, ready: 68 },
  { name: "ME", students: 150, avg: 72, ready: 62 },
]

export function InstitutionsSection() {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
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
            <div className="inline-flex items-center gap-2 bg-gray-100/80 border border-gray-200/60 rounded px-4 py-1.5 mb-5">
              <Building2 size={14} className="text-green-400" />
              <span className="text-sm font-medium text-text/80">For Institutions</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text leading-[1.1] text-balance mb-5">
              Enterprise placement management
            </h2>
            <p className="text-lg text-text/60 leading-relaxed mb-8">
              Comprehensive dashboards, analytics, and management tools for colleges, universities, and training institutes.
            </p>

            <div className="flex flex-wrap gap-6 sm:gap-8 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                >
                  <div className="text-3xl font-bold text-text font-mono">{stat.value}</div>
                  <div className="text-sm text-text/50">{stat.label}</div>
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
                  <div className="w-9 h-9 rounded-lg bg-gray-50/80 border border-gray-200/60 flex items-center justify-center shrink-0 group-hover:bg-gray-100/80 transition-colors">
                    <item.icon size={16} className="text-green-400" />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-text">{item.title}</span>
                    <span className="block text-sm text-text/40 mt-0.5">{item.desc}</span>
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
                <Button variant="ghost" size="lg" className="text-text border border-gray-200 hover:bg-gray-100/80">
                  Talk to Sales
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Coded institution dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-lg border border-border card-shadow-lg overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white-mid border-b border-border">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded border border-border text-[11px] text-text-secondary font-mono">
                    app.edvols.in/admin/dashboard
                  </div>
                </div>
              </div>

              <div className="flex min-h-85">
                {/* Sidebar */}
                <div className="w-35 bg-white border-r border-white/5 p-3 hidden md:block">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 bg-secondary rounded flex items-center justify-center">
                      <span className="text-primary text-[10px] font-bold font-mono">E</span>
                    </div>
                    <span className="text-[10px] font-bold text-text">EDVOLS</span>
                  </div>
                  <nav className="space-y-0.5">
                    {["Dashboard", "Students", "Departments", "Reports", "Settings"].map((item, i) => (
                      <div
                        key={item}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded text-[10px] ${
                          i === 0 ? "bg-secondary/15 text-secondary" : "text-text-secondary"
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </nav>
                </div>

                {/* Main content */}
                <div className="flex-1 p-4 bg-white-mid">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-xs font-bold text-text">Institution Dashboard</div>
                      <div className="text-[9px] text-text-tertiary">VIT Vellore · Placement Cell</div>
                    </div>
                    <div className="px-2 py-1 bg-secondary text-text rounded text-[9px] font-mono">Admin</div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { label: "Total Students", value: "690", color: "#1B4332" },
                      { label: "Avg. Readiness", value: "76%", color: "#52B788" },
                      { label: "Placement Rate", value: "78%", color: "#2D6A4F" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white rounded p-2 border border-border">
                        <div className="text-[8px] text-text-tertiary">{stat.label}</div>
                        <div className="text-sm font-bold font-mono" style={{ color: stat.color }}>{stat.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Department table */}
                  <div className="bg-white rounded border border-border overflow-hidden">
                    <div className="px-3 py-2 border-b border-border-light">
                      <span className="text-[9px] font-mono font-bold text-text-tertiary">DEPARTMENT PERFORMANCE</span>
                    </div>
                    <div className="divide-y divide-border-light">
                      {departmentData.map((dept) => (
                        <div key={dept.name} className="flex items-center gap-3 px-3 py-2">
                          <span className="text-[10px] font-mono font-bold text-text w-10">{dept.name}</span>
                          <span className="text-[10px] text-text-secondary flex-1">{dept.students} students</span>
                          <div className="w-16">
                            <div className="h-1 bg-border rounded-full overflow-hidden">
                              <div className="h-full bg-secondary rounded-full" style={{ width: `${dept.avg}%` }} />
                            </div>
                          </div>
                          <span className="text-[10px] font-mono font-bold text-secondary w-8 text-right">{dept.avg}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Data privacy note */}
            <div className="mt-4 flex items-center gap-2 px-3 py-2 bg-gray-50/80 rounded border border-gray-200/60">
              <Shield size={12} className="text-green-400 shrink-0" />
              <span className="text-[10px] text-text/50 font-mono">
                All data encrypted at rest and in transit · SOC 2 Type II · GDPR compliant
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
