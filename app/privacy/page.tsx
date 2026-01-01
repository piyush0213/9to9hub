import { Navigation } from "@/components/navigation"
import { NotificationTicker } from "@/components/notification-ticker"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <NotificationTicker />
      <main className="min-h-screen">
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto prose prose-sm max-w-none">
            <h1 className="text-4xl font-bold text-foreground mb-8">गोपनीयता नीति / Privacy Policy</h1>

            <div className="space-y-8 text-foreground">
              <div>
                <h2 className="text-2xl font-bold mb-3">परिचय / Introduction</h2>
                <p>
                  9to9 Hub (हमें, हम, हमारा) आपकी गोपनीयता को गंभीरता से लेता है। यह नीति बताती है कि हम आपकी जानकारी कैसे संभालते
                  हैं।
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">हम क्या जानकारी एकत्र करते हैं / What Information We Collect</h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>आपका नाम, फोन नंबर, ईमेल</li>
                  <li>सेवा से संबंधित जानकारी</li>
                  <li>संचार के बारे में विवरण</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">हम डेटा का उपयोग कैसे करते हैं / How We Use Your Data</h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>सेवा प्रदान करने के लिए</li>
                  <li>आपसे संपर्क करने के लिए</li>
                  <li>सेवा में सुधार के लिए</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">डेटा सुरक्षा / Data Security</h2>
                <p className="text-muted-foreground">
                  हम आपकी जानकारी की सुरक्षा के लिए सर्वश्रेष्ठ प्रथाओं का पालन करते हैं। आपका डेटा कभी भी किसी तीसरे पक्ष के साथ साझा
                  नहीं किया जाता है।
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">आपके अधिकार / Your Rights</h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>अपनी जानकारी जानने का अधिकार</li>
                  <li>अपनी जानकारी हटवाने का अधिकार</li>
                  <li>अपनी जानकारी बदलने का अधिकार</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">कानूनी आधार / Legal Basis</h2>
                <p className="text-muted-foreground">
                  यह नीति भारतीय कानूनों के अनुसार बनाई गई है। यदि कोई विवाद है, भारत की अदालतों का अधिकार क्षेत्र होगा।
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">संपर्क करें / Contact Us</h2>
                <p className="text-muted-foreground">किसी भी प्रश्न के लिए, कृपया हमसे संपर्क करें: help@9to9hub.com</p>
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
