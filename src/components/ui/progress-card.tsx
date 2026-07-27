"use client"

import { motion } from "framer-motion"
import { CheckCircle, Lock, Circle } from "lucide-react"

interface ProgressCardProps {
  level: number
  title: string
  subtitle: string
  description?: string
  unlocked: boolean
  completed: boolean
  progress: number
  total: number
  skills?: string[]
  color?: string
  delay?: number
}

export function ProgressCard({
  level,
  title,
  subtitle,
  description,
  unlocked,
  completed,
  progress,
  total,
  skills = [],
  color = "#123D32",
  delay = 0,
}: ProgressCardProps) {
  const percentage = total > 0 ? Math.round((progress / total) * 100) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`relative bg-white rounded-2xl border p-6 transition-all duration-300 ${
        completed
          ? "border-green-200 bg-green-50/30"
          : unlocked
          ? "border-primary/20 hover:border-primary/40 card-shadow hover:card-shadow-md"
          : "border-border bg-gray-50/50 opacity-75"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
            completed
              ? "bg-green-100"
              : unlocked
              ? "bg-primary/10"
              : "bg-gray-100"
          }`}
        >
          {completed ? (
            <CheckCircle size={24} className="text-green-600" />
          ) : unlocked ? (
            <span className="text-lg font-bold" style={{ color }}>
              {level}
            </span>
          ) : (
            <Lock size={20} className="text-gray-400" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-text">{title}</h3>
            {completed && (
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                Completed
              </span>
            )}
            {unlocked && !completed && (
              <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                In Progress
              </span>
            )}
          </div>
          <p className="text-sm text-text-secondary mt-0.5">{subtitle}</p>
          {description && (
            <p className="text-xs text-text-secondary mt-2">{description}</p>
          )}
        </div>
      </div>

      {skills.length > 0 && unlocked && (
        <div className="flex flex-wrap gap-2 mt-4">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-2 py-1 bg-primary/5 text-primary text-xs font-medium rounded-lg"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {unlocked && !completed && (
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-secondary">Progress</span>
            <span className="text-xs font-medium text-text">
              {progress}/{total} interviews
            </span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, delay: delay + 0.2 }}
              className="h-full rounded-full"
              style={{ backgroundColor: color }}
            />
          </div>
        </div>
      )}
    </motion.div>
  )
}
