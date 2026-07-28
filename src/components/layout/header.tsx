"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Features", href: "/#features" },
  { label: "Journey", href: "/#journey" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Institutions", href: "/enterprise" },
  { label: "FAQ", href: "/#faq" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ["features", "journey", "pricing", "faq"]
    const elements = sectionIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting)
        if (visible.length > 0) {
          const topMost = visible.reduce((prev, curr) =>
            curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev
          )
          setActiveSection(topMost.target.id)
        }
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: 0 }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isMobileOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-[9999] flex justify-center pt-3 md:pt-4 pointer-events-none">
      <div className={cn(
        "w-full max-w-5xl mx-4 transition-all duration-300 relative",
        isScrolled ? "pt-0" : "pt-0"
      )}>
        <div
          className={cn(
            "pointer-events-auto flex items-center justify-between transition-all duration-300 rounded-full border",
            isScrolled
              ? "bg-white/95 backdrop-blur-md border-gray-200 shadow-xl h-12 md:h-14 px-3 md:px-4"
              : "bg-white/95 backdrop-blur-md border-gray-200/80 shadow-md h-14 md:h-16 px-4 md:px-5"
          )}
        >
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="EDVOLS"
              width={45}
              height={32}
              className="flex-shrink-0 object-contain"
              priority
            />
            <span className={cn(
              "font-bold tracking-tight text-text transition-all duration-300",
              isScrolled ? "text-base" : "text-lg"
            )}>
              EDVOLS
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.startsWith("/#") ? item.href.slice(2) : ""
              const isActive = sectionId && activeSection === sectionId
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-1.5 text-sm font-medium transition-colors rounded-full",
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-text-secondary hover:text-primary hover:bg-primary/5"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="https://app.edvols.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-sm font-medium text-text-secondary hover:text-primary transition-colors relative group"
            >
              Log in
              <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
            </a>
            <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
              <button className="group inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-full bg-primary hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] cursor-pointer">
                <span>Get Started</span>
                <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-text-secondary rounded-full hover:bg-gray-100 transition-colors pointer-events-auto"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="pointer-events-auto absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden origin-top"
            >
              <div className="px-4 py-4 space-y-0.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block py-2.5 px-3 text-sm font-medium text-text-secondary hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-3 space-y-2 border-t border-gray-100 mt-2">
                  <a href="https://app.edvols.in" target="_blank" rel="noopener noreferrer" className="block">
                    <button
                      className="w-full py-2.5 px-4 text-sm font-medium text-text-secondary border border-gray-200 rounded-full hover:bg-gray-50 hover:text-primary transition-all cursor-pointer"
                      onClick={() => setIsMobileOpen(false)}
                    >
                      Log in
                    </button>
                  </a>
                  <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer" className="block">
                    <button
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white rounded-full bg-primary hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] cursor-pointer"
                      onClick={() => setIsMobileOpen(false)}
                    >
                      <ArrowRight size={14} />
                      Get Started
                    </button>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}