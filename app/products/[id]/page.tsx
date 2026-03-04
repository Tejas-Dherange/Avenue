import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/lib/data'
import { ProductGrid } from '@/components/product-grid'
import { ShoppingCart, Heart, Share2, ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link
              href="/collection"
              className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Collection
            </Link>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Image Section */}
          <div>
            <div className="relative bg-muted rounded-lg overflow-hidden h-96 sm:h-[600px] mb-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="relative bg-muted rounded-lg overflow-hidden h-20 cursor-pointer hover:opacity-75 transition-opacity"
                >
                  <Image
                    src={product.image}
                    alt={`Product ${i}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-accent text-sm font-medium uppercase tracking-wider mb-2">
                {product.category.replace('-', ' ')}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold text-primary mb-6">
                ₹{product.price.toLocaleString()}
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Colors */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Available Colors</h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => {
                    const colorMap: Record<string, string> = {
                      Black: 'bg-black',
                      White: 'bg-white border-2 border-border',
                      Navy: 'bg-blue-900',
                      Gray: 'bg-gray-500',
                      Charcoal: 'bg-gray-700',
                      Olive: 'bg-yellow-700',
                      Beige: 'bg-yellow-100 border-2 border-border',
                      Taupe: 'bg-yellow-600',
                      Maroon: 'bg-red-900',
                      Cream: 'bg-yellow-50 border-2 border-border',
                      'Light Blue': 'bg-blue-300 border-2 border-border',
                      'Dark Blue': 'bg-blue-800',
                      Brown: 'bg-amber-700',
                      Red: 'bg-red-600',
                      Sand: 'bg-yellow-200 border-2 border-border',
                    }
                    return (
                      <div
                        key={color}
                        className="text-center cursor-pointer group"
                      >
                        <div
                          className={`w-12 h-12 rounded-full mb-2 transition-transform group-hover:scale-110 ${
                            colorMap[color] || 'bg-gray-300'
                          }`}
                          title={color}
                        />
                        <p className="text-xs text-muted-foreground">{color}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Select Size</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className="px-6 py-2 border-2 border-border rounded-lg text-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-border rounded-lg text-foreground hover:border-primary hover:text-primary transition-colors">
                  <Heart className="w-5 h-5" />
                  Save
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-border rounded-lg text-foreground hover:border-primary hover:text-primary transition-colors">
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Info Tabs */}
        <div className="border-t border-border pt-12 mb-12">
          <div className="bg-muted/30 rounded-lg p-6 space-y-4">
            <h3 className="font-semibold text-foreground text-lg mb-4">Product Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Material</p>
                <p className="font-medium text-foreground">Premium Cotton Blend</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Care Instructions</p>
                <p className="font-medium text-foreground">Machine wash cold, dry clean optional</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Customization</p>
                <p className="font-medium text-foreground">Screen printing, embroidery available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Order CTA */}
        <div className="bg-primary text-primary-foreground rounded-lg p-8 mb-12 text-center">
          <h3 className="text-2xl font-bold mb-2">Need Custom Printing?</h3>
          <p className="mb-6 opacity-90">
            Request custom designs for bulk orders with special pricing
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-primary-foreground text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Request Custom Design
          </Link>
        </div>

        {/* Related Products */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
            Similar Products
          </h3>
          <ProductGrid products={relatedProducts} />
        </div>
      </div>
    </div>
  )
}
