"use client"

import { motion } from "framer-motion"
import { Award, Trophy, Star, Zap } from "lucide-react"

interface Achievement {
  badgeId: string
  name: string
  description: string
  icon: string
  earnedAt?: string
  rarity: "common" | "rare" | "epic" | "legendary"
  unlocked: boolean
}

interface AchievementBadgeProps {
  achievement: Achievement
  size?: "sm" | "md" | "lg"
  delay?: number
}

const rarityStyles = {
  common: {
    bg: "bg-gray-100",
    border: "border-gray-200",
    text: "text-gray-700",
    glow: "",
    icon: "text-gray-500",
  },
  rare: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-700",
    glow: "shadow-blue-100",
    icon: "text-blue-500",
  },
  epic: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    text: "text-purple-700",
    glow: "shadow-purple-100",
    icon: "text-purple-500",
  },
  legendary: {
    bg: "bg-yellow-50",
    border: "border-yellow-300",
    text: "text-yellow-700",
    glow: "shadow-yellow-200",
    icon: "text-yellow-500",
  },
}

const sizeStyles = {
  sm: "w-16 h-16",
  md: "w-20 h-20",
  lg: "w-24 h-24",
}

const iconSizes = {
  sm: 20,
  md: 28,
  lg: 36,
}

export function AchievementBadge({ achievement, size = "md", delay = 0 }: AchievementBadgeProps) {
  const styles = rarityStyles[achievement.rarity]
  const sizeStyle = sizeStyles[size]

  const iconMap: Record<string, React.ReactNode> = {
    award: <Award size={iconSizes[size]} />,
    trophy: <Trophy size={iconSizes[size]} />,
    star: <Star size={iconSizes[size]} />,
    zap: <Zap size={iconSizes[size]} />,
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      className={`relative ${achievement.unlocked ? "" : "opacity-50 grayscale"}`}
    >
      <motion.div
        whileHover={achievement.unlocked ? { scale: 1.05 } : {}}
        className={`${sizeStyle} ${styles.bg} ${styles.border} border-2 rounded-2xl flex items-center justify-center ${
          achievement.unlocked ? `shadow-lg ${styles.glow}` : ""
        }`}
      >
        <div className={achievement.unlocked ? styles.icon : "text-gray-400"}>
          {iconMap[achievement.icon] || <Award size={iconSizes[size]} />}
        </div>
      </motion.div>

      {achievement.unlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, delay: delay + 0.2, type: "spring" }}
          className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
        >
          <span className="text-white text-xs">✓</span>
        </motion.div>
      )}

      {size !== "sm" && (
        <div className="mt-2 text-center">
          <p className={`text-xs font-semibold ${styles.text}`}>{achievement.name}</p>
          {size === "lg" && (
            <p className="text-[10px] text-text-secondary mt-0.5 line-clamp-2">
              {achievement.description}
            </p>
          )}
        </div>
      )}
    </motion.div>
  )
}

interface AchievementGridProps {
  achievements: Achievement[]
  title?: string
}

export function AchievementGrid({ achievements, title = "Achievements" }: AchievementGridProps) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <div className="bg-white rounded-2xl border border-border p-6 card-shadow">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-text">{title}</h4>
        <span className="text-xs text-text-secondary">
          {unlockedCount}/{achievements.length} unlocked
        </span>
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        {achievements.map((achievement, i) => (
          <AchievementBadge
            key={achievement.badgeId}
            achievement={achievement}
            size="md"
            delay={i * 0.05}
          />
        ))}
      </div>
    </div>
  )
}
