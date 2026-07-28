"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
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
        "fixed top-0 left-0 right-0 z-[9999] transition-all duration-200",
        isScrolled
          ? "bg-white/[0.96] backdrop-blur-md border-b border-border shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          : "bg-white/[0.9] backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm font-mono">E</span>
            </div>
            <span className="text-lg font-bold text-text tracking-tight">EDVOLS</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 text-sm font-medium text-text-secondary hover:text-primary transition-colors rounded hover:bg-primary/5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a href="https://app.edvols.in" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="sm" className="text-text-secondary">
                Log in
              </Button>
            </a>
            <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="sm" icon={<ArrowRight size={14} />}>
                Get Started
              </Button>
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-text rounded hover:bg-primary/5 transition-colors"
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
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-0.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-2.5 px-3 text-sm font-medium text-text-secondary hover:text-primary hover:bg-primary/5 rounded transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 space-y-2 border-t border-border-light mt-2">
                <a href="https://app.edvols.in" target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="outline" className="w-full" onClick={() => setIsMobileOpen(false)}>
                    Log in
                  </Button>
                </a>
                <a href="https://app.edvols.in/signup?plan=advanced" target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="primary" className="w-full" icon={<ArrowRight size={14} />} onClick={() => setIsMobileOpen(false)}>
                    Get Started
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
