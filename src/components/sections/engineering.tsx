"use client"

import { motion } from "framer-motion"
import { Code2, Cpu, Cog, Zap, ArrowRight, ChevronRight } from "lucide-react"

const branches = [
  {
    code: "CSE",
    name: "Computer Science",
    icon: Code2,
    color: "#52B788",
    topics: [
      "Data Structures & Algorithms",
      "System Design",
      "Operating Systems",
      "DBMS & SQL",
      "OOPs & Java/Python",
      "Computer Networks",
    ],
    companies: ["Google", "Microsoft", "Amazon", "Adobe"],
    sampleQuestion: "Design a URL shortener like bit.ly that handles 100M URLs. Discuss your database schema, caching strategy, and API endpoints.",
  },
  {
    code: "ECE",
    name: "Electronics & Comm.",
    icon: Cpu,
    color: "#40916C",
    topics: [
      "Digital Electronics",
      "Signals & Systems",
      "VLSI Design",
      "Embedded Systems",
      "Communication Systems",
      "Microprocessors",
    ],
    companies: ["Qualcomm", "Intel", "Samsung", "Texas Instruments"],
    sampleQuestion: "Explain the difference between RISC and CISC architectures. Which is preferred for embedded applications and why?",
  },
  {
    code: "ME",
    name: "Mechanical",
    icon: Cog,
    color: "#2D6A4F",
    topics: [
      "Thermodynamics",
      "Fluid Mechanics",
      "Machine Design",
      "CAD/CAM",
      "Manufacturing Processes",
      "Strength of Materials",
    ],
    companies: ["Tata Motors", "L&T", "Hero", "Siemens"],
    sampleQuestion: "A cantilever beam of length L carries a point load W at its free end. Derive the bending moment and shear force equations.",
  },
  {
    code: "EEE",
    name: "Electrical & Electronics",
    icon: Zap,
    color: "#1B4332",
    topics: [
      "Power Systems",
      "Control Systems",
      "Electrical Machines",
      "Power Electronics",
      "Circuit Analysis",
      "Signals & Systems",
    ],
    companies: ["ABB", "Siemens", "BHEL", "NTPC"],
    sampleQuestion: "Explain the working of a three-phase induction motor. What are the methods to control its speed?",
  },
]

export function EngineeringSection() {
  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 grid-bg" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded px-3 py-1.5 mb-4">
            <Code2 size={14} className="text-primary" />
            <span className="text-xs font-medium text-primary font-mono">BRANCH-SPECIFIC PREP</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-[1.1] text-balance mb-5">
            Not generic. <span className="gradient-text">Built for your branch.</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            EDVOLS adapts questions, difficulty, and feedback based on your engineering branch and target company tier.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {branches.map((branch, i) => (
            <motion.div
              key={branch.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group bg-white rounded-lg border border-border p-6 card-shadow hover:border-primary/20 hover:card-shadow-md transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: branch.color + "12" }}
                >
                  <branch.icon size={22} style={{ color: branch.color }} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-text-tertiary tracking-wider">{branch.code}</span>
                    <span className="text-sm font-bold text-text">{branch.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {branch.companies.map((c) => (
                      <span key={c} className="text-[10px] font-mono font-medium bg-charcoal/5 text-text-secondary px-2 py-0.5 rounded">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-5">
                {branch.topics.map((topic) => (
                  <div key={topic} className="flex items-center gap-2 text-xs text-text-secondary">
                    <ChevronRight size={10} className="text-secondary flex-shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>

              <div className="bg-charcoal/3 border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">Sample Question</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {branch.sampleQuestion}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
