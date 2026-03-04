import Link from 'next/link'
import { products } from '@/lib/data'
import { ProductGrid } from './product-grid'
import { ArrowRight } from 'lucide-react'

export function FeaturedProducts() {
  const featuredProducts = products.slice(0, 6)

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
              Our Collection
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Featured Products
            </h2>
          </div>
          <Link
            href="/collection"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View All
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Products Grid */}
        <ProductGrid products={featuredProducts} />
      </div>
    </section>
  )
}
