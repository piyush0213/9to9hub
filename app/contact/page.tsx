"use client"

import type React from "react"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { NotificationTicker } from "@/components/notification-ticker"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Mail, MessageSquare, Clock, CheckCircle2 } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  return (
    <>
      <Navigation />
      <NotificationTicker />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-accent/20 to-background py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Contact Us</h1>
            <p className="text-sm text-muted-foreground mb-4">हमसे संपर्क करें</p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Any questions or need help? We're here for you. Get in touch with us today!
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Contact Methods */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <MessageSquare className="text-primary mx-auto mb-4" size={32} />
                <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <a href="https://wa.me/917986080221" className="hover:text-primary font-semibold">
                      +91 7986 080221
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <a href="https://wa.me/919478460117" className="hover:text-primary font-semibold">
                      +91 9478 460117
                    </a>
                  </p>
                </div>
                <p className="text-xs text-muted-foreground mt-3">9AM - 9PM, Every Day</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <Mail className="text-primary mx-auto mb-4" size={32} />
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <p className="text-sm text-muted-foreground">
                  <a href="mailto:contact9to9hub@gmail.com" className="hover:text-primary font-semibold">
                    contact9to9hub@gmail.com
                  </a>
                </p>
                <p className="text-xs text-muted-foreground mt-3">Reply within 2 hours</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <Clock className="text-primary mx-auto mb-4" size={32} />
                <h3 className="font-semibold text-foreground mb-2">Hours</h3>
                <p className="text-sm text-muted-foreground">
                  9:00 AM - 9:00 PM
                  <br />
                  Every Day
                </p>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Left - FAQ */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Frequently Asked Questions</h2>
                <p className="text-sm text-muted-foreground mb-6">अक्सर पूछे जाने वाले</p>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Is my data secure?</h3>
                    <p className="text-sm text-muted-foreground">
                      Yes! We provide the highest level of security. Your information is never shared with anyone.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">How fast will I get a response?</h3>
                    <p className="text-sm text-muted-foreground">
                      Usually within 2 hours via email, or instantly via WhatsApp. Choose your preferred contact method.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Are there hidden charges?</h3>
                    <p className="text-sm text-muted-foreground">
                      Absolutely not! We work with complete transparency. Pricing is provided upfront.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Do you serve all cities?</h3>
                    <p className="text-sm text-muted-foreground">
                      Yes! We provide online services across all of India. Wherever you are, we can help.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Do you speak Hindi?</h3>
                    <p className="text-sm text-muted-foreground">
                      Yes! We provide services in both English and Hindi. Choose your preferred language.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right - Contact Form */}
              <div>
                <div className="bg-card border border-border rounded-lg p-8">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="text-green-600" size={32} />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                      <p className="text-muted-foreground">We'll be in touch soon!</p>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold text-foreground mb-6">Send us a Message</h3>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Name *</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your name"
                            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Email *</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your@email.com"
                            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Subject *</label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            placeholder="What's this about?"
                            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Message *</label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            placeholder="Write your message..."
                            rows={5}
                            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2"
                        >
                          Send Message
                        </Button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <MessageSquare className="mx-auto mb-4" size={40} />
            <h2 className="text-3xl font-bold mb-2">Get Connected</h2>
            <p className="text-sm text-primary-foreground/90 mb-4">जुड़ें हमारे साथ</p>
            <p className="text-lg mb-8 opacity-90">Contact us anytime, any way you prefer. We're here to help.</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
                <a href="https://wa.me/917986080221">WhatsApp Us</a>
              </Button>
              <Button asChild className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
                <a href="mailto:contact9to9hub@gmail.com">Email Us</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
