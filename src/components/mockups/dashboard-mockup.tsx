"use client"

import {
  BarChart3,
  TrendingUp,
  Target,
  Mic,
  Code2,
  Clock,
  Flame,
  ChevronRight,
  BookOpen,
  Award,
  ArrowUpRight,
  Activity,
} from "lucide-react"

const stats = [
  { label: "Interviews Done", value: "18", sub: "of 24", icon: Mic, color: "#1B4332", trend: "+3 this week" },
  { label: "Avg. Score", value: "83", sub: "%", icon: Target, color: "#52B788", trend: "+6%" },
  { label: "Day Streak", value: "12", sub: "days", icon: Flame, color: "#D97706", trend: "personal best" },
  { label: "Readiness", value: "81", sub: "%", icon: TrendingUp, color: "#2D6A4F", trend: "Level 4 unlocked" },
]

const recentSessions = [
  { type: "HR Interview", score: 87, date: "2h ago", duration: "18m", icon: "🎯" },
  { type: "DSA — Medium", score: 94, date: "5h ago", duration: "24m", icon: "💻" },
  { type: "Aptitude Test", score: 72, date: "Yesterday", duration: "30m", icon: "📊" },
  { type: "Technical Round", score: 79, date: "Yesterday", duration: "22m", icon: "🔧" },
]

const skillBars = [
  { name: "HR & Behavioral", score: 87, color: "#1B4332" },
  { name: "Data Structures", score: 91, color: "#52B788" },
  { name: "System Design", score: 68, color: "#D97706" },
  { name: "Quantitative", score: 74, color: "#2D6A4F" },
  { name: "Communication", score: 82, color: "#40916C" },
]

const weeklyData = [32, 45, 28, 67, 54, 78, 83]

export function DashboardMockup() {
  return (
    <div className="bg-white rounded-lg border border-border overflow-hidden card-shadow-lg">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border-b border-border/60">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex justify-center min-w-0">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded border border-border text-[11px] text-text-secondary font-mono max-w-65 min-w-0">
            <svg className="w-3 h-3 shrink-0 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            <span className="truncate">app.edvols.in/dashboard</span>
          </div>
        </div>
        <div className="w-16 hidden sm:block" />
      </div>

      {/* App layout */}
      <div className="flex min-h-120">
        {/* Sidebar */}
        <div className="w-45 bg-white border-r border-white/5 shrink-0 hidden md:flex flex-col">
          <div className="p-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-secondary rounded flex items-center justify-center">
                <span className="text-primary text-[10px] font-bold font-mono">E</span>
              </div>
              <span className="text-xs font-bold text-text">EDVOLS</span>
            </div>
          </div>
          <nav className="flex-1 p-2 space-y-0.5">
            {[
              { label: "Dashboard", active: true, icon: BarChart3 },
              { label: "Interviews", active: false, icon: Mic },
              { label: "Coding", active: false, icon: Code2 },
              { label: "Aptitude", active: false, icon: BookOpen },
              { label: "Resume", active: false, icon: Target },
              { label: "Analytics", active: false, icon: Activity },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded text-xs ${
                  item.active
                    ? "bg-secondary/15 text-secondary"
                    : "text-text-secondary hover:text-text hover:bg-white/5"
                }`}
              >
                <item.icon size={13} />
                <span>{item.label}</span>
              </div>
            ))}
          </nav>
          <div className="p-2 border-t border-white/5">
            <div className="flex items-center gap-2 px-2.5 py-1.5">
              <div className="w-6 h-6 rounded bg-primary/30 flex items-center justify-center text-[9px] font-bold text-text font-mono">PS</div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-medium text-text truncate">Priya Sharma</div>
                <div className="text-[9px] text-text-tertiary font-mono">Level 4 · 81%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 bg-white p-4 space-y-4 overflow-hidden">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-text">Welcome back, Priya</h2>
              <p className="text-[11px] text-text-tertiary mt-0.5">Continue your placement preparation</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white rounded border border-border text-[10px] font-mono text-text-secondary">
                <Flame size={11} className="text-orange-500" />
                <span className="font-bold text-orange-600">12</span> day streak
              </div>
              <div className="px-2.5 py-1 bg-secondary text-text rounded text-[10px] font-medium cursor-pointer">
                Continue Interview →
              </div>
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-lg border border-border p-3 card-shadow">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-text-tertiary">{stat.label}</span>
                  <div className="w-5 h-5 rounded flex items-center justify-center" style={{ backgroundColor: stat.color + "10" }}>
                    <stat.icon size={11} style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-xl font-bold font-mono text-text">{stat.value}</span>
                  <span className="text-xs text-text-tertiary font-mono">{stat.sub}</span>
                </div>
                <div className="text-[9px] text-secondary font-medium mt-1">{stat.trend}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-3">
            {/* Chart */}
            <div className="lg:col-span-3 bg-white rounded-lg border border-border p-3 card-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold text-text">Score Progress</span>
                <span className="text-[9px] text-text-tertiary font-mono">Last 7 sessions</span>
              </div>
              <div className="flex items-end gap-1.5 h-25">
                {weeklyData.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t"
                      style={{
                        height: `${val}%`,
                        backgroundColor: i === weeklyData.length - 1 ? "#52B788" : "#1B433220",
                      }}
                    />
                    <span className="text-[8px] font-mono text-text-tertiary">
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="lg:col-span-2 bg-white rounded-lg border border-border p-3 card-shadow">
              <span className="text-[11px] font-bold text-text block mb-3">Skill Breakdown</span>
              <div className="space-y-2.5">
                {skillBars.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-text-secondary">{skill.name}</span>
                      <span className="text-[10px] font-mono font-bold" style={{ color: skill.color }}>{skill.score}%</span>
                    </div>
                    <div className="h-1.5 bg-border-light rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${skill.score}%`, backgroundColor: skill.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-lg border border-border p-3 card-shadow">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold text-text">Recent Sessions</span>
              <span className="text-[9px] text-secondary font-medium cursor-pointer flex items-center gap-0.5">View all <ChevronRight size={9} /></span>
            </div>
            <div className="space-y-1.5">
              {recentSessions.map((session, i) => (
                <div key={i} className="flex items-center gap-2.5 p-2 rounded hover:bg-white transition-colors">
                  <span className="text-sm">{session.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-medium text-text">{session.type}</div>
                    <div className="text-[9px] text-text-tertiary">{session.date} · {session.duration}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[11px] font-mono font-bold ${session.score >= 80 ? "text-secondary" : session.score >= 70 ? "text-orange-500" : "text-red-500"}`}>
                      {session.score}%
                    </span>
                    <ChevronRight size={10} className="text-text-tertiary" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
