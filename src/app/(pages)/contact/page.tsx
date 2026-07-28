"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock, Send, Check, ExternalLink, MessageCircle, Globe, MessageSquareShare, HelpCircle } from "lucide-react"
import { motion } from "framer-motion"

const CONTACT_INFO = [
  { icon: Mail, label: "Support Email", value: "info@edvols.in", href: "mailto:info@edvols.in", sub: "We respond within 24 hours" },
  { icon: Mail, label: "Alternate Email", value: "edvols.tech@gmail.com", href: "mailto:edvols.tech@gmail.com", sub: "For enterprise inquiries" },
  { icon: Phone, label: "Phone", value: "+91 90193 82425", href: "tel:+919019382425", sub: "Mon - Sat, 9 AM - 6 PM" },
  { icon: MapPin, label: "Office", value: "Bengaluru, Karnataka, India", sub: "INDIA" },
  { icon: Clock, label: "Business Hours", value: "Monday - Saturday", sub: "9:00 AM - 6:00 PM IST" },
]

const SOCIAL_LINKS = [
  { icon: MessageSquareShare, label: "LinkedIn", href: "https://linkedin.com/company/edvols" },
  { icon: ExternalLink, label: "Twitter", href: "https://twitter.com/edvols" },
  { icon: Globe, label: "YouTube", href: "https://youtube.com/@edvols" },
  { icon: Globe, label: "Website", href: "https://edvols.com" },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await new Promise((r) => setTimeout(r, 1500))
    setSubmitted(true)
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 mesh-gradient" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-4 py-1.5 mb-4">
                  <MessageCircle size={14} className="text-primary" />
                  <span className="text-sm font-medium text-primary">Get in Touch</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">Contact Us</h1>
                <p className="text-lg text-text-secondary max-w-xl mx-auto">
                  Have questions about our platform, pricing, or enterprise plans? We&apos;d love to hear from you.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <AnimatedSection delay={0.1}>
                <div className="space-y-4">
                  {CONTACT_INFO.map((item) => (
                    <Card key={item.label}>
                      <CardContent className="flex items-start gap-4 p-5">
                        <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center flex-shrink-0">
                          <item.icon size={20} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-text-secondary">{item.label}</p>
                          {item.href ? (
                            <a href={item.href} className="text-sm font-medium text-text hover:text-primary transition-colors">
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-text">{item.value}</p>
                          )}
                          <p className="text-[10px] text-muted mt-0.5">{item.sub}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-5 border border-primary/10">
                    <p className="text-xs font-semibold text-text uppercase tracking-wider mb-3">Follow Us</p>
                    <div className="flex gap-3">
                      {SOCIAL_LINKS.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all card-shadow text-text-secondary">
                          <link.icon size={16} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2} className="lg:col-span-2">
                <Card>
                  <CardContent className="p-8">
                    {submitted ? (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Check size={32} className="text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-text mb-2">Message Sent!</h3>
                        <p className="text-text-secondary text-sm mb-6">We&apos;ll get back to you within 24 hours.</p>
                        <Button variant="primary" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Input label="Your Name" placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                          <Input label="Email Address" type="email" placeholder="john@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Input label="Phone Number" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                          <Input label="Subject" placeholder="How can we help?" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text mb-1.5">Message</label>
                          <textarea className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-text transition-all placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none resize-none" rows={5} placeholder="Tell us more about your inquiry..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                        </div>
                        <Button variant="primary" size="lg" type="submit" className="w-full">
                          <Send size={18} className="mr-2" /> Send Message
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            <AnimatedSection>
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border border-primary/10 text-center">
                <HelpCircle size={32} className="mx-auto mb-3 text-primary" />
                <h3 className="text-xl font-bold text-text mb-2">Still have questions?</h3>
                <p className="text-text-secondary text-sm mb-6">Check our FAQ page for quick answers</p>
                <a href="/faq">
                  <Button variant="primary" icon={<ExternalLink size={16} />}>
                    Visit FAQ
                  </Button>
                </a>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
