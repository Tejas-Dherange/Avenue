import Image from 'next/image'
import Link from 'next/link'
import { Check, Award, Users, Zap } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-muted/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
            About Us
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Avenue Fabrics Story
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A decade of excellence in custom apparel manufacturing and printing
          </p>
        </div>
      </div>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
              Our Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Crafting Quality Since 2014
            </h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Avenue Fabrics was founded with a simple mission: to provide premium custom apparel solutions that exceed expectations. What started as a small local printing shop has evolved into a trusted partner for corporate brands, educational institutions, and creative ventures across the region.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Today, we combine traditional craftsmanship with cutting-edge printing technology to deliver exceptional quality products tailored to each client's unique vision.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-foreground">Premium materials and sustainable practices</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-foreground">Expert design and printing team</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-foreground">Fast turnaround times on bulk orders</span>
              </div>
            </div>
          </div>
          <div className="relative h-96 sm:h-[500px] rounded-lg overflow-hidden">
            <Image
              src="/about-company.jpg"
              alt="Avenue Fabrics Factory"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-primary-foreground py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl sm:text-5xl font-bold mb-2">10+</p>
            <p className="opacity-90">Years of Experience</p>
          </div>
          <div>
            <p className="text-4xl sm:text-5xl font-bold mb-2">500+</p>
            <p className="opacity-90">Happy Clients</p>
          </div>
          <div>
            <p className="text-4xl sm:text-5xl font-bold mb-2">1000+</p>
            <p className="opacity-90">Products Made</p>
          </div>
          <div>
            <p className="text-4xl sm:text-5xl font-bold mb-2">50+</p>
            <p className="opacity-90">Team Members</p>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
            Our Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            What We Specialize In
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Award,
              title: 'Premium Quality',
              description: 'Only the best materials and printing techniques',
            },
            {
              icon: Users,
              title: 'Corporate Solutions',
              description: 'Large-scale branding for companies and events',
            },
            {
              icon: Zap,
              title: 'Fast Turnaround',
              description: 'Quick production without compromising quality',
            },
            {
              icon: Check,
              title: 'Custom Designs',
              description: 'Unique creations tailored to your brand',
            },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="p-6 bg-muted/30 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all text-center"
              >
                <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Manufacturing Capabilities */}
      <section className="bg-muted/30 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Manufacturing Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Printing Techniques</h3>
              <ul className="space-y-3">
                {[
                  'Screen Printing',
                  'Digital Print',
                  'Embroidery',
                  'Heat Transfer',
                  'Direct-to-Garment',
                  'Sublimation Printing',
                ].map((technique) => (
                  <li
                    key={technique}
                    className="flex items-center gap-3 text-foreground"
                  >
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    {technique}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Apparel Types</h3>
              <ul className="space-y-3">
                {[
                  'Hoodies & Sweatshirts',
                  'Jackets & Outerwear',
                  'T-Shirts & Polos',
                  'Corporate Uniforms',
                  'Event Merchandise',
                  'Custom Collections',
                ].map((type) => (
                  <li key={type} className="flex items-center gap-3 text-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Ready to Partner With Us?
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Discover how Avenue Fabrics can transform your brand with premium custom apparel
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/collection"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Browse Products
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}
