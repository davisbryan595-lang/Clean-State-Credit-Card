"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "347-377-7131",
      link: "tel:347-377-7131",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@cleanslatecredit.com",
      link: "mailto:info@cleanslatecredit.com",
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Serving Clients Nationwide",
      link: null,
    },
    {
      icon: Clock,
      title: "Hours",
      content: "Mon-Fri: 9AM-6PM EST",
      link: null,
    },
  ]

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Get In <span className="text-[#1a8754]">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to start your credit repair journey? Contact us today for a free consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="border-2 border-gray-200 shadow-lg opacity-0 animate-fade-in-up">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full min-h-[150px]"
                    placeholder="Tell us about your credit repair needs..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#1a8754] hover:bg-[#156b43] text-white py-6 text-lg rounded-full transition-all hover:scale-105"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6 opacity-0 animate-fade-in-up delay-200">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Contact Information</h3>
              <p className="text-muted-foreground leading-relaxed">
                Have questions? We're here to help! Reach out to us through any of the following channels.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                const content = info.link ? (
                  <a href={info.link} className="text-[#1a8754] hover:text-[#156b43] transition-colors">
                    {info.content}
                  </a>
                ) : (
                  <span className="text-foreground">{info.content}</span>
                )

                return (
                  <Card
                    key={info.title}
                    className="border-2 border-gray-200 hover:border-[#1a8754] transition-all hover:shadow-md opacity-0 animate-fade-in"
                    style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                  >
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#1a8754]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-[#1a8754]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                        {content}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* CTA Box */}
            <Card className="bg-gradient-to-br from-[#1a8754] to-[#156b43] text-white border-0 shadow-xl">
              <CardContent className="p-8 text-center space-y-4">
                <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
                <p className="text-white/90">
                  Schedule your free credit consultation today and take the first step towards financial freedom.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-[#d4af37] hover:bg-[#b8962e] text-slate-900 font-semibold px-8 py-6 rounded-full transition-all hover:scale-105"
                >
                  <a href="tel:347-377-7131">Call Now: 347-377-7131</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
