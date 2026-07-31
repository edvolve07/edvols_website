"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import {
  Mic,
  FileText,
  Code2,
  Calculator,
  MessageSquare,
  BarChart3,
  Award,
  Clock,
  Target,
  Zap,
  BookOpen,
  TrendingUp,
} from "lucide-react"
import { StatsCard } from "@/components/ui/stats-card"
import { ProgressCard } from "@/components/ui/progress-card"
import { SkillRadar } from "@/components/ui/skill-radar"
import { StreakTracker } from "@/components/ui/streak-tracker"
import { AchievementGrid } from "@/components/ui/achievement-badge"
import { Button } from "@/components/ui/button"

const quickActions = [
  { id: "interview", label: "AI Interview", icon: Mic, color: "#123D32", href: "/interview/start" },
  { id: "coding", label: "Coding Practice", icon: Code2, color: "#2F7D5B", href: "/coding" },
  { id: "aptitude", label: "Aptitude Test", icon: Calculator, color: "#1A5743", href: "/aptitude" },
  { id: "communication", label: "Communication", icon: MessageSquare, color: "#123D32", href: "/communication" },
  { id: "resume", label: "Resume Builder", icon: FileText, color: "#2F7D5B", href: "/resume" },
  { id: "analytics", label: "Analytics", icon: BarChart3, color: "#1A5743", href: "/analytics" },
]

const recentActivity = [
  { type: "interview", title: "HR Interview Practice", score: 78, date: "2 hours ago", icon: Mic },
  { type: "coding", title: "Binary Search Problem", score: 92, date: "Yesterday", icon: Code2 },
  { type: "aptitude", title: "Quantitative Aptitude Test", score: 85, date: "2 days ago", icon: Calculator },
]

interface DashboardProps {
  user: {
    name: string
    stats: {
      completedInterviews: number
      averageScore: number
      currentStreak: number
      placementReadinessScore: number
      totalPracticeHours: number
    }
  }
  progress: {
    currentLevel: number
    placementReadiness: number
    levels: Array<{
      level: number
      unlocked: boolean
      completed: boolean
      interviewsCompleted: number
      interviewsRequired: number
    }>
    skills: Array<{
      skill: string
      score: number
      level: number
      trend: "improving" | "stable" | "declining"
      category: string
    }>
    streaks: {
      current: number
      longest: number
      freezeCount: number
      maxFreezes: number
    }
    achievements: Array<{
      badgeId: string
      name: string
      description: string
      icon: string
      rarity: "common" | "rare" | "epic" | "legendary"
      earnedAt?: string
    }>
    weeklyActivity: Array<{
      date: string
      streakMaintained: boolean
    }>
  }
}

