"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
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

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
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
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[9999] transition-all duration-300",
        isScrolled
          ? "bg-[#0A0E0F]/95 backdrop-blur-md border-b border-violet/10 shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
          : "bg-[#0A0E0F]/40 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #1B4332, #7C5CFF)" }}
            >
              <span className="text-white font-bold text-sm font-mono">E</span>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">EDVOLS</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 text-sm font-medium text-white/60 hover:text-violet transition-colors rounded hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a href="https://app.edvols.in" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-sm font-medium text-white/50 hover:text-white transition-colors">
              Log in
            </a>
            <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
              <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-violet/25 active:scale-[0.98] cursor-pointer" style={{ background: "linear-gradient(135deg, #1B4332, #7C5CFF)" }}>
                <ArrowRight size={14} />
                Get Started
              </button>
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-white/70 rounded hover:bg-white/10 transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#0A0E0F]/98 backdrop-blur-md border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-0.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-2.5 px-3 text-sm font-medium text-white/60 hover:text-violet hover:bg-white/5 rounded transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 space-y-2 border-t border-white/5 mt-2">
                <a href="https://app.edvols.in" target="_blank" rel="noopener noreferrer" className="block">
                  <button className="w-full py-2.5 px-4 text-sm font-medium text-white/60 border border-white/10 rounded-lg hover:bg-white/5 hover:text-white transition-all cursor-pointer" onClick={() => setIsMobileOpen(false)}>
                    Log in
                  </button>
                </a>
                <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer" className="block">
                  <button className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-violet/25 active:scale-[0.98] cursor-pointer" style={{ background: "linear-gradient(135deg, #1B4332, #7C5CFF)" }} onClick={() => setIsMobileOpen(false)}>
                    <ArrowRight size={14} />
                    Get Started
                  </button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
