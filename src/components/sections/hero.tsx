"use client"

import { motion } from "framer-motion"
import { Sparkles, Play, CheckCircle, TrendingUp, Users, Building2, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductScreenshot } from "@/components/ui/product-screenshot"
import { useState, useEffect } from "react"

const tags = [
  "AI Interviews",
  "Programming",
  "Aptitude",
  "Communication",
  "Resume Builder",
  "ATS Analysis",
  "Placement Analytics",
]

const stats = [
  { value: "20,000+", label: "Students Prepared", icon: Users },
  { value: "200+", label: "Institutions", icon: Building2 },
  { value: "50%", label: "Faster Preparation", icon: TrendingUp },
  { value: "95%", label: "Placement Readiness", icon: Award },
]

export function HeroSection() {
  const [activeTag, setActiveTag] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTag((prev) => (prev + 1) % tags.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 mesh-gradient" />

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[8%] w-40 h-40 bg-primary/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-[8%] w-56 h-56 bg-secondary/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[25%] w-24 h-24 bg-accent/5 rounded-full blur-2xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-4 py-1.5 mb-6"
            >
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Career Platform</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-text leading-[1.1] text-balance"
            >
              Your Complete{" "}
              <span className="gradient-text">AI Placement</span>
              <br />
              Operating System
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed max-w-lg"
            >
              Prepare for placements with{" "}
              <span className="font-semibold text-text">
                {tags[activeTag]}
              </span>
              <span className="inline-block w-0.5 h-5 bg-primary ml-0.5 animate-pulse" />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg" icon={<Sparkles size={18} />}>
                  Start Your Journey
                </Button>
              </a>
              <a href="/enterprise">
                <Button variant="outline" size="lg" icon={<Play size={18} />}>
                  Book Demo
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 grid grid-cols-2 gap-4 sm:gap-6"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center flex-shrink-0">
                    <stat.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-text">{stat.value}</div>
                    <div className="text-xs text-text-secondary">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <ProductScreenshot
                title="Student Dashboard"
                image="/product-images/hero/hero-dashboard.png"
                alt="EDVOLS Student Dashboard with AI Interview Session"
                caption="Live AI Interview Session — Real-time scoring and feedback"
                highlight="AI-Powered"
              />
            </motion.div>

            {[
              { label: "Top Performer", top: "8%", left: "0%", icon: Award },
              { label: "Placement Ready", top: "55%", left: "-4%", icon: CheckCircle },
              { label: "Interview Star", top: "12%", right: "-2%", icon: Sparkles },
              { label: "Aptitude King", top: "60%", right: "0%", icon: TrendingUp },
            ].map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.15 }}
                className="absolute bg-white rounded-xl px-3 py-2 card-shadow-md border border-border flex items-center gap-2 z-10"
                style={badge.left !== undefined
                  ? { left: badge.left, top: badge.top }
                  : { right: badge.right, top: badge.top }
                }
              >
                <badge.icon size={14} className="text-primary" />
                <span className="text-xs font-semibold text-text">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
