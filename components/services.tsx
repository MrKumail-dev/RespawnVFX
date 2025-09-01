"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Video, Scissors, Palette, Zap, Trophy, Target } from "lucide-react"

const services = [
  {
    icon: Video,
    title: "Highlight Reels",
    description: "Epic montages of your best gaming moments with cinematic effects and perfect timing.",
    features: ["Professional editing", "Custom transitions", "Music sync", "4K quality"],
  },
  {
    icon: Scissors,
    title: "Stream Editing",
    description: "Transform long streams into engaging YouTube content with perfect pacing.",
    features: ["Multi-hour editing", "Thumbnail creation", "Chapter markers", "SEO optimization"],
  },
  {
    icon: Palette,
    title: "Motion Graphics",
    description: "Custom animations, overlays, and graphics that match your brand perfectly.",
    features: ["Custom animations", "Brand integration", "Lower thirds", "Intro/outro"],
  },
  {
    icon: Zap,
    title: "Quick Edits",
    description: "Fast turnaround edits for social media clips and short-form content.",
    features: ["24h delivery", "Social media ready", "Multiple formats", "Viral optimization"],
  },
  {
    icon: Trophy,
    title: "Tournament Coverage",
    description: "Professional esports tournament highlights and recap videos.",
    features: ["Multi-camera editing", "Commentary sync", "Team branding", "Broadcast quality"],
  },
  {
    icon: Target,
    title: "Custom Projects",
    description: "Unique video projects tailored to your specific gaming content needs.",
    features: ["Unlimited revisions", "Dedicated editor", "Rush delivery", "Full ownership"],
  },
]

export function Services() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-border/50 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-card-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full gaming-gradient hover:scale-105 transition-transform duration-200">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
