"use client"

import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, Shield, Users, Award } from "lucide-react"

const features = [
  {
    icon: DollarSign,
    title: "Easy & Affordable Services",
    description:
      "Even with industry-leading customer service and the latest cutting-edge technology, we remain one of the lowest priced programs available.",
  },
  {
    icon: Users,
    title: "Unlimited Personal Disputes",
    description:
      "Our programs provide clients unlimited personalized disputing to both the credit bureaus and also to your creditors. We'll write customized dispute letters and send them to each major credit bureau.",
  },
  {
    icon: Shield,
    title: "No-Risk Refund Policy",
    description:
      "We proudly offer a 100% Service Satisfaction Guarantee. Just like our service, our Refund Policy is effective from day one. We provide a satisfaction guarantee. If you're not 100% satisfied, please let us know.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description:
      "With over 5,000 satisfied clients and an average credit score improvement of 120+ points, we have the experience and expertise to help you succeed.",
  },
]

export function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Why Choose <span className="text-[#d4af37]">Us</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            We offer affordable credit repair services with unlimited personal disputes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <CardContent className="p-6 space-y-4 text-center">
                  <div className="w-16 h-16 bg-[#1a8754] rounded-full flex items-center justify-center mx-auto">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  <p className="text-slate-300 leading-relaxed text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
