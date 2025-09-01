"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: 'Tyler "Ninja" Blevins',
    role: "Professional Streamer",
    avatar: "/ninja-streamer-avatar.png",
    content:
      "RespawnVFX transformed my content completely. Their editing style perfectly captures the energy of my gameplay and my audience loves it!",
    rating: 5,
    game: "Fortnite",
  },
  {
    name: 'Sarah "ValkyraeGaming"',
    role: "Content Creator",
    avatar: "/valkyrae-gaming-avatar.png",
    content:
      "The quality and turnaround time is incredible. They understand gaming content like no other editing team I've worked with.",
    rating: 5,
    game: "Among Us",
  },
  {
    name: "Team Liquid",
    role: "Esports Organization",
    avatar: "/team-liquid-logo.png",
    content:
      "Professional, reliable, and creative. RespawnVFX handles all our tournament highlights and promotional videos flawlessly.",
    rating: 5,
    game: "Valorant",
  },
  {
    name: 'Michael "Shroud" Grzesiek',
    role: "FPS Legend",
    avatar: "/shroud-gaming-avatar.png",
    content: "These guys know how to make clutch moments look absolutely insane. My montages have never looked better!",
    rating: 5,
    game: "CS2",
  },
  {
    name: 'Jessica "JessGaming"',
    role: "Variety Streamer",
    avatar: "/female-gaming-streamer-avatar.png",
    content:
      "From highlight reels to full stream edits, they deliver exactly what I need every single time. Highly recommended!",
    rating: 5,
    game: "Multiple",
  },
  {
    name: "FaZe Clan",
    role: "Gaming Organization",
    avatar: "/faze-clan-inspired-logo.png",
    content: "RespawnVFX understands our brand and consistently delivers viral-worthy content for our creators.",
    rating: 5,
    game: "Call of Duty",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gaming-text-gradient">What Gamers Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by top streamers, content creators, and esports organizations worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-border/50 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-primary/30 mr-2" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-accent fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-card-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Avatar className="h-12 w-12 mr-3">
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                      <AvatarFallback>
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-card-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded">
                    {testimonial.game}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
