"use client"

import { Mail, Phone, MapPin, Globe, MessageSquareShare, ExternalLink, Heart } from "lucide-react"

const FOOTER_LINKS = {
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "/contact" },
    ],
  },
  products: {
    title: "Products",
    links: [
      { label: "AI Mock Interviews", href: "/#features" },
      { label: "Programming Platform", href: "/#features" },
      { label: "Aptitude Tests", href: "/#features" },
      { label: "Resume Builder", href: "/#features" },
      { label: "For Institutions", href: "/enterprise" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Placement Journey", href: "/#journey" },
      { label: "Success Stories", href: "/#testimonials" },
    ],
  },
}

const SOCIAL_LINKS = [
  { icon: MessageSquareShare, href: "https://linkedin.com/company/edvols", label: "LinkedIn" },
  { icon: ExternalLink, href: "https://twitter.com/edvols", label: "Twitter" },
  { icon: Globe, href: "https://youtube.com/@edvols", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="text-xl font-bold">EDVOLS</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
                Your complete AI placement operating system. Preparing students for dream careers through intelligent mock interviews, assessments, and personalized guidance.
              </p>
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {Object.values(FOOTER_LINKS).map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold text-white mb-4 text-sm">{section.title}</h3>
                <ul className="space-y-3">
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

            <div>
              <h3 className="font-semibold text-white mb-4 text-sm">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <Mail size={14} className="text-slate-500" />
                  <a href="mailto:support@edvols.com" className="hover:text-white transition-colors">support@edvols.com</a>
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <Phone size={14} className="text-slate-500" />
                  <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-400">
                  <MapPin size={14} className="text-slate-500 mt-0.5 flex-shrink-0" />
                  <span>Bengaluru, Karnataka, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} EDVOLS. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Refund Policy</a>
            </div>
            <p className="text-sm text-slate-500 flex items-center gap-1">
              Made with <Heart size={14} className="text-red-400" /> for education
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
