"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%231a8754' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 opacity-0 animate-fade-in-up">
            <div className="inline-block">
              <span className="bg-[#1a8754]/10 text-[#1a8754] px-4 py-2 rounded-full text-sm font-semibold">
                ✨ Your Credit Repair Experts
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Credit Score <span className="text-[#1a8754]">Improvement</span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              We are dedicated to helping our clients get back on their financial track. We are experts at helping you
              restore and improve your credit score. We set high expectations for ourselves as a credit repair company.
            </p>

            <div className="space-y-3">
              {["Expert Credit Analysis", "Personalized Dispute Letters", "100% Money-Back Guarantee"].map(
                (item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                  >
                    <CheckCircle className="h-6 w-6 text-[#1a8754] flex-shrink-0" />
                    <span className="text-lg text-foreground">{item}</span>
                  </div>
                ),
              )}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                asChild
                size="lg"
                className="bg-[#1a8754] hover:bg-[#156b43] text-white px-8 py-6 text-lg rounded-full transition-all hover:scale-105 hover:shadow-lg group"
              >
                <Link href="#contact">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-[#1a8754] text-[#1a8754] hover:bg-[#1a8754] hover:text-white px-8 py-6 text-lg rounded-full transition-all hover:scale-105 bg-transparent"
              >
                <Link href="#process">Learn How It Works</Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative opacity-0 animate-fade-in delay-300">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/happy-couple-reviewing-financial-documents-togethe.jpg"
                alt="Happy couple reviewing credit report"
                className="w-full h-auto object-cover"
              />

              {/* Floating Stats Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl animate-scale-in delay-500">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-[#1a8754]">98%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#d4af37]">5K+</div>
                    <div className="text-sm text-muted-foreground">Clients Helped</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#1a8754]">120+</div>
                    <div className="text-sm text-muted-foreground">Points Avg</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
