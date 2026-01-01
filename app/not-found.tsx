import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AlertCircle } from "lucide-react"

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <AlertCircle className="text-primary mx-auto mb-4" size={64} />
          <h1 className="text-4xl font-bold text-foreground mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-foreground mb-4">पृष्ठ नहीं मिला / Page Not Found</h2>
          <p className="text-muted-foreground mb-8">माफ़ी चाहते हैं, यह पृष्ठ उपलब्ध नहीं है। Sorry, this page doesn't exist.</p>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/">होम पर जाएं / Go to Home</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  )
}
