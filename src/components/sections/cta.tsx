"use client"

import { motion } from "framer-motion"
import { ArrowRight, Building2, User } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden bg-white">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Glow blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-primary/[0.05] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text mb-5 text-balance">
            Ready to get placed?
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Choose your path. Start preparing today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <motion.a
            href="https://app.edvols.in/signup?plan=advanced"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -2 }}
            className="group bg-white-light border border-gray-200/60 rounded-lg p-8 text-left hover:border-primary/30 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
              <User size={24} className="text-primary" />
            </div>
            <h3 className="text-xl font-bold text-text mb-2">Individual Student</h3>
            <p className="text-sm text-text-secondary mb-5 leading-relaxed">
              24 AI interviews, coding practice, aptitude tests, resume builder, and analytics. Start from ₹199/month.
            </p>
            <div className="flex items-center gap-2 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
              Get Started <ArrowRight size={16} />
            </div>
          </motion.a>

          <motion.a
            href="/enterprise"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ y: -2 }}
            className="group bg-white-light border border-gray-200/60 rounded-lg p-8 text-left hover:border-secondary/30 transition-all duration-200 hover:shadow-lg hover:shadow-secondary/5"
          >
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-5">
              <Building2 size={24} className="text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-text mb-2">Institution / Placement Cell</h3>
            <p className="text-sm text-text-secondary mb-5 leading-relaxed">
              Bulk access for students, department analytics, placement tracking, and role-based dashboards.
            </p>
            <div className="flex items-center gap-2 text-secondary text-sm font-semibold group-hover:gap-3 transition-all">
              Request Demo <ArrowRight size={16} />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
