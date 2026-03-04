'use client'

import { useState } from 'react'
import { FilterState } from '@/lib/types'
import { ChevronDown } from 'lucide-react'

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void
  currentFilters: FilterState
}

const categories = [
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'jackets', label: 'Jackets' },
  { id: 't-shirts', label: 'T-Shirts' },
  { id: 'sweatshirts', label: 'Sweatshirts' },
]

export function FilterSidebar({
  onFilterChange,
  currentFilters,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    category: true,
    price: true,
    sort: true,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleCategoryChange = (categoryId: string) => {
    const newCategories = currentFilters.categories.includes(categoryId)
      ? currentFilters.categories.filter((c) => c !== categoryId)
      : [...currentFilters.categories, categoryId]

    onFilterChange({
      ...currentFilters,
      categories: newCategories,
    })
  }

  const handlePriceChange = (price: number) => {
    onFilterChange({
      ...currentFilters,
      priceRange: [0, price],
    })
  }

  const handleSortChange = (sortBy: FilterState['sortBy']) => {
    onFilterChange({
      ...currentFilters,
      sortBy,
    })
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between mb-4 hover:opacity-70 transition-opacity"
        >
          <h3 className="font-semibold text-foreground">Category</h3>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              expandedSections.category ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedSections.category && (
          <div className="space-y-3">
            {categories.map((category) => (
              <label
                key={category.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={currentFilters.categories.includes(category.id)}
                  onChange={() => handleCategoryChange(category.id)}
                  className="w-4 h-4 rounded border-border bg-background cursor-pointer"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {category.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between mb-4 hover:opacity-70 transition-opacity"
        >
          <h3 className="font-semibold text-foreground">Price Range</h3>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              expandedSections.price ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={currentFilters.priceRange[1]}
              onChange={(e) => handlePriceChange(parseInt(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">₹0</span>
              <span className="font-semibold text-foreground">
                ₹{currentFilters.priceRange[1].toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Sort */}
      <div>
        <button
          onClick={() => toggleSection('sort')}
          className="w-full flex items-center justify-between mb-4 hover:opacity-70 transition-opacity"
        >
          <h3 className="font-semibold text-foreground">Sort By</h3>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              expandedSections.sort ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedSections.sort && (
          <div className="space-y-3">
            {[
              { id: 'popularity', label: 'Popularity' },
              { id: 'price-low', label: 'Price: Low to High' },
              { id: 'price-high', label: 'Price: High to Low' },
            ].map((option) => (
              <label
                key={option.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="sort"
                  checked={
                    currentFilters.sortBy === (option.id as FilterState['sortBy'])
                  }
                  onChange={() =>
                    handleSortChange(option.id as FilterState['sortBy'])
                  }
                  className="w-4 h-4 rounded-full border-border bg-background cursor-pointer"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
