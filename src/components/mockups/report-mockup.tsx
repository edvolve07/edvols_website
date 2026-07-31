"use client"

import {
  Trophy,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  Star,
  Clock,
  Target,
  ChevronRight,
  Download,
  Share2,
} from "lucide-react"

const overallScore = 87

const categoryScores = [
  { name: "Communication", score: 91, icon: "🎯", trend: "+8%" },
  { name: "Technical Depth", score: 84, icon: "💻", trend: "+12%" },
  { name: "Problem Solving", score: 88, icon: "🧩", trend: "+5%" },
  { name: "Confidence", score: 79, icon: "💪", trend: "+3%" },
  { name: "Clarity", score: 92, icon: "💡", trend: "+7%" },
]

const strengths = [
  "Clear STAR-structured responses",
  "Strong debugging methodology explanation",
  "Good use of real project examples",
  "Confident and steady communication",
]

const improvements = [
  "Add quantifiable metrics to answers",
  "Elaborate on team collaboration aspects",
  "Include more system design examples",
  "Practice time management for coding rounds",
]

const recommendations = [
  { title: "System Design Fundamentals", level: "Level 3", reason: "Based on your weak area in system design", icon: "🏗️" },
  { title: "HR Behavioral Patterns", level: "Level 2", reason: "Practice leadership & teamwork questions", icon: "🤝" },
  { title: "Advanced DSA — Graphs", level: "Level 4", reason: "Strengthen problem-solving speed", icon: "📊" },
]

const scoreHistory = [
  { session: "Session 1", score: 64 },
  { session: "Session 5", score: 71 },
  { session: "Session 10", score: 76 },
  { session: "Session 15", score: 82 },
  { session: "Session 18", score: 87 },
]

function ScoreRing({ score, size = 100, strokeWidth = 8 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const color = score >= 80 ? "#1B4332" : score >= 60 ? "#D97706" : "#DC2626"

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold font-mono text-text">{score}</span>
        <span className="text-[9px] text-text-tertiary">/ 100</span>
      </div>
    </div>
  )
}

