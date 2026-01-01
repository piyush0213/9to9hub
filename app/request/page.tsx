"use client"

import type React from "react"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { NotificationTicker } from "@/components/notification-ticker"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { FileText, Paintbrush, Globe, Calendar, Mail, MapPin, CheckCircle2, MessageCircle } from "lucide-react"
import { openWhatsApp, generateMessage } from "@/lib/whatsapp"

export default function RequestPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const services = [
    { id: "form", label: "फॉर्म भरना / Form Help", icon: FileText },
    { id: "design", label: "डिज़ाइन / Design", icon: Paintbrush },
    { id: "website", label: "वेबसाइट / Website", icon: Globe },
    { id: "ticket", label: "टिकट / Ticket Booking", icon: Calendar },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const whatsappMessage = generateMessage(formData)
    openWhatsApp(whatsappMessage)

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", phone: "", email: "", service: "", message: "" })
    }, 5000)
  }

  return (
    <>
      <Navigation />
      <NotificationTicker />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-accent/20 to-background py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">सेवा माँगें / Request a Service</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              आसान फॉर्म भरें - बाकी हम देखेंगे। Fill the form - we'll handle the rest.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Left - Why Us */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">यह क्यों आसान है / Why Easy?</h2>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-foreground">तुरंत जवाब / Instant Response</h3>
                      <p className="text-sm text-muted-foreground">24 घंटे में संपर्क</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-foreground">कोई छिपी कीमत नहीं / No Hidden Cost</h3>
                      <p className="text-sm text-muted-foreground">साफ और पारदर्शी</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-foreground">सुरक्षित डेटा / Secure Data</h3>
                      <p className="text-sm text-muted-foreground">आपकी गोपनीयता पहली</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-foreground">आसान भाषा / Simple Words</h3>
                      <p className="text-sm text-muted-foreground">कोई जटिलता नहीं</p>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mt-12 space-y-4">
                  <h3 className="font-bold text-foreground">या सीधे संपर्क करें / Or Contact Directly</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <MessageCircle className="text-primary flex-shrink-0" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">WhatsApp / फोन</p>
                        <div className="flex gap-2">
                          <a
                            href="https://wa.me/917986080221"
                            className="font-semibold text-primary hover:text-primary/80"
                          >
                            +91-7986
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="text-primary flex-shrink-0" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">ईमेल / Email</p>
                        <a
                          href="mailto:contact9to9hub@gmail.com"
                          className="font-semibold text-primary hover:text-primary/80"
                        >
                          contact9to9hub@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="text-primary flex-shrink-0" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">समय / Hours</p>
                        <p className="font-semibold text-foreground">9:00 AM - 9:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Form */}
              <div className="md:col-span-2">
                <div className="bg-card border border-border rounded-lg p-8">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="text-green-600" size={32} />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">धन्यवाद! / Thank You!</h3>
                      <p className="text-muted-foreground mb-4">
                        आपका संदेश WhatsApp पर भेज दिया गया है। हम जल्द ही संपर्क करेंगे।
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Your message has been sent on WhatsApp. We'll contact you soon.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          आपका नाम / Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="नाम लिखें / Enter your name"
                          className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">फोन नंबर / Phone *</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="10 अंक / 10 digits"
                            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">ईमेल / Email</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@email.com"
                            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          कौन सी सेवा चाहिए? / Which Service? *
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                          <option value="">एक सेवा चुनें / Select a service</option>
                          {services.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">विवरण / Details *</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          placeholder="अपनी जरूरत बताएं... / Tell us what you need..."
                          rows={5}
                          className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-green-500 hover:bg-green-600 text-white py-3 text-base flex items-center justify-center gap-2"
                      >
                        <MessageCircle size={20} />
                        WhatsApp पर भेजें / Send on WhatsApp
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        आपका डेटा सुरक्षित है। हम सीधे WhatsApp पर आपसे बात करेंगे। Your data is secure. We'll chat directly on
                        WhatsApp.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">हमें विश्वास दें / Trust Us</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { number: "1000+", label: "खुश ग्राहक / Customers" },
                { number: "100%", label: "सुरक्षा / Secure" },
                { number: "24/7", label: "सहायता / Support" },
                { number: "9-9", label: "उपलब्ध / Hours" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-2xl md:text-3xl font-bold text-primary">{stat.number}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
