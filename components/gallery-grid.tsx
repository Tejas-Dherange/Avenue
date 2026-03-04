import Image from 'next/image'
import { PortfolioItem } from '@/lib/types'

interface GalleryGridProps {
  items: PortfolioItem[]
}

export function GalleryGrid({ items }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative overflow-hidden rounded-lg h-72 cursor-pointer"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />

          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-accent text-xs font-medium uppercase tracking-wider mb-2">
              {item.category.replace('-', ' ')}
            </p>
            <h3 className="text-white font-semibold text-sm sm:text-base mb-1">
              {item.title}
            </h3>
            <p className="text-white/80 text-xs line-clamp-2">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
