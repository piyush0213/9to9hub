"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AlertTriangle } from "lucide-react"

export default function Error() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <AlertTriangle className="text-destructive mx-auto mb-4" size={64} />
          <h1 className="text-3xl font-bold text-foreground mb-4">कुछ गलत हुआ / Something Went Wrong</h1>
          <p className="text-muted-foreground mb-8">माफ़ी चाहते हैं, कुछ समस्या हुई। कृपया होम पर जाएं या बाद में कोशिश करें।</p>
          <div className="flex flex-col gap-3">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/">होम / Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">हमसे संपर्क करें / Contact</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
