# Avenue Fabrics - Premium Custom Apparel

A modern, full-featured e-commerce website for Avenue Fabrics, specializing in premium custom apparel including hoodies, jackets, t-shirts, and sweatshirts.

## Features

- **6 Main Pages**
  - Landing page with hero section, featured products, categories, portfolio preview, testimonials
  - Product collection with advanced filtering (category, price range, sorting)
  - Product detail pages with color/size selection and related products
  - Portfolio showcase with category filtering
  - About us page with company story and capabilities
  - Contact page with form, business hours, and FAQ

- **Responsive Design**
  - Mobile-first approach
  - Fully responsive on all screen sizes (mobile, tablet, desktop)
  - Smooth animations and transitions

- **Components**
  - Sticky navigation with mobile menu
  - Product card grid with hover effects
  - Filter sidebar with category, price range, and sorting
  - Gallery grid with masonry-style layout
  - Contact form with validation
  - Footer with contact info and links

- **Design Features**
  - Premium color scheme (primary navy, accent gold)
  - Clean, modern aesthetic
  - Consistent typography and spacing
  - Smooth transitions and hover effects

## Tech Stack

- **Framework**: Next.js 16.1.6 with App Router
- **Styling**: Tailwind CSS 4.2.0
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Images**: Next.js Image component

## Project Structure

```
app/
├── layout.tsx              # Root layout with navbar and footer
├── page.tsx               # Landing page
├── collection/page.tsx    # Product collection with filters
├── products/[id]/page.tsx # Product detail page
├── portfolio/page.tsx     # Portfolio showcase
├── about/page.tsx         # About us page
└── contact/page.tsx       # Contact page

components/
├── navbar.tsx             # Navigation component
├── footer.tsx             # Footer component
├── product-card.tsx       # Product card component
├── product-grid.tsx       # Product grid wrapper
├── filter-sidebar.tsx     # Filtering sidebar
├── gallery-grid.tsx       # Gallery layout
├── contact-form.tsx       # Contact form
├── hero-section.tsx       # Hero section
├── featured-products.tsx  # Featured products section
└── categories-showcase.tsx # Category tiles

lib/
├── types.ts              # TypeScript interfaces
└── data.ts               # Mock data (15 products, 12 portfolio items)
```

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run the development server:
   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Mock Data

The project includes mock data for:
- **15 Products**: Across 4 categories (hoodies, jackets, t-shirts, sweatshirts)
- **12 Portfolio Items**: Showcasing past work in different categories
- **3 Client Reviews**: With ratings and testimonials

All data is stored in `lib/data.ts` for easy modification.

## Customization

### Colors and Theme
Modify color tokens in `app/globals.css` to change the primary color (navy), accent color (gold), and other theme colors.

### Products
Update the products array in `lib/data.ts` to add or modify products.

### Portfolio
Add portfolio items in `lib/data.ts` to showcase your work.

### Contact Information
Update contact details in:
- `components/footer.tsx`
- `components/contact-form.tsx`
- `app/contact/page.tsx`

## Features to Add (Future)

- Shopping cart functionality
- User authentication
- Payment integration (Stripe)
- Order management system
- Product reviews
- Wishlist functionality
- Search functionality
- Email notifications

## License

© 2024 Avenue Fabrics. All rights reserved.