export function Dashboard({ user, progress }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "progress" | "achievements">("overview")

  const tabs = [
    { id: "overview" as const, label: "Overview" },
    { id: "progress" as const, label: "Progress" },
    { id: "achievements" as const, label: "Achievements" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-text">
            Welcome back, {user.name.split(" ")[0]}!
          </h1>
          <p className="text-text-secondary mt-1">
            Continue your placement preparation journey
          </p>
        </motion.div>

        <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white text-primary shadow-sm"
                  : "text-text-secondary hover:text-text"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="Interviews Completed"
                value={user.stats.completedInterviews}
                icon={Mic}
                trend="up"
                trendValue="+3 this week"
                delay={0}
              />
              <StatsCard
                title="Average Score"
                value={`${user.stats.averageScore}%`}
                icon={Target}
                trend="up"
                trendValue="+5%"
                color="#2F7D5B"
                delay={0.1}
              />
              <StatsCard
                title="Current Streak"
                value={`${user.stats.currentStreak} days`}
                icon={Zap}
                color="#F59E0B"
                delay={0.2}
              />
              <StatsCard
                title="Placement Readiness"
                value={`${progress.placementReadiness}%`}
                icon={TrendingUp}
                trend="up"
                trendValue="+8%"
                color="#123D32"
                delay={0.3}
              />
            </div>

            <div className="bg-white rounded-2xl border border-border p-6 card-shadow">
              <h3 className="text-lg font-semibold text-text mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {quickActions.map((action, i) => (
                  <motion.a
                    key={action.id}
                    href={action.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    className="flex flex-col items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/20 hover:card-shadow transition-all"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: action.color + "10" }}
                    >
                      <action.icon size={24} style={{ color: action.color }} />
                    </div>
                    <span className="text-sm font-medium text-text text-center">{action.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-border p-6 card-shadow">
                <h3 className="text-lg font-semibold text-text mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                        <activity.icon size={20} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text">{activity.title}</p>
                        <p className="text-xs text-text-secondary">{activity.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">{activity.score}%</p>
                        <p className="text-xs text-text-secondary">Score</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <StreakTracker
                currentStreak={progress.streaks.current}
                longestStreak={progress.streaks.longest}
                freezeCount={progress.streaks.freezeCount}
                maxFreezes={progress.streaks.maxFreezes}
                weeklyActivity={progress.weeklyActivity}
                delay={0.2}
              />
            </div>

            <div className="bg-linear-to-r from-primary to-primary-dark rounded-2xl p-6 text-text">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Continue Your Journey</h3>
                  <p className="text-text/80 text-sm">
                    You're on Level {progress.currentLevel}. Complete {progress.levels[progress.currentLevel - 1]?.interviewsRequired - progress.levels[progress.currentLevel - 1]?.interviewsCompleted || 0} more interviews to unlock the next level.
                  </p>
                </div>
                <Button variant="secondary" size="lg">
                  Continue
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "progress" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-text mb-4">Your Journey Levels</h3>
                <div className="space-y-4">
                  {progress.levels.map((level, i) => (
                    <ProgressCard
                      key={level.level}
                      level={level.level}
                      title={`Level ${level.level}`}
                      subtitle={
                        level.completed
                          ? "Completed"
                          : level.unlocked
                          ? "In Progress"
                          : "Locked"
                      }
                      unlocked={level.unlocked}
                      completed={level.completed}
                      progress={level.interviewsCompleted}
                      total={level.interviewsRequired}
                      delay={i * 0.1}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <SkillRadar skills={progress.skills.slice(0, 6)} delay={0.2} />

                <div className="bg-white rounded-2xl border border-border p-6 card-shadow">
                  <h4 className="text-sm font-semibold text-text mb-4">Skill Breakdown</h4>
                  <div className="space-y-4">
                    {progress.skills.map((skill, i) => (
                      <motion.div
                        key={skill.skill}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-text">{skill.skill}</span>
                          <span className="text-sm font-medium text-text">{skill.score}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.score}%` }}
                            transition={{ duration: 0.8, delay: i * 0.05 }}
                            className={`h-full rounded-full ${
                              skill.trend === "improving"
                                ? "bg-green-500"
                                : skill.trend === "declining"
                                ? "bg-red-500"
                                : "bg-primary"
                            }`}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "achievements" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <AchievementGrid
              achievements={progress.achievements.map((a) => ({
                ...a,
                unlocked: !!a.earnedAt,
              }))}
              title="Your Achievements"
            />

            <div className="bg-white rounded-2xl border border-border p-6 card-shadow">
              <h4 className="text-sm font-semibold text-text mb-4">Achievement Progress</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "First Interview", progress: 1, target: 1, reward: "Bronze Badge" },
                  { name: "10 Interviews", progress: Math.min(user.stats.completedInterviews, 10), target: 10, reward: "Silver Badge" },
                  { name: "50 Interviews", progress: Math.min(user.stats.completedInterviews, 50), target: 50, reward: "Gold Badge" },
                  { name: "7-Day Streak", progress: Math.min(progress.streaks.current, 7), target: 7, reward: "Streak Badge" },
                ].map((milestone, i) => (
                  <motion.div
                    key={milestone.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-xl border border-border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text">{milestone.name}</span>
                      <span className="text-xs text-primary font-medium">{milestone.reward}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(milestone.progress / milestone.target) * 100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                    <p className="text-xs text-text-secondary mt-1">
                      {milestone.progress}/{milestone.target}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
