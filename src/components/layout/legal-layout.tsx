"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AnimatedSection } from "@/components/ui/animated-section"

interface LegalSection {
  heading: string
  body: string[]
}

interface LegalPageProps {
  badge: string
  title: string
  updatedAt: string
  intro: string
  sections: LegalSection[]
}

export function LegalPage({ badge, title, updatedAt, intro, sections }: LegalPageProps) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative pt-12 md:pt-16 pb-20 overflow-hidden">
          <div className="absolute inset-0 hero-gradient" />
          <div className="relative container-layout">
            <AnimatedSection>
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
                  <span className="text-sm font-medium text-primary">{badge}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">{title}</h1>
                <p className="text-sm text-text-secondary">Last updated: {updatedAt}</p>
              </div>
              <p className="text-text-secondary leading-relaxed max-w-3xl mx-auto mb-12">{intro}</p>

              <div className="max-w-3xl mx-auto space-y-10">
                {sections.map((section) => (
                  <div key={section.heading}>
                    <h2 className="text-xl font-bold text-text mb-3">{section.heading}</h2>
                    {section.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)} className="text-text-secondary leading-relaxed mb-3">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
