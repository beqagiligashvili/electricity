import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, Wrench, Home as HomeIcon, Building2, CheckCircle, Users, Award, Clock } from "lucide-react";
import { Link } from "wouter";

/**
 * Voltage+ Home Page
 * Design: Industrial Minimalism with Gold Accents
 * - Deep black background (#1A1A1A)
 * - Gold accents (#FFD700) for highlights and CTAs
 * - Geometric shapes and lightning bolt motifs
 * - Asymmetric layout with generous whitespace
 */

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-background font-bold" />
            </div>
            <span className="text-2xl font-bold text-accent">Voltage+</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/">
              <a className="text-foreground hover:text-accent transition-colors">Home</a>
            </Link>
            <Link href="/about">
              <a className="text-foreground hover:text-accent transition-colors">About</a>
            </Link>
            <Link href="/services">
              <a className="text-foreground hover:text-accent transition-colors">Services</a>
            </Link>
            <Link href="/portfolio">
              <a className="text-foreground hover:text-accent transition-colors">Portfolio</a>
            </Link>
            <Link href="/contact">
              <a className="text-foreground hover:text-accent transition-colors">Contact</a>
            </Link>
          </div>
          <Link href="/contact">
            <Button className="bg-accent text-background hover:bg-accent/90">Get Quote</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/hero-electrical-installation-BqSuLNT85UJ5EWqjYoiwxQ.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
        </div>

        {/* Geometric Accent */}
        <div className="absolute top-20 right-0 w-96 h-96 opacity-10 z-0">
          <div className="w-full h-full" style={{
            background: 'linear-gradient(135deg, #FFD700 0%, transparent 50%)',
            clipPath: 'polygon(100% 0, 0 0, 100% 100%)'
          }}></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 z-10 relative">
          <div className="max-w-2xl">
            <div className="inline-block mb-6 px-4 py-2 bg-accent/20 border border-accent rounded-full">
              <span className="text-accent font-semibold text-sm">⚡ Professional Electrical Services</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
              Expert Electrical <span className="text-accent">Solutions</span> for Your Home & Business
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Professional electrical installations, maintenance, and repairs in Tbilisi. Licensed, certified, and trusted by hundreds of satisfied customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-accent text-background hover:bg-accent/90 text-lg px-8">
                  Get Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 text-lg px-8">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">500+</div>
              <p className="text-foreground/70">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">15+</div>
              <p className="text-foreground/70">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">1000+</div>
              <p className="text-foreground/70">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">24/7</div>
              <p className="text-foreground/70">Emergency Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Comprehensive electrical solutions for residential, commercial, and specialized needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <Card className="bg-card border-border hover:border-accent transition-all duration-300 group cursor-pointer">
              <div className="p-8">
                <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                  <HomeIcon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Residential Services</h3>
                <p className="text-foreground/70 mb-6">
                  From new installations to repairs and maintenance, we handle all your home electrical needs with precision and care.
                </p>
                <Link href="/services">
                  <a className="text-accent font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>
            </Card>

            {/* Service Card 2 */}
            <Card className="bg-card border-border hover:border-accent transition-all duration-300 group cursor-pointer">
              <div className="p-8">
                <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                  <Building2 className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Commercial Solutions</h3>
                <p className="text-foreground/70 mb-6">
                  Reliable electrical systems for businesses of all sizes, from office buildings to industrial facilities.
                </p>
                <Link href="/services">
                  <a className="text-accent font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>
            </Card>

            {/* Service Card 3 */}
            <Card className="bg-card border-border hover:border-accent transition-all duration-300 group cursor-pointer">
              <div className="p-8">
                <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                  <Wrench className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Maintenance & Repair</h3>
                <p className="text-foreground/70 mb-6">
                  Keep your electrical systems running smoothly with regular maintenance and emergency repair services available 24/7.
                </p>
                <Link href="/services">
                  <a className="text-accent font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Recent Projects</h2>
              <p className="text-xl text-foreground/70">
                Showcasing our latest completed installations and renovations
              </p>
            </div>
            <Link href="/portfolio">
              <Button className="bg-accent text-background hover:bg-accent/90">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Portfolio Item 1 */}
            <div className="group relative overflow-hidden rounded-lg h-64 cursor-pointer">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-ceiling-installation-DDSFmCfqDV3wbtwdFUdpnK.webp"
                alt="Ceiling Installation"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Ceiling Installation</h3>
                  <p className="text-accent">Commercial Project</p>
                </div>
              </div>
            </div>

            {/* Portfolio Item 2 */}
            <div className="group relative overflow-hidden rounded-lg h-64 cursor-pointer">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-panel-work-JBoEi8LxTcyy7LBQLHZNxC.webp"
                alt="Panel Installation"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Panel Installation</h3>
                  <p className="text-accent">Residential Project</p>
                </div>
              </div>
            </div>

            {/* Portfolio Item 3 */}
            <div className="group relative overflow-hidden rounded-lg h-64 cursor-pointer">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-residential-wiring-GJYiZmma8GiJ69whY7bpPL.webp"
                alt="Residential Wiring"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Residential Wiring</h3>
                  <p className="text-accent">Home Renovation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Why Choose Voltage+</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle className="w-8 h-8 text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Licensed & Certified</h3>
                <p className="text-foreground/70">
                  All our electricians are fully licensed and certified to the highest standards in Georgia.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Award className="w-8 h-8 text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Quality Guaranteed</h3>
                <p className="text-foreground/70">
                  We stand behind our work with a satisfaction guarantee on all installations and repairs.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Clock className="w-8 h-8 text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">24/7 Emergency Service</h3>
                <p className="text-foreground/70">
                  Electrical emergencies don't wait. We're available around the clock for urgent repairs.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Users className="w-8 h-8 text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Expert Team</h3>
                <p className="text-foreground/70">
                  With over 15 years of combined experience, our team handles any electrical challenge.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Zap className="w-8 h-8 text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Modern Solutions</h3>
                <p className="text-foreground/70">
                  We stay current with the latest electrical technology and best practices.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle className="w-8 h-8 text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Transparent Pricing</h3>
                <p className="text-foreground/70">
                  No hidden fees. We provide detailed quotes upfront so you know exactly what to expect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card relative overflow-hidden">
        {/* Geometric Accent */}
        <div className="absolute bottom-0 right-0 w-96 h-96 opacity-5 z-0">
          <div className="w-full h-full" style={{
            background: 'linear-gradient(135deg, #FFD700 0%, transparent 50%)',
            clipPath: 'polygon(100% 0, 0 0, 100% 100%)'
          }}></div>
        </div>

        <div className="container mx-auto px-4 text-center z-10 relative">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote. Our team is ready to help with all your electrical needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-accent text-background hover:bg-accent/90 text-lg px-8">
                Schedule Consultation
              </Button>
            </Link>
            <a href="tel:+995591144848">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 text-lg px-8">
                Call Now: +995 591 14 48 48
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-background" />
                </div>
                <span className="text-xl font-bold text-accent">Voltage+</span>
              </div>
              <p className="text-foreground/70">
                Professional electrical services in Tbilisi, Georgia
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-foreground/70">
                <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
                <li><Link href="/portfolio" className="hover:text-accent transition-colors">Portfolio</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-foreground/70">
                <li><a href="tel:+995591144848" className="hover:text-accent transition-colors">+995 591 14 48 48</a></li>
                <li><a href="mailto:Georgianelectrician@gmail.com" className="hover:text-accent transition-colors">Georgianelectrician@gmail.com</a></li>
                <li>ვ.ლობჟანიძის 24, Tbilisi</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <ul className="space-y-2 text-foreground/70">
                <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Facebook</a></li>
                <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a></li>
                <li><a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">WhatsApp</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-foreground/70">
            <p>&copy; 2024 Voltage+. All rights reserved. | Professional Electrical Services in Tbilisi, Georgia</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
