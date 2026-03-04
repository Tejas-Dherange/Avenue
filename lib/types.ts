export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: 'hoodies' | 'jackets' | 't-shirts' | 'sweatshirts'
  colors: string[]
  sizes: string[]
  description: string
  images?: string[]
}

export interface PortfolioItem {
  id: string
  image: string
  title: string
  category: 'corporate' | 'college' | 'custom-hoodies' | 'jackets'
  description: string
}

export interface FilterState {
  categories: string[]
  priceRange: [number, number]
  sortBy: 'popularity' | 'price-low' | 'price-high'
}

export interface Review {
  id: string
  name: string
  role: string
  content: string
  rating: number
}
