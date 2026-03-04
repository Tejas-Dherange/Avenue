import { HeroSection } from '@/components/hero-section'
import { FeaturedProducts } from '@/components/featured-products'
import { GalleryGrid } from '@/components/gallery-grid'
import { portfolioItems, reviews } from '@/lib/data'
import Link from 'next/link'
import { Star, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Categories Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
              Shop By Category
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Choose Your Style
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                title: 'Hoodies',
                emoji: '🎽',
                href: '/collection',
                description: 'Comfortable & stylish',
              },
              {
                title: 'Jackets',
                emoji: '🧥',
                href: '/collection',
                description: 'Premium outerwear',
              },
              {
                title: 'T-Shirts',
                emoji: '👕',
                href: '/collection',
                description: 'Classic basics',
              },
              {
                title: 'Sweatshirts',
                emoji: '🧥',
                href: '/collection',
                description: 'Cozy collections',
              },
            ].map((category) => (
              <Link key={category.title} href={category.href}>
                <div className="group p-6 bg-background rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer h-full flex flex-col items-center text-center">
                  <div className="text-4xl mb-4">{category.emoji}</div>
                  <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <p className="text-primary text-sm font-medium flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio/Gallery Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
                Our Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Portfolio Highlights
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              View All
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <GalleryGrid items={portfolioItems.slice(0, 6)} />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-medium opacity-90 uppercase tracking-wider mb-2">
              Client Reviews
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Loved by Our Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="mb-4 leading-relaxed">"{review.content}"</p>
                <div className="border-t border-primary-foreground/20 pt-4">
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm opacity-80">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk Order CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
            Large Orders?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Planning a Corporate Event or College Project?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We offer special pricing and customization options for bulk orders. Get in touch with our team
            for a personalized quote.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Request Bulk Quote
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
