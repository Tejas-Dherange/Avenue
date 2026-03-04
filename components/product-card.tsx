'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/types'
import { ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="group cursor-pointer h-full flex flex-col">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-muted rounded-lg mb-4 h-64 sm:h-72">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
            className="absolute bottom-3 right-3 p-2 bg-primary text-primary-foreground rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-accent uppercase tracking-wider mb-1">
              {product.category.replace('-', ' ')}
            </p>
            <h3 className="text-sm sm:text-base font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
              {product.name}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {product.description}
            </p>
          </div>

          {/* Price and Colors */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-semibold text-foreground">
                ₹{product.price.toLocaleString()}
              </span>
              <span className="text-xs text-muted-foreground">
                {product.colors.length} colors
              </span>
            </div>

            {/* Color Swatches */}
            <div className="flex gap-2">
              {product.colors.slice(0, 4).map((color) => {
                const colorMap: Record<string, string> = {
                  Black: 'bg-black',
                  White: 'bg-white border-border',
                  Navy: 'bg-blue-900',
                  Gray: 'bg-gray-500',
                  Charcoal: 'bg-gray-700',
                  Olive: 'bg-yellow-700',
                  Beige: 'bg-yellow-100 border-border',
                  Taupe: 'bg-yellow-600',
                  Maroon: 'bg-red-900',
                  Cream: 'bg-yellow-50 border-border',
                  'Light Blue': 'bg-blue-300 border-border',
                  'Dark Blue': 'bg-blue-800',
                  Brown: 'bg-amber-700',
                  Red: 'bg-red-600',
                  Sand: 'bg-yellow-200 border-border',
                }
                return (
                  <div
                    key={color}
                    className={`w-3 h-3 rounded-full border ${
                      colorMap[color] || 'bg-gray-300'
                    }`}
                    title={color}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