export function ReportMockup() {
  return (
    <div className="bg-white rounded-lg border border-border overflow-hidden card-shadow-lg">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-white-mid border-b border-border">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex justify-center min-w-0">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded border border-border text-[11px] text-text-secondary font-mono max-w-65 min-w-0">
            <svg className="w-3 h-3 shrink-0 text-secondary" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/></svg>
            <span className="truncate">app.edvols.in/report/session-18</span>
          </div>
        </div>
        <div className="w-16 hidden sm:block" />
      </div>

      {/* Report header */}
      <div className="px-5 pt-4 pb-3 border-b border-border bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-text">Interview Performance Report</h3>
              <span className="px-1.5 py-0.5 bg-secondary/10 text-secondary text-[9px] font-mono font-bold rounded">Session #18</span>
            </div>
            <p className="text-[11px] text-text-tertiary mt-0.5">Technical Interview — Level 3 · DSA & Problem Solving · 22 min</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button className="flex items-center gap-1 px-2.5 py-1 bg-white border border-border rounded text-[10px] text-text-secondary">
              <Download size={10} /> Download
            </button>
            <button className="flex items-center gap-1 px-2.5 py-1 bg-white border border-border rounded text-[10px] text-text-secondary">
              <Share2 size={10} /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5 bg-white">
        {/* Score overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Overall score ring */}
          <div className="bg-white rounded-lg border border-border p-4 flex flex-col items-center card-shadow">
            <div className="flex items-center gap-1.5 mb-3">
              <Trophy size={12} className="text-secondary" />
              <span className="text-[10px] font-bold text-text uppercase tracking-wider">Overall Score</span>
            </div>
            <ScoreRing score={overallScore} size={110} strokeWidth={10} />
            <div className="mt-3 flex items-center gap-1 text-[10px]">
              <TrendingUp size={11} className="text-secondary" />
              <span className="text-secondary font-medium">+5% from last session</span>
            </div>
          </div>

          {/* Category breakdown */}
          <div className="bg-white rounded-lg border border-border p-4 card-shadow">
            <span className="text-[10px] font-bold text-text uppercase tracking-wider block mb-3">Category Scores</span>
            <div className="space-y-2">
              {categoryScores.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <span className="text-xs">{cat.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-text-secondary">{cat.name}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold text-text">{cat.score}</span>
                        <span className="text-[8px] font-mono text-secondary">{cat.trend}</span>
                      </div>
                    </div>
                    <div className="h-1 bg-border-light rounded-full overflow-hidden mt-0.5">
                      <div className="h-full bg-secondary rounded-full" style={{ width: `${cat.score}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress chart */}
          <div className="bg-white rounded-lg border border-border p-4 card-shadow">
            <span className="text-[10px] font-bold text-text uppercase tracking-wider block mb-3">Score Trend</span>
            <div className="flex items-end gap-2 h-25">
              {scoreHistory.map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[8px] font-mono font-bold text-text">{item.score}</span>
                  <div
                    className="w-full rounded-t"
                    style={{
                      height: `${(item.score / 100) * 70}px`,
                      backgroundColor: i === scoreHistory.length - 1 ? "#52B788" : "#1B433230",
                    }}
                  />
                  <span className="text-[7px] font-mono text-text-tertiary">{item.session.replace("Session ", "S")}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 text-[9px] text-secondary font-medium text-center">+23% improvement over 18 sessions</div>
          </div>
        </div>

        {/* Strengths and improvements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg border border-border p-4 card-shadow">
            <div className="flex items-center gap-1.5 mb-3">
              <CheckCircle2 size={12} className="text-secondary" />
              <span className="text-[10px] font-bold text-text uppercase tracking-wider">Strengths</span>
            </div>
            <div className="space-y-2">
              {strengths.map((s, i) => (
                <div key={i} className="flex items-start gap-2 p-2 bg-secondary/5 rounded">
                  <CheckCircle2 size={11} className="text-secondary mt-0.5 shrink-0" />
                  <span className="text-[11px] text-text-secondary leading-relaxed">{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-border p-4 card-shadow">
            <div className="flex items-center gap-1.5 mb-3">
              <AlertTriangle size={12} className="text-orange-500" />
              <span className="text-[10px] font-bold text-text uppercase tracking-wider">Areas to Improve</span>
            </div>
            <div className="space-y-2">
              {improvements.map((s, i) => (
                <div key={i} className="flex items-start gap-2 p-2 bg-orange-50 rounded">
                  <ArrowUpRight size={11} className="text-orange-500 mt-0.5 shrink-0" />
                  <span className="text-[11px] text-text-secondary leading-relaxed">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-lg border border-border p-4 card-shadow">
          <div className="flex items-center gap-1.5 mb-3">
            <Target size={12} className="text-primary" />
            <span className="text-[10px] font-bold text-text uppercase tracking-wider">AI Recommendations</span>
            <span className="text-[8px] text-text-tertiary ml-auto font-mono">Personalized for your weak areas</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {recommendations.map((rec, i) => (
              <div key={i} className="p-3 bg-white rounded-lg border border-border hover:border-secondary/30 transition-colors cursor-pointer group">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-base">{rec.icon}</span>
                  <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[8px] font-mono font-bold rounded">{rec.level}</span>
                </div>
                <div className="text-[11px] font-bold text-text mb-1">{rec.title}</div>
                <div className="text-[9px] text-text-tertiary leading-relaxed">{rec.reason}</div>
                <div className="mt-2 flex items-center gap-0.5 text-[9px] text-secondary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Start Practice <ChevronRight size={9} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
          <div className="flex items-center gap-2">
            <Star size={14} className="text-secondary" />
            <span className="text-[11px] text-text">You&apos;re making great progress! <strong>3 more sessions</strong> to unlock Level 4.</span>
          </div>
          <button className="px-3 py-1.5 bg-secondary text-text rounded text-[10px] font-medium">
            Practice Now →
          </button>
        </div>
      </div>
    </div>
  )
}
