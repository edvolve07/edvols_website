"use client"

import { useState } from "react"
import { DashboardMockup } from "../mockups/dashboard-mockup"
import { InterviewMockup } from "../mockups/interview-mockup"
import { ReportMockup } from "../mockups/report-mockup"
import { Section, SectionHeader } from "../ui/section"
import { BarChart3, Mic, FileText } from "lucide-react"

const tabs = [
  { id: "dashboard", label: "Student Dashboard", icon: BarChart3, description: "Track your progress across all preparation modules" },
  { id: "interview", label: "Live Interview", icon: Mic, description: "Real-time AI interview with instant feedback" },
  { id: "report", label: "Performance Report", icon: FileText, description: "Detailed analytics and personalized recommendations" },
] as const

type TabId = (typeof tabs)[number]["id"]

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("dashboard")

  return (
    <Section id="product">
      <div className="relative grid-bg opacity-40 absolute inset-0 pointer-events-none" />
      <div className="relative z-10">
        <SectionHeader
          badge="PRODUCT"
          title="What you actually get"
          subtitle="No stock photos. Here's what the real product looks like — every screen, every interaction."
        />

        {/* Tab navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-lg border border-border p-1 card-shadow">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-secondary text-text shadow-sm"
                    : "text-text-secondary hover:text-text"
                }`}
              >
                <tab.icon size={14} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab description */}
        <div className="text-center mb-6">
          <p className="text-sm text-text-secondary">
            {tabs.find((t) => t.id === activeTab)?.description}
          </p>
        </div>

        {/* Mockup panels */}
        <div className="max-w-5xl mx-auto">
          {activeTab === "dashboard" && <DashboardMockup />}
          {activeTab === "interview" && <InterviewMockup />}
          {activeTab === "report" && <ReportMockup />}
        </div>
      </div>
    </Section>
  )
}
