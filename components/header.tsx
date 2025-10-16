"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#process", label: "How It Works" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#1a8754] text-white py-2 px-4">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:347-377-7131" className="flex items-center gap-2 hover:text-[#d4af37] transition-colors">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">347-377-7131</span>
            </a>
            <a
              href="mailto:info@cleanslatecredit.com"
              className="flex items-center gap-2 hover:text-[#d4af37] transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">info@cleanslatecredit.com</span>
            </a>
          </div>
          <div className="text-xs sm:text-sm">Transform Your Credit, Transform Your Life</div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="#home" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Clean Slate Credit Solutions"
                width={180}
                height={80}
                className="h-16 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground hover:text-[#1a8754] font-medium transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1a8754] transition-all group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button
                asChild
                className="bg-[#1a8754] hover:bg-[#156b43] text-white px-6 py-2 rounded-full transition-all hover:scale-105"
              >
                <Link href="#contact">Get Started Today</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-[#1a8754] transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-foreground hover:text-[#1a8754] font-medium transition-colors py-2"
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="bg-[#1a8754] hover:bg-[#156b43] text-white w-full">
                <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                  Get Started Today
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
