"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { User, GraduationCap, Target, CheckCircle, ArrowRight, ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface OnboardingData {
  name: string
  phone: string
  education: {
    institution: string
    degree: string
    branch: string
    currentYear: string
    cgpa?: number
  }
  targetPlacement: {
    targetRole: string
    targetCompanies: string[]
    skills: string[]
    programmingLanguages: string[]
  }
}

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void
  onSkip?: () => void
}

const steps = [
  { id: "welcome", title: "Welcome to EDVOLS", icon: Sparkles },
  { id: "profile", title: "Basic Info", icon: User },
  { id: "education", title: "Education", icon: GraduationCap },
  { id: "goals", title: "Placement Goals", icon: Target },
  { id: "complete", title: "All Set!", icon: CheckCircle },
]

const degrees = ["B.Tech", "B.E.", "BCA", "MCA", "M.Tech", "M.E.", "B.Sc", "M.Sc", "BBA", "MBA"]
const branches = ["Computer Science", "Information Technology", "Electronics", "Electrical", "Mechanical", "Civil", "Chemical", "Biotechnology"]
const years = ["1st", "2nd", "3rd", "4th", "5th"]
const roles = ["Software Engineer", "Data Scientist", "Product Manager", "Business Analyst", "UX Designer", "DevOps Engineer", "Cloud Architect", "AI/ML Engineer"]
const companies = ["Google", "Microsoft", "Amazon", "Apple", "Meta", "Netflix", "Adobe", "Salesforce", "Oracle", "TCS", "Infosys", "Wipro"]
const skillsList = ["JavaScript", "Python", "Java", "C++", "React", "Node.js", "SQL", "AWS", "Docker", "Kubernetes", "Machine Learning", "Data Analysis"]
const languages = ["JavaScript", "Python", "Java", "C++", "C", "Go", "Rust", "TypeScript", "Kotlin", "Swift"]

