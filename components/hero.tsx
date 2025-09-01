"use client"

import { Button } from "@/components/ui/button"
import { Play, Zap, Trophy, Star } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-card to-background">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-20 w-16 h-16 bg-accent/10 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-40 left-20 w-12 h-12 bg-primary/10 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 right-10 w-24 h-24 bg-accent/10 rounded-full animate-float"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-card border border-border rounded-full px-4 py-2 mb-8">
            <Trophy className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-card-foreground">Award-Winning Gaming Editors</span>
            <Star className="h-4 w-4 text-accent" />
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="gaming-text-gradient">Epic Gaming Videos</span>
            <br />
            <span className="text-foreground">That Go Viral</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your gameplay into cinematic masterpieces. Professional video editing for streamers, content
            creators, and esports teams.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="gaming-gradient hover:scale-105 transition-all duration-300 text-lg px-8 py-4 animate-pulse-glow"
            >
              <Play className="mr-2 h-5 w-5" />
              Start Your Project
            </Button>
            <Link href="/portfolio">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-4 hover:bg-card hover:scale-105 transition-all duration-300 bg-transparent"
              >
                <Zap className="mr-2 h-5 w-5" />
                View Our Work
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Videos Created</div>
            </div>
            <div className="animate-slide-in-left" style={{ animationDelay: "0.4s" }}>
              <div className="text-3xl font-bold text-primary">50M+</div>
              <div className="text-sm text-muted-foreground">Total Views</div>
            </div>
            <div className="animate-slide-in-right" style={{ animationDelay: "0.6s" }}>
              <div className="text-3xl font-bold text-primary">100+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div className="animate-slide-in-right" style={{ animationDelay: "0.8s" }}>
              <div className="text-3xl font-bold text-primary">24h</div>
              <div className="text-sm text-muted-foreground">Avg Turnaround</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
