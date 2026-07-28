"use client"

import { motion } from "framer-motion"

interface Skill {
  name?: string
  skill?: string
  score: number
  level: number
  trend: "improving" | "stable" | "declining"
  category: string
}

interface SkillRadarProps {
  skills: Skill[]
  size?: number
  delay?: number
}

export function SkillRadar({ skills, size = 200, delay = 0 }: SkillRadarProps) {
  const center = size / 2
  const radius = size / 2 - 30
  const angleStep = (2 * Math.PI) / skills.length

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2
    const r = (value / 100) * radius
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    }
  }

  const polygonPoints = skills
    .map((skill, i) => {
      const point = getPoint(i, skill.score)
      return `${point.x},${point.y}`
    })
    .join(" ")

  const trendColors = {
    improving: "#22c55e",
    stable: "#6b7280",
    declining: "#ef4444",
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl border border-border p-6 card-shadow"
    >
      <h4 className="text-sm font-semibold text-text mb-4">Skill Distribution</h4>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {[20, 40, 60, 80, 100].map((level) => (
          <polygon
            key={level}
            points={skills
              .map((_, i) => {
                const point = getPoint(i, level)
                return `${point.x},${point.y}`
              })
              .join(" ")}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}

        {skills.map((_, i) => {
          const point = getPoint(i, 100)
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={point.x}
              y2={point.y}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          )
        })}

        <motion.polygon
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
          points={polygonPoints}
          fill="rgba(18, 61, 50, 0.1)"
          stroke="#123D32"
          strokeWidth="2"
        />

        {skills.map((skill, i) => {
          const point = getPoint(i, skill.score)
          return (
            <g key={i}>
              <circle cx={point.x} cy={point.y} r="4" fill="#123D32" />
              <text
                x={getPoint(i, 115).x}
                y={getPoint(i, 115).y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-text-secondary"
              >
                {(skill.name || skill.skill || "").length > 8 ? (skill.name || skill.skill || "").slice(0, 8) + "..." : (skill.name || skill.skill || "")}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border-light">
        {skills.map((skill) => (
          <div key={skill.name || skill.skill} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: trendColors[skill.trend] }}
            />
            <span className="text-xs text-text-secondary">
              {skill.name || skill.skill}: {skill.score}%
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
