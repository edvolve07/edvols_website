"use client"

import { Mic, Video, Clock, Code2, CheckCircle2, Circle, Eye, Brain } from "lucide-react"

const codeSnippet = `async function getOrdersSummary(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      orders: true,  // ← N+1 problem here
    }
  });
  return user.orders.map(order => ({
    ...order,
    items: await prisma.orderItem.findMany({
      where: { orderId: order.id }
    })
  }));
}`

const scoreCategories = [
  { label: "Voice Clarity", score: 85, icon: Mic, color: "text-secondary" },
  { label: "Eye Contact", score: 78, icon: Eye, color: "text-blue-400" },
  { label: "Content Depth", score: 82, icon: Brain, color: "text-amber-400" },
]

export function InterviewMockup() {
  return (
    <div className="bg-white rounded-lg border border-border overflow-hidden card-shadow-lg">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border-b border-border/60">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded border border-border/50 text-[11px] text-text-tertiary font-mono max-w-[260px]">
            <svg className="w-3 h-3 flex-shrink-0 text-secondary" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
            app.edvols.in/interview/active
          </div>
        </div>
        <div className="w-16" />
      </div>

      <div className="flex min-h-[500px]">
        {/* Main interview area */}
        <div className="flex-1 flex flex-col bg-background">
          {/* Interview header bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
                <span className="text-white text-[10px] font-bold font-mono">E</span>
              </div>
              <div>
                <div className="text-[11px] font-bold text-text">Technical Interview — Round 3</div>
                <div className="text-[9px] text-text-tertiary">Level 3 · DSA & Problem Solving</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-red-50 rounded border border-red-200">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-red-600">REC</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-text-tertiary">
                <Clock size={10} />
                <span className="font-mono">14:32</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-text-tertiary">
                <span className="font-mono">Q3 of 5</span>
              </div>
            </div>
          </div>

          {/* Video + Code split */}
          <div className="flex-1 flex">
            {/* Video interview area */}
            <div className="flex-1 relative bg-charcoal">
              {/* Question as text overlay */}
              <div className="absolute top-3 left-3 right-3 z-10">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                  <div className="text-[9px] font-mono text-secondary/80 mb-1">QUESTION 3 OF 5 — DEBUGGING</div>
                  <p className="text-[11px] text-white leading-relaxed">
                    You discover a critical production issue. A specific ORM query is holding database connections too long under load. Walk me through how you&apos;d debug and fix this.
                  </p>
                </div>
              </div>

              {/* Camera preview — large centered */}
              <div className="absolute inset-0 flex items-center justify-center pt-12">
                <div className="w-28 h-28 rounded-full bg-primary/15 border-2 border-primary/25 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white/30 font-mono">PS</span>
                </div>
              </div>

              {/* Camera On label */}
              <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 bg-black/40 rounded text-[9px] text-white/50 z-10">
                <Video size={9} /> Camera On
              </div>

              {/* Mini self-view */}
              <div className="absolute bottom-3 right-3 w-20 h-14 rounded border border-white/20 bg-charcoal-mid overflow-hidden z-10">
                <div className="w-full h-full flex items-center justify-center bg-primary/10">
                  <span className="text-[10px] font-bold text-white/40 font-mono">PS</span>
                </div>
              </div>

              {/* Code overlay (small, bottom-left) */}
              <div className="absolute bottom-16 left-3 w-[200px] bg-charcoal-mid/90 backdrop-blur-sm rounded border border-white/10 p-2 hidden lg:block z-10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[8px] font-mono text-slate-400">Code Context</span>
                  <span className="text-[7px] font-mono text-secondary">TypeScript</span>
                </div>
                <pre className="text-[7px] font-mono leading-[1.5] text-slate-400 overflow-x-auto max-h-[80px] overflow-y-auto">
                  <code>{codeSnippet}</code>
                </pre>
              </div>
            </div>

            {/* Right sidebar — live analysis */}
            <div className="w-[160px] bg-white border-l border-border p-3 space-y-3 hidden md:block">
              <div className="text-[10px] font-bold text-text uppercase tracking-wider">Live Analysis</div>

              {scoreCategories.map((cat) => (
                <div key={cat.label}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1">
                      <cat.icon size={9} className={cat.color} />
                      <span className="text-[9px] text-text-secondary">{cat.label}</span>
                    </div>
                    <span className={`text-[10px] font-mono font-bold ${cat.color}`}>{cat.score}</span>
                  </div>
                  <div className="h-1.5 bg-border-light rounded-full overflow-hidden">
                    <div className="h-full bg-secondary rounded-full" style={{ width: `${cat.score}%` }} />
                  </div>
                </div>
              ))}

              <div className="pt-2 border-t border-border space-y-1.5">
                <div className="text-[9px] font-bold text-text">Question Progress</div>
                {["Q1: HR Icebreaker", "Q2: Technical Concept", "Q3: Debugging (active)", "Q4: Coding Challenge", "Q5: Wrap-up"].map(
                  (q, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      {i < 2 ? (
                        <CheckCircle2 size={9} className="text-secondary flex-shrink-0" />
                      ) : i === 2 ? (
                        <Circle size={9} className="text-secondary flex-shrink-0 animate-pulse" />
                      ) : (
                        <Circle size={9} className="text-border flex-shrink-0" />
                      )}
                      <span className={`text-[8px] ${i === 2 ? "text-secondary font-medium" : i < 2 ? "text-text-tertiary line-through" : "text-text-tertiary"}`}>
                        {q}
                      </span>
                    </div>
                  )
                )}
              </div>

              <div className="pt-2 border-t border-border">
                <div className="text-[9px] font-bold text-text mb-1">Performance Tips</div>
                <div className="p-2 bg-secondary/5 rounded border border-secondary/10">
                  <div className="text-[8px] text-secondary leading-relaxed">
                    Strong debugging methodology. Consider adding more specifics about monitoring and post-fix verification.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-white border-t border-border">
            <div className="flex items-center gap-1.5">
              <button className="w-8 h-8 rounded bg-secondary text-white flex items-center justify-center">
                <Mic size={14} />
              </button>
              <button className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center">
                <Video size={14} />
              </button>
              <button className="w-8 h-8 rounded bg-gray-100 text-text-tertiary flex items-center justify-center">
                <Code2 size={14} />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-[9px] text-text-tertiary font-mono">AI analyzing voice & video...</div>
              <button className="px-3 py-1.5 bg-red-500 text-white rounded text-[10px] font-medium hover:bg-red-600 transition-colors">
                End Interview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
