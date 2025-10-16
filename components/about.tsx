"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import Link from "next/link"

export function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Image */}
          <div className="relative opacity-0 animate-slide-in-left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/credit-report-with-excellent-score-and-calculator.jpg"
                alt="Credit Report Analysis"
                className="w-full h-auto object-cover"
              />

              {/* Overlay Badge */}
              <div className="absolute top-8 left-8 bg-[#1a8754] text-white px-6 py-3 rounded-lg shadow-lg">
                <div className="text-3xl font-bold">5000+</div>
                <div className="text-sm">Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6 opacity-0 animate-slide-in-right">
            <div className="inline-block">
              <span className="bg-[#d4af37]/20 text-[#d4af37] px-4 py-2 rounded-full text-sm font-semibold">
                About Us
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              We Offer Affordable <span className="text-[#1a8754]">Credit Repair Services</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Don't Pay Too Much For Credit Repair Or Get Lost In The Shuffle At One Of Those Big Companies
            </p>

            <div className="space-y-4 pt-4">
              <h3 className="text-2xl font-bold text-foreground">Change Your Future!</h3>
              <p className="text-muted-foreground leading-relaxed">
                We'll help improve your scores so you can achieve your goals plus teach you how to maintain your awesome
                credit long after our work is done.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              {[
                "Personalized credit repair strategy",
                "Direct disputes with all three bureaus",
                "Monthly progress reports",
                "Credit education and coaching",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-start gap-3 opacity-0 animate-fade-in"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <CheckCircle2 className="h-6 w-6 text-[#1a8754] flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Button
                asChild
                size="lg"
                className="bg-[#1a8754] hover:bg-[#156b43] text-white px-8 py-6 text-lg rounded-full transition-all hover:scale-105"
              >
                <Link href="#contact">Get Started Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