export function OnboardingFlow({ onComplete, onSkip }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [data, setData] = useState<OnboardingData>({
    name: "",
    phone: "",
    education: {
      institution: "",
      degree: "",
      branch: "",
      currentYear: "",
    },
    targetPlacement: {
      targetRole: "",
      targetCompanies: [],
      skills: [],
      programmingLanguages: [],
    },
  })

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(data)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleArrayItem = (field: keyof OnboardingData["targetPlacement"], item: string) => {
    setData((prev) => {
      const current = prev.targetPlacement[field] as string[]
      const updated = current.includes(item)
        ? current.filter((i) => i !== item)
        : [...current, item]
      return {
        ...prev,
        targetPlacement: {
          ...prev.targetPlacement,
          [field]: updated,
        },
      }
    })
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles size={40} className="text-primary" />
            </motion.div>
            <h2 className="text-2xl font-bold text-text mb-3">Welcome to EDVOLS!</h2>
            <p className="text-text-secondary mb-6">
              Let's set up your profile to personalize your placement preparation journey.
            </p>
            <p className="text-sm text-text-secondary">
              This will take less than 2 minutes
            </p>
          </motion.div>
        )

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 className="text-lg font-semibold text-text mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-1">Full Name</label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={data.phone}
                  onChange={(e) => setData({ ...data, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 className="text-lg font-semibold text-text mb-4">Education Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-1">Institution Name</label>
                <input
                  type="text"
                  value={data.education.institution}
                  onChange={(e) =>
                    setData({
                      ...data,
                      education: { ...data.education, institution: e.target.value },
                    })
                  }
                  placeholder="Enter your college/university name"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Degree</label>
                  <select
                    value={data.education.degree}
                    onChange={(e) =>
                      setData({
                        ...data,
                        education: { ...data.education, degree: e.target.value },
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  >
                    <option value="">Select</option>
                    {degrees.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Branch</label>
                  <select
                    value={data.education.branch}
                    onChange={(e) =>
                      setData({
                        ...data,
                        education: { ...data.education, branch: e.target.value },
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  >
                    <option value="">Select</option>
                    {branches.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1">Current Year</label>
                <div className="flex gap-2">
                  {years.map((y) => (
                    <button
                      key={y}
                      onClick={() =>
                        setData({
                          ...data,
                          education: { ...data.education, currentYear: y },
                        })
                      }
                      className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-all ${
                        data.education.currentYear === y
                          ? "bg-primary text-white border-primary"
                          : "border-border hover:border-primary/20"
                      }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 className="text-lg font-semibold text-text mb-4">Placement Goals</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Target Role</label>
                <div className="flex flex-wrap gap-2">
                  {roles.map((role) => (
                    <button
                      key={role}
                      onClick={() =>
                        setData({
                          ...data,
                          targetPlacement: { ...data.targetPlacement, targetRole: role },
                        })
                      }
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        data.targetPlacement.targetRole === role
                          ? "bg-primary text-white"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Target Companies (select multiple)
                </label>
                <div className="flex flex-wrap gap-2">
                  {companies.map((company) => (
                    <button
                      key={company}
                      onClick={() => toggleArrayItem("targetCompanies", company)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        data.targetPlacement.targetCompanies.includes(company)
                          ? "bg-primary text-white"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      {company}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Your Skills</label>
                <div className="flex flex-wrap gap-2">
                  {skillsList.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleArrayItem("skills", skill)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        data.targetPlacement.skills.includes(skill)
                          ? "bg-primary text-white"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Programming Languages</label>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => toggleArrayItem("programmingLanguages", lang)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        data.targetPlacement.programmingLanguages.includes(lang)
                          ? "bg-primary text-white"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle size={40} className="text-green-600" />
            </motion.div>
            <h2 className="text-2xl font-bold text-text mb-3">You're All Set!</h2>
            <p className="text-text-secondary mb-6">
              Your profile is ready. We've personalized your journey based on your goals.
            </p>
            <div className="bg-primary/5 rounded-2xl p-4 text-left mb-6">
              <h4 className="font-semibold text-text mb-2">Your Personalized Plan:</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-500" />
                  Targeting {data.targetPlacement.targetRole || "Software Engineer"} roles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-500" />
                  {data.targetPlacement.targetCompanies.length} target companies selected
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-500" />
                  {data.targetPlacement.programmingLanguages.length} programming languages added
                </li>
              </ul>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, i) => (
                <div
                  key={step.id}
                  className={`flex items-center ${i < steps.length - 1 ? "flex-1" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      i < currentStep
                        ? "bg-green-100 text-green-600"
                        : i === currentStep
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {i < currentStep ? (
                      <CheckCircle size={16} />
                    ) : (
                      <step.icon size={16} />
                    )}
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 ${
                        i < currentStep ? "bg-green-200" : "bg-gray-100"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <h3 className="text-lg font-semibold text-text text-center">
              {steps[currentStep].title}
            </h3>
          </div>

          <div className="p-6 min-h-[320px]">
            <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
          </div>

          <div className="p-6 border-t border-border bg-gray-50/50">
            <div className="flex items-center justify-between">
              {currentStep > 0 && currentStep < steps.length - 1 ? (
                <Button variant="ghost" onClick={handleBack} icon={<ArrowLeft size={16} />}>
                  Back
                </Button>
              ) : (
                <div />
              )}

              {currentStep < steps.length - 1 ? (
                <Button
                  variant="primary"
                  onClick={handleNext}
                  icon={<ArrowRight size={16} />}
                  iconPosition="right"
                >
                  {currentStep === 0 ? "Get Started" : "Continue"}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={handleNext}
                  icon={<Sparkles size={16} />}
                >
                  Start Your Journey
                </Button>
              )}
            </div>

            {currentStep > 0 && currentStep < steps.length - 1 && onSkip && (
              <button
                onClick={onSkip}
                className="w-full mt-3 text-sm text-text-secondary hover:text-text transition-colors"
              >
                Skip for now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
