import { Navigation } from "@/components/navigation"
import { NotificationTicker } from "@/components/notification-ticker"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { FileText, Paintbrush, Globe, Calendar, ArrowRight, CheckCircle2 } from "lucide-react"

export default function Home() {
  const services = [
    {
      icon: FileText,
      title: "Form Help",
      titleHi: "फॉर्म भरने में मदद",
      description: "Government forms, applications, documents - we'll help you handle everything",
      color: "bg-orange-50",
    },
    {
      icon: Paintbrush,
      title: "Design Work",
      titleHi: "डिज़ाइन सेवा",
      description: "Posters, logos, graphics - make your brand look beautiful",
      color: "bg-pink-50",
    },
    {
      icon: Globe,
      title: "Website Building",
      titleHi: "वेबसाइट बिल्डिंग",
      description: "Professional websites for your business - build your online presence today",
      color: "bg-blue-50",
    },
    {
      icon: Calendar,
      title: "Ticket Booking",
      titleHi: "टिकट बुकिंग",
      description: "Travel, events, shows - easy booking service for everything",
      color: "bg-green-50",
    },
  ]

  const benefits = ["No Hassle", "Affordable Pricing", "Quick Service", "Safe Documents"]

  const benefitsHi = ["बिना परेशानी", "सस्ती कीमत", "तेज़ सेवा", "सुरक्षित दस्तावेज़"]

  return (
    <>
      <Navigation />
      <NotificationTicker />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-accent/20 to-background py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-2 text-balance">
                9AM to 9PM - We're Here to Help
              </h1>
              <p className="text-sm text-muted-foreground mb-4">9AM से 9PM तक आपकी सेवा</p>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Forms, Design, Websites, and Tickets - all in one place. Everything you need.
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/request">Get Started</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { number: "1000+", label: "Happy Customers" },
                { number: "24/7", label: "Always Ready" },
                { number: "100%", label: "Secure" },
                { number: "9-9", label: "Service Hours" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-2xl md:text-3xl font-bold text-primary">{stat.number}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-2">Our Services</h2>
            <p className="text-center text-sm text-muted-foreground mb-12">हमारी सेवाएं</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, i) => {
                const Icon = service.icon
                return (
                  <div
                    key={i}
                    className="p-6 bg-card border border-border rounded-lg hover:shadow-lg transition-all hover:border-primary/50"
                  >
                    <div className={`w-14 h-14 ${service.color} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="text-primary" size={28} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{service.title}</h3>
                    <p className="text-xs text-muted-foreground mb-4">{service.titleHi}</p>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                    <Link
                      href="/request"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm"
                    >
                      Learn More
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-2">Why Choose Us?</h2>
            <p className="text-center text-sm text-muted-foreground mb-12">हमें क्यों चुनें?</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <span className="text-lg text-foreground font-medium">{benefit}</span>
                    <p className="text-xs text-muted-foreground">{benefitsHi[i]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Start Today</h2>
            <p className="text-sm text-primary-foreground/90 mb-2">आज ही शुरू करें</p>
            <p className="text-lg mb-8 opacity-90">Book your first service now. Your success is our priority.</p>
            <Button asChild size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
              <Link href="/request">Request Service</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
