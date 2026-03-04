import { ContactForm } from '@/components/contact-form'
import { Clock, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-muted/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
            Contact
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get In Touch With Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about our products or services? We'd love to hear from you.
          </p>
        </div>
      </div>

      {/* Main Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <ContactForm />
      </section>

      {/* Business Hours */}
      <section className="bg-muted/30 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start gap-4">
                <Clock className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Business Hours</h3>
                  <div className="space-y-2 text-muted-foreground">
                    <p>
                      <span className="font-medium text-foreground">Monday - Friday:</span> 9:00 AM - 6:00 PM
                    </p>
                    <p>
                      <span className="font-medium text-foreground">Saturday:</span> 10:00 AM - 4:00 PM
                    </p>
                    <p>
                      <span className="font-medium text-foreground">Sunday:</span> Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Visit Our Studio</h3>
                  <p className="text-muted-foreground mb-4">
                    123 Fashion Street<br />
                    Mumbai, Maharashtra 400001<br />
                    India
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium hover:underline"
                  >
                    View on Map
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              question: 'What is the minimum order quantity?',
              answer: 'We accept orders from 10 pieces and above. For bulk orders (500+ pieces), special pricing is available.',
            },
            {
              question: 'How long does production take?',
              answer: 'Standard orders take 7-10 business days. Rush orders can be processed in 3-5 days with an additional fee.',
            },
            {
              question: 'Do you offer customization?',
              answer: 'Yes! We provide screen printing, embroidery, digital printing, and heat transfer options for all products.',
            },
            {
              question: 'What payment methods do you accept?',
              answer: 'We accept credit cards, bank transfers, UPI, and cash on delivery for local orders.',
            },
            {
              question: 'Is there a warranty on products?',
              answer: 'All products come with quality assurance. We replace defective items free of charge within 30 days.',
            },
            {
              question: 'Do you ship internationally?',
              answer: 'We primarily serve India, but we can arrange international shipping for bulk orders.',
            },
          ].map((faq, idx) => (
            <div key={idx} className="p-6 bg-muted/30 rounded-lg border border-border">
              <h3 className="font-semibold text-foreground mb-3 text-lg">{faq.question}</h3>
              <p className="text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-primary text-primary-foreground py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            Stay Updated
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Subscribe to our newsletter for new designs, special offers, and industry updates
          </p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder:text-muted-foreground focus:outline-none"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
