"use client"

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Shield, ArrowUpRight } from "lucide-react"

const FOOTER_LINKS = {
  product: {
    title: "Product",
    links: [
      { label: "AI Mock Interviews", href: "/features" },
      { label: "Programming Platform", href: "/features" },
      { label: "Aptitude Tests", href: "/features" },
      { label: "Resume Builder", href: "/features" },
      { label: "For Institutions", href: "/enterprise" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Placement Journey", href: "/journey" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Individual Plans", href: "/individual" },
    ],
  },
}

// Explicit map so each platform's real URL is used.
// Must match the sameAs values in the JSON-LD Organization schema in layout.tsx.
const SOCIAL_LINKS: Record<string, string> = {
  LinkedIn: "https://linkedin.com/company/edvols",
  Twitter: "https://twitter.com/edvols",
  YouTube: "https://youtube.com/@edvols",
}

export function Footer() {
  return (
    <footer className="bg-primary/5 border-t border-primary/10">
      <div className="container-layout">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-5">
                <Image
                  src="/images/logo.png"
                  alt="EDVOLS"
                  width={45}
                  height={32}
                  className="shrink-0 object-contain"
                />
                <span className="text-lg font-bold text-text tracking-tight">EDVOLS</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed max-w-sm mb-6">
                The placement operating system for engineering students. Built by engineers who went through the grind.
              </p>

              <div className="space-y-2.5 mb-6">
                <a href="mailto:info@edvols.in" className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors">
                  <Mail size={14} className="text-text-tertiary" />
                  <span>info@edvols.in</span>
                </a>
                <a href="mailto:edvols.tech@gmail.com" className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors">
                  <Mail size={14} className="text-text-tertiary" />
                  <span>edvols.tech@gmail.com</span>
                </a>
                <a href="tel:+919019382425" className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors">
                  <Phone size={14} className="text-text-tertiary" />
                  <span>+91 90193 82425</span>
                </a>
                <div className="flex items-center gap-2 text-sm text-text-tertiary">
                  <MapPin size={14} />
                  <span>Bengaluru, India</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {Object.entries(SOCIAL_LINKS).map(([platform, href]) => (
                  <a
                    key={platform}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-text-tertiary hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {platform} <ArrowUpRight size={10} />
                  </a>
                ))}
              </div>
            </div>

            {Object.values(FOOTER_LINKS).map((section) => (
              <div key={section.title}>
                <h3 className="font-mono text-xs font-bold text-text mb-4 uppercase tracking-wider">{section.title}</h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-text-secondary hover:text-primary transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs text-text-tertiary">
              <span className="font-mono">&copy; {new Date().getFullYear()} EDVOLS</span>
              <span className="hidden md:inline">·</span>
              <div className="hidden md:flex items-center gap-1.5">
                <Shield size={10} className="text-secondary" />
                <span className="font-mono">SOC 2 · GDPR · 256-bit encryption</span>
              </div>
            </div>
            <p className="text-xs text-text-tertiary font-mono">
              Built for engineers, by engineers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
