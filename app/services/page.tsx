"use client"

import { Navigation } from "@/components/navigation"
import { NotificationTicker } from "@/components/notification-ticker"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  FileText,
  Paintbrush,
  Globe,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Users,
  MessageCircle,
} from "lucide-react"

export default function ServicesPage() {
  const serviceDetails = [
    {
      title: "Form Help",
      titleHi: "फॉर्म भरने में मदद",
      icon: FileText,
      color: "bg-orange-50",
      description:
        "Government forms, Aadhaar, PAN, Passport applications, and more. We handle all your document needs.",
      descriptionHi: "सरकारी फॉर्म, आवेदन, दस्तावेज़ - हम सब कुछ हैंडल करते हैं",
      services: ["Aadhaar Registration", "PAN Card", "Passport Form", "Bank Account", "Government Scheme Applications"],
      servicesHi: ["आधार रजिस्ट्रेशन", "पैन कार्ड", "पासपोर्ट फॉर्म", "बैंक खाता", "सरकारी योजना आवेदन"],
    },
    {
      title: "Design Work",
      titleHi: "डिज़ाइन सेवा",
      icon: Paintbrush,
      color: "bg-pink-50",
      description: "Professional designs for your business. Social media graphics, posters, logos, and business cards.",
      descriptionHi: "पोस्टर, लोगो, ग्राफिक्स - आपका ब्रांड सुंदर बनाएं",
      services: ["Logo Design", "Poster Design", "Social Media Graphics", "Business Cards", "Banner Design"],
      servicesHi: ["लोगो डिज़ाइन", "पोस्टर", "सोशल मीडिया", "बिजनेस कार्ड", "बैनर डिज़ाइन"],
    },
    {
      title: "Website Building",
      titleHi: "वेबसाइट बिल्डिंग",
      icon: Globe,
      color: "bg-blue-50",
      description: "Small business websites, portfolios, and landing pages. Get your online presence today.",
      descriptionHi: "प्रोफेशनल वेबसाइट - अपना ऑनलाइन उपस्थिति बनाएं",
      services: ["Business Website", "Portfolio", "E-Commerce", "Blog", "Landing Pages"],
      servicesHi: ["बिजनेस साइट", "पोर्टफोलियो", "ई-कॉमर्स", "ब्लॉग", "लैंडिंग पेज"],
    },
    {
      title: "Ticket Booking",
      titleHi: "टिकट बुकिंग",
      icon: Calendar,
      color: "bg-green-50",
      description: "Train, bus, flight, hotel, and event bookings. Best prices guaranteed with no hidden charges.",
      descriptionHi: "ट्रेन, बस, उड़ान, इवेंट्स - आसान बुकिंग",
      services: ["Train Ticket", "Bus Ticket", "Flight Bookings", "Hotel Reservations", "Event & Shows"],
      servicesHi: ["रेल टिकट", "बस टिकट", "फ्लाइट", "होटल", "इवेंट्स"],
    },
  ]

  const whyChooseUs = [
    {
      icon: Users,
      title: "For Everyone",
      titleHi: "आम लोगों के लिए",
      description: "Simple language, no jargon - easy conversation",
      descriptionHi: "कोई जटिल भाषा नहीं - आसान बातचीत",
    },
    {
      icon: Clock,
      title: "Always Available",
      titleHi: "9AM से 9PM",
      description: "Every day - anytime support you need",
      descriptionHi: "हर दिन उपलब्ध - हर समय आपकी मदद",
    },
    {
      icon: DollarSign,
      title: "Affordable",
      titleHi: "सस्ती कीमत",
      description: "No hidden charges - transparent pricing",
      descriptionHi: "छिपी कीमत नहीं - साफ दाम",
    },
    {
      icon: CheckCircle2,
      title: "100% Secure",
      titleHi: "सुरक्षित",
      description: "Your data is safe - privacy guaranteed",
      descriptionHi: "आपके डेटा सुरक्षित है - गोपनीयता गारंटी",
    },
  ]

  return (
    <>
      <Navigation />
      <NotificationTicker />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-accent/20 to-background py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Our Services</h1>
            <p className="text-sm text-muted-foreground mb-4">हमारी सभी सेवाएं</p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              One place, four services. Forms, Design, Websites, and Tickets - everything you need.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto space-y-12">
            {serviceDetails.map((service, i) => {
              const Icon = service.icon
              return (
                <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <div className={`${service.color} rounded-lg p-8 flex items-center justify-center min-h-64`}>
                    <Icon size={120} className="text-primary/40" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">{service.title}</h2>
                    <p className="text-xs text-muted-foreground mb-4">{service.titleHi}</p>
                    <p className="text-muted-foreground mb-6">{service.description}</p>

                    <div className="mb-6">
                      <h3 className="font-semibold text-foreground mb-3">Included Services</h3>
                      <ul className="space-y-2">
                        {service.services.map((item, j) => (
                          <li key={j} className="flex items-start gap-2">
                            <CheckCircle2 size={16} className="text-primary flex-shrink-0 mt-1" />
                            <span className="text-sm text-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-muted-foreground mt-3">{service.servicesHi.join(" • ")}</p>
                    </div>

                    <div className="flex gap-3 flex-col md:flex-row">
                      <Button asChild className="bg-primary hover:bg-primary/90 flex-1">
                        <Link href="/request">Book This Service</Link>
                      </Button>
                      <Button
                        onClick={() => {
                          const message = `Hi 9to9 Hub, I'm interested in your ${service.title} service. Please provide more details.\n\nThank you!`
                          window.open(`https://wa.me/917986080221?text=${encodeURIComponent(message)}`, "_blank")
                        }}
                        className="bg-green-500 hover:bg-green-600 text-white flex-1 md:flex-none flex items-center justify-center gap-2"
                      >
                        <MessageCircle size={18} />
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-2">Why Choose Us?</h2>
            <p className="text-center text-sm text-muted-foreground mb-12">हमें क्यों चुनें?</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {whyChooseUs.map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="bg-card border border-border rounded-lg p-6">
                    <Icon className="text-primary mb-4" size={32} />
                    <h3 className="text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{item.titleHi}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center bg-primary text-primary-foreground rounded-lg p-12">
            <h2 className="text-3xl font-bold mb-2">Have Questions?</h2>
            <p className="text-sm text-primary-foreground/90 mb-2">कोई सवाल हैं?</p>
            <p className="text-lg mb-8 opacity-90">Contact us or book directly.</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-white/10 bg-transparent"
              >
                <Link href="/request">Book Now</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
