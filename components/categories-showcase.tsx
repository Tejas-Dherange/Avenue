import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    title: 'Hoodies',
    description: 'Comfortable and stylish hoodies perfect for any occasion',
    emoji: '🎽',
  },
  {
    title: 'Jackets',
    description: 'Premium outerwear for professional and casual settings',
    emoji: '🧥',
  },
  {
    title: 'T-Shirts',
    description: 'Classic basics with excellent print quality',
    emoji: '👕',
  },
  {
    title: 'Sweatshirts',
    description: 'Cozy and versatile collections for all seasons',
    emoji: '🧥',
  },
]

export function CategoriesShowcase() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {categories.map((category) => (
        <Link key={category.title} href="/collection">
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
  )
}
