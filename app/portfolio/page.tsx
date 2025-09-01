import { Portfolio } from "@/components/portfolio"
import { Badge } from "@/components/ui/badge"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-card to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">50M+ Total Views</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gaming-text-gradient">Our Portfolio</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Explore our collection of viral gaming videos that have captivated millions of viewers worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <Portfolio />
    </main>
  )
}
