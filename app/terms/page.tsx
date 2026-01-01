import { Navigation } from "@/components/navigation"
import { NotificationTicker } from "@/components/notification-ticker"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <NotificationTicker />
      <main className="min-h-screen">
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto prose prose-sm max-w-none">
            <h1 className="text-4xl font-bold text-foreground mb-8">सेवा की शर्तें / Terms of Service</h1>

            <div className="space-y-8 text-foreground">
              <div>
                <h2 className="text-2xl font-bold mb-3">स्वीकृति / Acceptance</h2>
                <p>
                  9to9 Hub की सेवाओं का उपयोग करके, आप इन शर्तों से सहमत होते हैं। यदि आप सहमत नहीं हैं, कृपया सेवाओं का उपयोग न करें।
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">सेवाएं / Services</h2>
                <p>हम निम्नलिखित सेवाएं प्रदान करते हैं:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>फॉर्म भरने में मदद / Form Help</li>
                  <li>डिज़ाइन सेवा / Design Work</li>
                  <li>वेबसाइट बिल्डिंग / Website Building</li>
                  <li>टिकट बुकिंग / Ticket Booking</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">भुगतान / Payment</h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>सभी कीमतें साफ़ होंगी</li>
                  <li>कोई छिपी कीमत नहीं</li>
                  <li>भुगतान सेवा के बाद होगा</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">आपकी जिम्मेदारी / Your Responsibility</h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>सही जानकारी प्रदान करें</li>
                  <li>नियम पालन करें</li>
                  <li>आचरण उचित रखें</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">सीमाएं / Limitations</h2>
                <p className="text-muted-foreground">
                  हम किसी भी नुकसान के लिए जिम्मेदार नहीं होंगे जो आपकी ओर से हो। हम सेवा "जैसे है" प्रदान करते हैं।
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">नीति में बदलाव / Changes to Terms</h2>
                <p className="text-muted-foreground">
                  हम किसी भी समय ये शर्तें बदल सकते हैं। परिवर्तन तुरंत प्रभावी होंगे। निरंतर उपयोग का मतलब है आप सहमत हैं।
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">कानूनी जिला / Jurisdiction</h2>
                <p className="text-muted-foreground">
                  ये शर्तें भारतीय कानूनों द्वारा नियंत्रित होंगी। भारत की अदालतें इसका न्याय करेंगी।
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">संपर्क / Contact</h2>
                <p className="text-muted-foreground">किसी भी प्रश्न के लिए: help@9to9hub.com</p>
              </div>

              <div className="border-t border-border pt-8 text-sm text-muted-foreground">
                <p>अंतिम अपडेट: {new Date().toLocaleDateString("hi-IN")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
