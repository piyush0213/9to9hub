import { Navigation } from "@/components/navigation"
import { NotificationTicker } from "@/components/notification-ticker"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Users, Lightbulb, Heart, CheckCircle2 } from "lucide-react"

export default function AboutPage() {
  const team = [
    {
      name: "विश्वसनीय टीम / Trusted Team",
      role: "आपकी सेवा के लिए समर्पित",
      icon: Users,
    },
    {
      name: "नई सोच / Innovation",
      role: "आसान समाधान खोजना",
      icon: Lightbulb,
    },
    {
      name: "मानवीय स्पर्श / Human Touch",
      role: "हर ग्राहक हमारा परिवार",
      icon: Heart,
    },
  ]

  const timeline = [
    { year: "2024", event: "9to9 Hub की शुरुआत / Founded 9to9 Hub" },
    { year: "2024", event: "1000+ ग्राहकों को सेवा / Served 1000+ Customers" },
    { year: "2024", event: "सभी भारत में सेवा / Expanded to All India" },
    { year: "2025", event: "नई सेवाएं जल्द आ रही हैं / New Services Coming" },
  ]

  return (
    <>
      <Navigation />
      <NotificationTicker />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-accent/20 to-background py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">हमारे बारे में / About Us</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              साधारण लोगों के लिए बनाया गया, साधारण भाषा में। Made for people, by people.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">हमारी कहानी / Our Story</h2>
                <p className="text-foreground mb-4">
                  9to9 Hub की शुरुआत एक साधारण विचार से हुई: क्यों न सब कुछ आसान बना दिया जाए?
                </p>
                <p className="text-foreground mb-4">
                  लोगों को फॉर्म भरने, डिज़ाइन बनवाने, वेबसाइट बनवाने, और टिकट बुक करने में परेशानी हो रही थी। जटिल भाषा, छिपी कीमतें,
                  और अविश्वसनीय सेवा।
                </p>
                <p className="text-foreground mb-4">
                  हमने सोचा - क्यों न हम ऐसी सेवा बनाएं जो सब के लिए आसान, सस्ती, और विश्वसनीय हो?
                </p>
                <p className="text-foreground font-semibold text-primary">
                  इसलिए बना 9to9 Hub - 9AM से 9PM तक, आपकी सेवा के लिए।
                </p>
              </div>
              <div className="bg-accent/20 rounded-lg p-8 text-center">
                <div className="text-5xl font-bold text-primary mb-4">9to9</div>
                <p className="text-2xl font-semibold text-foreground mb-2">Hub</p>
                <p className="text-muted-foreground">हमेशा आपकी सेवा के लिए तैयार</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">हमारी प्रतिबद्धता / Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="bg-card border border-border rounded-lg p-8 text-center">
                    <Icon className="text-primary mx-auto mb-4" size={40} />
                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                    <p className="text-muted-foreground">{item.role}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Why Different */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">हम अलग क्यों? / Why Different?</h2>
            <div className="space-y-6">
              {[
                {
                  title: "सरल भाषा / Simple Language",
                  desc: "हम 10वीं क्लास के लिए लिखते हैं - कोई जटिल शब्द नहीं।",
                },
                {
                  title: "हिंदी-अंग्रेजी / Bilingual",
                  desc: "आपकी पसंद की भाषा में बात करें - हम दोनों समझते हैं।",
                },
                {
                  title: "पारदर्शी कीमत / Transparent Pricing",
                  desc: "कोई छिपी कीमत नहीं। पहले से सब कुछ बता दिया जाता है।",
                },
                {
                  title: "तेज़ सेवा / Quick Service",
                  desc: "आपका समय कीमती है - हम जल्दी काम करते हैं।",
                },
                {
                  title: "सुरक्षित डेटा / Secure Data",
                  desc: "आपकी जानकारी हमारे पास सुरक्षित है - कोई साझाकरण नहीं।",
                },
                {
                  title: "24/7 मदद / Always Available",
                  desc: "9AM से 9PM हर दिन - हम यहाँ हैं आपके लिए।",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">हमारा सफर / Our Journey</h2>
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    {i < timeline.length - 1 && <div className="w-1 h-12 bg-primary/20 mt-2" />}
                  </div>
                  <div className="pt-2">
                    <p className="text-sm font-semibold text-primary">{item.year}</p>
                    <p className="text-foreground">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">हमारा हिस्सा बनें / Join Us</h2>
            <p className="text-lg mb-8 opacity-90">अपने सफर शुरू करें हमारे साथ। Start your journey with us.</p>
            <Button asChild className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
              <Link href="/request">अभी शुरू करें / Get Started</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
