"use client"

import { motion } from "framer-motion"
import { Route, Mic, FileText, ScanLine, Code2, Calculator, MessageSquare, BarChart3, Award, LayoutDashboard, ClipboardCheck, RotateCcw, ArrowRight } from "lucide-react"
import { FEATURES_DATA } from "@/lib/constants"
import { ProductScreenshot } from "@/components/ui/product-screenshot"

const iconMap: Record<string, React.ReactNode> = {
  Route: <Route size={20} />,
  Mic: <Mic size={20} />,
  FileText: <FileText size={20} />,
  ScanLine: <ScanLine size={20} />,
  Code2: <Code2 size={20} />,
  Calculator: <Calculator size={20} />,
  MessageSquare: <MessageSquare size={20} />,
  BarChart3: <BarChart3 size={20} />,
  Award: <Award size={20} />,
  LayoutDashboard: <LayoutDashboard size={20} />,
  ClipboardCheck: <ClipboardCheck size={20} />,
  RotateCcw: <RotateCcw size={20} />,
}

export function FeaturesSection() {
  const headline = FEATURES_DATA[0]
  const rest = FEATURES_DATA.slice(1)

  return (
    <section id="features" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Platform Overview</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text leading-[1.1] text-balance mb-6">
              Everything you need to get placed — in one platform
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-10">
              From AI interviews to resume optimization, EDVOLS covers every aspect of placement preparation with intelligent automation and real-time feedback.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {rest.map((feature, i) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
                  className="flex items-start gap-3 group"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: feature.color + "10" }}
                  >
                    <div style={{ color: feature.color }}>
                      {iconMap[feature.icon]}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text">{feature.title}</h4>
                    <p className="text-xs text-text-secondary leading-relaxed mt-0.5">{feature.description}</p>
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
          >
            <ProductScreenshot
              title="EDVOLS Dashboard"
              image="/product-images/dashboard/student-dashboard.png"
              alt="EDVOLS Student Dashboard Overview"
              caption="One platform for interviews, coding, aptitude, resume, and analytics"
              highlight="All-in-One"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
