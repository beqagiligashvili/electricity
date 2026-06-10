import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, Home, Building2, Wrench, Lightbulb, Plug, Shield } from "lucide-react";
import { Link } from "wouter";

/**
 * Voltage+ Services Page
 * Design: Industrial Minimalism with Gold Accents
 * Detailed service offerings and descriptions
 */

export default function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-background font-bold" />
              </div>
              <span className="text-2xl font-bold text-accent">Voltage+</span>
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">Home</Link>
            <Link href="/about" className="text-foreground hover:text-accent transition-colors">About</Link>
            <Link href="/services" className="text-foreground hover:text-accent transition-colors">Services</Link>
            <Link href="/portfolio" className="text-foreground hover:text-accent transition-colors">Portfolio</Link>
            <Link href="/contact" className="text-foreground hover:text-accent transition-colors">Contact</Link>
          </div>
          <Link href="/contact">
            <Button className="bg-accent text-background hover:bg-accent/90">Get Quote</Button>
          </Link>
        </div>
      </nav>

      {/* Page Header */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Comprehensive electrical solutions for residential, commercial, and specialized needs
          </p>
        </div>
      </section>

      {/* Residential Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <Home className="w-8 h-8 text-accent" />
                <h2 className="text-4xl font-bold">Residential Services</h2>
              </div>
              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                From new installations to repairs and maintenance, we handle all your home electrical needs with precision and care. Whether you're building a new home, renovating, or need emergency repairs, our team is ready to help.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Electrical installations in new homes</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Complete rewiring and upgrades</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Outlet and switch installation</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Lighting solutions and design</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Home automation setup</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Troubleshooting and repairs</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-accent text-background hover:bg-accent/90">
                  Request Service <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="flex-1">
              <div className="w-full h-80 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                <Home className="w-32 h-32 text-accent/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Services */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center mb-16">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-8 h-8 text-accent" />
                <h2 className="text-4xl font-bold">Commercial Solutions</h2>
              </div>
              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                Reliable electrical systems for businesses of all sizes. From office buildings to industrial facilities, we design and install systems that keep your business running smoothly.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Office building electrical systems</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Industrial electrical installations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Emergency backup systems</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Maintenance contracts</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Energy efficiency upgrades</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Code compliance inspections</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-accent text-background hover:bg-accent/90">
                  Request Service <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="flex-1">
              <div className="w-full h-80 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                <Building2 className="w-32 h-32 text-accent/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance & Repair */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="w-8 h-8 text-accent" />
                <h2 className="text-4xl font-bold">Maintenance & Repair</h2>
              </div>
              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                Keep your electrical systems running smoothly with regular maintenance and emergency repair services. Our 24/7 emergency service ensures you're never left without power.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Electrical system inspections</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Troubleshooting and diagnostics</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Preventive maintenance programs</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Emergency repairs (24/7 available)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Panel upgrades and replacements</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Code violation corrections</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-accent text-background hover:bg-accent/90">
                  Request Service <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="flex-1">
              <div className="w-full h-80 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                <Wrench className="w-32 h-32 text-accent/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center mb-16">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="w-8 h-8 text-accent" />
                <h2 className="text-4xl font-bold">Specialized Services</h2>
              </div>
              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                Advanced electrical solutions for unique requirements. We stay current with the latest technology to provide cutting-edge services.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Solar panel installation and integration</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Smart home electrical setup</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Generator installation and maintenance</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Surge protection systems</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>EV charging station installation</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">✓</span>
                  <span>Energy monitoring systems</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-accent text-background hover:bg-accent/90">
                  Request Service <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="flex-1">
              <div className="w-full h-80 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-32 h-32 text-accent/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center">What's Included in Every Service</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border">
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-4">Safety First</h3>
                <p className="text-foreground/70">
                  All work meets or exceeds electrical codes and safety standards. We prioritize your safety above all else.
                </p>
              </div>
            </Card>

            <Card className="bg-card border-border">
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Plug className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-4">Professional Equipment</h3>
                <p className="text-foreground/70">
                  We use only high-quality materials and professional-grade tools for every project.
                </p>
              </div>
            </Card>

            <Card className="bg-card border-border">
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-4">Expert Workmanship</h3>
                <p className="text-foreground/70">
                  Our certified electricians bring years of experience and attention to detail to every job.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center">Frequently Asked Questions</h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Do you offer emergency services?</h3>
                <p className="text-foreground/70">
                  Yes! We provide 24/7 emergency electrical repair services. Call us anytime for urgent electrical issues.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">How much do your services cost?</h3>
                <p className="text-foreground/70">
                  We provide free consultations and detailed quotes for all projects. Pricing depends on the scope of work. Contact us for a personalized estimate.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Are you licensed and insured?</h3>
                <p className="text-foreground/70">
                  Yes, we are fully licensed, certified, and insured. All our electricians meet the highest professional standards.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">How long does a typical project take?</h3>
                <p className="text-foreground/70">
                  Project duration varies based on complexity. During your consultation, we'll provide a timeline estimate for your specific needs.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Do you provide warranties?</h3>
                <p className="text-foreground/70">
                  Yes, we stand behind our work with a satisfaction guarantee. We also provide warranties on parts and labor.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for Professional Electrical Service?</h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and discover why Voltage+ is the trusted choice for electrical services in Tbilisi.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent text-background hover:bg-accent/90 text-lg px-8">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-background" />
                </div>
                <span className="text-xl font-bold text-accent">Voltage+</span>
              </div>
              <p className="text-foreground/70">Professional electrical services in Tbilisi, Georgia</p>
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
