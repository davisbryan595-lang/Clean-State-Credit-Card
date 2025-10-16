import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Clean Slate Credit Solutions"
              width={160}
              height={70}
              className="h-14 w-auto object-contain brightness-0 invert"
            />
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted partner in credit repair and financial wellness. We help you achieve your credit goals.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#1a8754] rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#1a8754] rounded-full flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#1a8754] rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#1a8754] rounded-full flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#d4af37]">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "About Us", "Services", "How It Works", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-slate-400 hover:text-[#1a8754] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#d4af37]">Our Services</h3>
            <ul className="space-y-2 text-slate-400">
              <li>Credit Report Analysis</li>
              <li>Dispute Resolution</li>
              <li>Credit Monitoring</li>
              <li>Financial Coaching</li>
              <li>Identity Theft Protection</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#d4af37]">Contact Us</h3>
            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="tel:347-377-7131" className="hover:text-[#1a8754] transition-colors">
                  347-377-7131
                </a>
              </li>
              <li>
                <a href="mailto:info@cleanslatecredit.com" className="hover:text-[#1a8754] transition-colors">
                  info@cleanslatecredit.com
                </a>
              </li>
              <li>Serving Clients Nationwide</li>
              <li>Mon-Fri: 9AM-6PM EST</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>© {currentYear} Clean Slate Credit Solutions. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-[#1a8754] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-[#1a8754] transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-[#1a8754] transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
