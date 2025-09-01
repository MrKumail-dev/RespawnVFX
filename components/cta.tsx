"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, MessageCircle, Zap } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="gaming-gradient p-1 animate-pulse-glow">
          <CardContent className="bg-background m-1 rounded-lg p-12 text-center">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Ready to Create Epic Content?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join hundreds of successful creators who trust us with their gaming content. Let's make your next video
                go viral!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <Button
                  size="lg"
                  className="gaming-gradient hover:scale-105 transition-all duration-300 text-lg px-8 py-4"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Start Your Project
                </Button>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-4 hover:bg-card hover:scale-105 transition-all duration-300 bg-transparent"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Get Free Quote
                  </Button>
                </Link>
              </div>

              <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Zap className="h-4 w-4 mr-2 text-primary" />
                  24h Turnaround
                </div>
                <div className="flex items-center">
                  <Play className="h-4 w-4 mr-2 text-primary" />
                  Unlimited Revisions
                </div>
                <div className="flex items-center">
                  <MessageCircle className="h-4 w-4 mr-2 text-primary" />
                  24/7 Support
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
