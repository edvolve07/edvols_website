"use client"

import { motion } from "framer-motion"
import { Calculator, Brain, BookOpen, Clock } from "lucide-react"
import { Section, SectionHeader, SectionBackground } from "@/components/ui/section"
import { AnimatedSection } from "@/components/ui/animated-section"
import { ProductScreenshot } from "@/components/ui/product-screenshot"

const categories = [
  { icon: Calculator, title: "Quantitative", desc: "Number systems, percentages, profit & loss, time & work, probability, and more.", color: "#123D32", questions: "200+" },
  { icon: Brain, title: "Logical Reasoning", desc: "Puzzles, series, coding-decoding, syllogisms, blood relations, and data sufficiency.", color: "#2F7D5B", questions: "150+" },
  { icon: BookOpen, title: "Verbal Ability", desc: "Reading comprehension, sentence correction, vocabulary, and grammar.", color: "#1A5743", questions: "120+" },
  { icon: Clock, title: "Timed Assessments", desc: "Practice under real exam pressure with configurable timers and sectional cutoffs.", color: "#123D32", questions: "50+" },
]

export function AptitudeSection() {
  return (
    <Section>
      <SectionBackground variant="gradient" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Aptitude"
          title="Ace Your Aptitude Tests"
          subtitle="Comprehensive aptitude preparation with quantitative, logical, and verbal reasoning — all with AI-powered analytics."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 card-shadow border border-border group"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                style={{ backgroundColor: cat.color + "10" }}
              >
                <cat.icon size={22} style={{ color: cat.color }} />
              </div>
              <h3 className="text-lg font-bold text-text mb-2">{cat.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-3">{cat.desc}</p>
              <div className="text-xs font-semibold text-primary">{cat.questions} Questions</div>
            </motion.div>
          ))}
        </div>

        <AnimatedSection>
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border border-primary/10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-text mb-3">Company Pattern Tests</h3>
                <p className="text-text-secondary mb-4">Practice aptitude tests modeled after real company recruitment patterns — TCS, Infosys, Wipro, Cognizant, and more.</p>
                <div className="flex flex-wrap gap-2">
                  {["TCS", "Infosys", "Wipro", "Cognizant", "HCL", "Tech Mahindra", "Capgemini", "Mindtree"].map((company) => (
                    <span key={company} className="text-xs font-medium bg-white px-3 py-1.5 rounded-lg border border-border text-text-secondary">
                      {company}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <ProductScreenshot
                  title="Aptitude Assessment"
                  image="/product-images/aptitude/assessment.png"
                  alt="EDVOLS Aptitude Assessment Interface"
                  caption="50+ company patterns with timed assessments"
                  highlight="Company Patterns"
                />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}
