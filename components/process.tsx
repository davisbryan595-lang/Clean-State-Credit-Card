"use client"

import { FileSearch, Target, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    icon: FileSearch,
    title: "Credit Evaluation",
    description:
      "Our expert analysts will review your credit report item by item to ensure that we are able to get you the maximum results.",
    number: "01",
  },
  {
    icon: Target,
    title: "Set a Goal",
    description:
      "Next, we set a goal for your credit repair so we can remove any inaccurate and unverifiable information reporting on your credit report with all three Bureaus.",
    number: "02",
  },
  {
    icon: TrendingUp,
    title: "Get Results",
    description:
      "You get to sit back and enjoy the results! While we are hard at work with the credit bureaus removing all negative items affecting your credit profile.",
    number: "03",
  },
]

export function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            How It <span className="text-[#1a8754]">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our proven three-step process to help you achieve your credit goals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card
                key={step.title}
                className="relative border-2 border-gray-200 hover:border-[#1a8754] transition-all duration-300 hover:shadow-xl group opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8 space-y-4">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#d4af37] text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-[#1a8754]/10 rounded-xl flex items-center justify-center group-hover:bg-[#1a8754] transition-colors">
                    <Icon className="h-8 w-8 text-[#1a8754] group-hover:text-white transition-colors" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
