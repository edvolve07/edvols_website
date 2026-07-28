"use client"

import { Mail, Phone, MapPin, Shield, ArrowUpRight } from "lucide-react"

const FOOTER_LINKS = {
  product: {
    title: "Product",
    links: [
      { label: "AI Mock Interviews", href: "/#features" },
      { label: "Programming Platform", href: "/#features" },
      { label: "Aptitude Tests", href: "/#features" },
      { label: "Resume Builder", href: "/#features" },
      { label: "For Institutions", href: "/enterprise" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/#faq" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Refund Policy", href: "#" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Placement Journey", href: "/#journey" },
      { label: "Success Stories", href: "/#testimonials" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Individual Plans", href: "/individual" },
    ],
  },
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                  <span className="text-charcoal font-bold text-sm font-mono">E</span>
                </div>
                <span className="text-lg font-bold tracking-tight">EDVOLS</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
                The placement operating system for engineering students. Built by engineers who went through the grind.
              </p>

              <div className="space-y-2.5 mb-6">
                <a href="mailto:info@edvols.in" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                  <Mail size={14} className="text-slate-500" />
                  <span>info@edvols.in</span>
                </a>
                <a href="mailto:edvols.tech@gmail.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                  <Mail size={14} className="text-slate-500" />
                  <span>edvols.tech@gmail.com</span>
                </a>
                <a href="tel:+919019382425" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                  <Phone size={14} className="text-slate-500" />
                  <span>+91 90193 82425</span>
                </a>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={14} />
                  <span>Bengaluru, India</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {["LinkedIn", "Twitter", "YouTube"].map((platform) => (
                  <a
                    key={platform}
                    href={`https://${platform.toLowerCase()}.com/edvols`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-slate-500 hover:text-secondary transition-colors flex items-center gap-1"
                  >
                    {platform} <ArrowUpRight size={10} />
                  </a>
                ))}
              </div>
            </div>

            {Object.values(FOOTER_LINKS).map((section) => (
              <div key={section.title}>
                <h3 className="font-mono text-xs font-bold text-slate-300 mb-4 uppercase tracking-wider">{section.title}</h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="font-mono">&copy; {new Date().getFullYear()} EDVOLS</span>
              <span className="hidden md:inline">·</span>
              <div className="hidden md:flex items-center gap-1.5">
                <Shield size={10} className="text-secondary" />
                <span className="font-mono">SOC 2 · GDPR · 256-bit encryption</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-mono">
              Built for engineers, by engineers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
