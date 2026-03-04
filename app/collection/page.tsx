'use client'

import { useState, useMemo } from 'react'
import { products } from '@/lib/data'
import { FilterState } from '@/lib/types'
import { FilterSidebar as FilterSidebarComponent } from '@/components/filter-sidebar'
import { ProductGrid } from '@/components/product-grid'
import { X } from 'lucide-react'

export default function CollectionPage() {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 10000],
    sortBy: 'popularity',
  })

  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products]

    // Filter by category
    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category))
    }

    // Filter by price
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    )

    // Sort
    if (filters.sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (filters.sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [filters])

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-muted/30 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
            Shop
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Our Collection
          </h1>
          <p className="text-muted-foreground">
            Browse our premium selection of custom apparel
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
              <div className="sticky top-20">
                <FilterSidebarComponent
                  currentFilters={filters}
                  onFilterChange={setFilters}
                />
              </div>
            </div>

            {/* Products Section */}
            <div className="lg:col-span-3">
              {/* Mobile Filter Button */}
              <div className="lg:hidden mb-6">
                <button
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                  className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
                </button>
              </div>

              {/* Mobile Filters */}
              {showMobileFilters && (
                <div className="lg:hidden mb-6 p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">Filters</h3>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="p-1 hover:bg-muted rounded"
                    >
                      <X className="w-5 h-5 text-foreground" />
                    </button>
                  </div>
                  <FilterSidebarComponent currentFilters={filters} onFilterChange={setFilters} />
                </div>
              )}

              {/* Results Header */}
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{filteredAndSortedProducts.length}</span> products
                </p>
              </div>

              {/* Products Grid */}
              {filteredAndSortedProducts.length > 0 ? (
                <ProductGrid products={filteredAndSortedProducts} />
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    No products found matching your filters.
                  </p>
                  <button
                    onClick={() =>
                      setFilters({
                        categories: [],
                        priceRange: [0, 10000],
                        sortBy: 'popularity',
                      })
                    }
                    className="text-primary font-medium hover:underline"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


