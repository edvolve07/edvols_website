"use client"

import { motion } from "framer-motion"
import { MessageSquare, Mic, Users, Mail, Headphones } from "lucide-react"
import { Section, SectionHeader, SectionBackground } from "@/components/ui/section"
import { ProductScreenshot } from "@/components/ui/product-screenshot"

const skills = [
  { icon: MessageSquare, title: "English Communication", desc: "Improve fluency, grammar, and vocabulary with AI-powered conversation practice.", color: "#123D32" },
  { icon: Mic, title: "HR Communication", desc: "Practice professional communication for HR rounds — elevator pitch, behavioral responses, and more.", color: "#2F7D5B" },
  { icon: Users, title: "Group Discussion", desc: "Simulate group discussions with AI participants. Practice initiating, summarizing, and countering points.", color: "#1A5743" },
  { icon: Mail, title: "Email Writing", desc: "Craft professional emails — follow-ups, thank-you notes, and formal business communication.", color: "#123D32" },
  { icon: Headphones, title: "AI Feedback", desc: "Get instant feedback on pronunciation, fluency, tone, and clarity with our AI speech analyzer.", color: "#2F7D5B" },
]

export function CommunicationSection() {
  return (
    <Section className="bg-white">
      <SectionBackground variant="grid" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Communication"
          title="Communicate with Confidence"
          subtitle="AI-powered communication practice covering English fluency, HR communication, group discussions, and more."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 card-shadow border border-border group"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: skill.color + "10" }}
                >
                  <skill.icon size={22} style={{ color: skill.color }} />
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{skill.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{skill.desc}</p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 text-white flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold mb-2">AI Speech Analysis</h3>
                <p className="text-sm text-white/80 leading-relaxed">Our AI analyzes your speech for pronunciation, fluency, confidence, and clarity — giving you actionable feedback in real-time.</p>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["F", "P", "C"].map((letter, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold border-2 border-white/30">
                      {letter}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-white/80">Fluency • Pronunciation • Confidence</span>
              </div>
            </motion.div>
          </div>

          <div>
            <ProductScreenshot
              title="Communication Practice Session"
              image="/product-images/communication/session.png"
              alt="EDVOLS Communication Practice Interface"
              caption="AI-powered feedback on pronunciation, fluency, and clarity"
              highlight="AI Feedback"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}
