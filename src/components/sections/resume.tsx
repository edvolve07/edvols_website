"use client"

import { motion } from "framer-motion"
import { FileText, ScanLine, Sparkles, CheckCircle, ArrowRight } from "lucide-react"
import { ProductScreenshot } from "@/components/ui/product-screenshot"

export function ResumeSection() {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <ProductScreenshot
              title="Resume Builder"
              image="/product-images/resume/resume-builder.png"
              alt="EDVOLS Resume Builder Interface"
              caption="ATS-optimized templates with AI-powered suggestions"
              highlight="ATS Optimized"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <p className="text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Resume Builder</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text leading-[1.1] text-balance mb-5">
              Build a resume that gets you hired
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              AI-powered resume builder with ATS optimization, smart suggestions, and industry-specific templates.
            </p>

            <div className="space-y-4">
              {[
                { icon: FileText, title: "Drag & Drop Builder", desc: "Create professional resumes with our intuitive builder. Choose from ATS-optimized templates.", color: "#123D32" },
                { icon: ScanLine, title: "ATS Score Analysis", desc: "Get your resume analyzed against real ATS systems. Know exactly how recruiters will see it.", color: "#2F7D5B" },
                { icon: Sparkles, title: "AI Improvements", desc: "Receive AI-powered suggestions to improve content, keywords, formatting, and impact.", color: "#1A5743" },
                { icon: CheckCircle, title: "Recruiter Friendly", desc: "Ensure your resume passes screening with optimized sections and keywords.", color: "#123D32" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: item.color + "10" }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-text mb-0.5">{item.title}</h4>
                    <p className="text-sm text-text-secondary">{item.desc}</p>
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
