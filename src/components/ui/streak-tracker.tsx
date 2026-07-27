"use client"

import { motion } from "framer-motion"
import { Flame, Snowflake, Calendar } from "lucide-react"

interface StreakTrackerProps {
  currentStreak: number
  longestStreak: number
  lastPracticeDate?: string
  freezeCount: number
  maxFreezes: number
  weeklyActivity: { date: string; streakMaintained: boolean }[]
  delay?: number
}

export function StreakTracker({
  currentStreak,
  longestStreak,
  lastPracticeDate,
  freezeCount,
  maxFreezes,
  weeklyActivity,
  delay = 0,
}: StreakTrackerProps) {
  const getDayLabel = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", { weekday: "short" })
  }

  const isToday = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-2xl border border-border p-6 card-shadow"
    >
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-sm font-semibold text-text">Practice Streak</h4>
        <div className="flex items-center gap-1 text-orange-500">
          <Flame size={16} />
          <span className="text-xs font-medium">{currentStreak} days</span>
        </div>
      </div>

      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.2, type: "spring" }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center"
          >
            <div className="text-center text-white">
              <Flame size={32} className="mx-auto mb-1" />
              <span className="text-2xl font-bold">{currentStreak}</span>
            </div>
          </motion.div>
          {currentStreak >= 7 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: delay + 0.5 }}
              className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center"
            >
              <span className="text-lg">🔥</span>
            </motion.div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 rounded-xl">
          <p className="text-2xl font-bold text-text">{longestStreak}</p>
          <p className="text-xs text-text-secondary">Longest Streak</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-xl">
          <p className="text-2xl font-bold text-text">{maxFreezes - freezeCount}</p>
          <p className="text-xs text-text-secondary">Freezes Left</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-text-secondary">This Week</span>
          <Calendar size={12} className="text-text-secondary" />
        </div>
        <div className="flex gap-2">
          {weeklyActivity.map((day, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: delay + 0.1 * i }}
              className={`flex-1 text-center py-2 rounded-lg ${
                day.streakMaintained
                  ? "bg-green-100 text-green-700"
                  : isToday(day.date)
                  ? "bg-primary/10 text-primary"
                  : "bg-gray-50 text-gray-400"
              }`}
            >
              <p className="text-xs font-medium">{getDayLabel(day.date)}</p>
              {day.streakMaintained && (
                <Flame size={10} className="mx-auto mt-1" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {freezeCount > 0 && (
        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl">
          <Snowflake size={14} className="text-blue-500" />
          <span className="text-xs text-blue-700">
            {freezeCount} streak freeze{freezeCount > 1 ? "s" : ""} used
          </span>
        </div>
      )}
    </motion.div>
  )
}
