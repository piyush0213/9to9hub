import Link from "next/link"
import { Mail, MessageSquare } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/1000145611.png" alt="9to9 Hub" className="h-13 w-auto" />
              <span className="font-bold text-foreground">9to9 Hub</span>
            </div>
            <p className="text-sm text-muted-foreground">Your trusted service partner. आपकी विश्वसनीय सेवा साथी।</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">WhatsApp</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MessageSquare size={16} />
                <a href="https://wa.me/917986080221" className="hover:text-primary">
                  +91 7986 080221
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare size={16} />
                <a href="https://wa.me/919478460117" className="hover:text-primary">
                  +91 9478 460117
                </a>
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Email</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:contact9to9hub@gmail.com" className="hover:text-primary">
                  contact9to9hub@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; 2025 9to9 Hub. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
