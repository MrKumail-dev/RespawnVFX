"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Eye, Heart, Share } from "lucide-react"

const portfolioItems = [
  {
    id: 1,
    title: "Valorant Ace Montage",
    game: "Valorant",
    views: "2.3M",
    likes: "45K",
    thumbnail: "/valorant-gameplay-montage-thumbnail.png",
    category: "Highlight Reel",
    duration: "3:24",
  },
  {
    id: 2,
    title: "Fortnite Victory Royale",
    game: "Fortnite",
    views: "1.8M",
    likes: "32K",
    thumbnail: "/fortnite-victory-royale-thumbnail.png",
    category: "Stream Edit",
    duration: "8:15",
  },
  {
    id: 3,
    title: "CS2 Clutch Compilation",
    game: "Counter-Strike 2",
    views: "3.1M",
    likes: "67K",
    thumbnail: "/counter-strike-clutch-compilation-thumbnail.png",
    category: "Montage",
    duration: "5:42",
  },
  {
    id: 4,
    title: "League of Legends Pentakill",
    game: "League of Legends",
    views: "4.2M",
    likes: "89K",
    thumbnail: "/league-of-legends-pentakill-thumbnail.png",
    category: "Highlight Reel",
    duration: "2:18",
  },
  {
    id: 5,
    title: "Apex Legends Squad Wipe",
    game: "Apex Legends",
    views: "1.5M",
    likes: "28K",
    thumbnail: "/apex-legends-squad-wipe-thumbnail.png",
    category: "Quick Edit",
    duration: "1:45",
  },
  {
    id: 6,
    title: "Overwatch 2 POTG Collection",
    game: "Overwatch 2",
    views: "2.7M",
    likes: "54K",
    thumbnail: "/overwatch-play-of-the-game-collection-thumbnail.png",
    category: "Compilation",
    duration: "6:33",
  },
]

const categories = ["All", "Highlight Reel", "Stream Edit", "Montage", "Quick Edit", "Compilation"]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems =
    activeCategory === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`transition-all duration-300 ${
                activeCategory === category ? "gaming-gradient hover:scale-105" : "hover:bg-card hover:scale-105"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 border-border/50 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.thumbnail || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button size="lg" className="gaming-gradient animate-pulse-glow">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Now
                  </Button>
                </div>
                <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">{item.category}</Badge>
                <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-sm">
                  {item.duration}
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4">{item.game}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {item.views}
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      {item.likes}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="hover:text-primary">
                    <Share className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="hover:bg-card hover:scale-105 transition-all duration-300 bg-transparent"
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  )
}
