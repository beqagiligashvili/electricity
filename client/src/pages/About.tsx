import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, Award, Users, CheckCircle } from "lucide-react";
import { Link } from "wouter";

/**
 * Voltage+ About Us Page
 * Design: Industrial Minimalism with Gold Accents
 * Showcases company story, team, and credentials
 */

export default function About() {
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Voltage+</h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Your trusted partner for professional electrical services in Tbilisi, Georgia
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold mb-8">Our Story</h2>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              Voltage+ was founded with a simple but powerful mission: to provide reliable, professional, and affordable electrical services to the residents and businesses of Tbilisi. What started as a small team of passionate electricians has grown into a trusted name in the industry.
            </p>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              With over 15 years of combined experience, we have successfully completed more than 500 electrical projects, ranging from simple residential repairs to complex commercial installations. Our commitment to quality, safety, and customer satisfaction has earned us the trust of hundreds of satisfied clients.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Today, Voltage+ stands as a beacon of excellence in the electrical services industry. We continue to invest in training, equipment, and technology to ensure we deliver the best possible service to our customers. Whether you need a simple repair or a complete electrical system overhaul, we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Core Values</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-background border-border">
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Reliability</h3>
                <p className="text-foreground/70">
                  We show up on time, do the job right, and stand behind our work. Your trust is our most valuable asset.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Quality</h3>
                <p className="text-foreground/70">
                  We use only the best materials and follow industry best practices to ensure long-lasting results.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Customer Focus</h3>
                <p className="text-foreground/70">
                  Your satisfaction is our priority. We listen to your needs and provide tailored solutions.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Team</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <Card className="bg-card border-border overflow-hidden">
              <div className="w-full h-48 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                <Users className="w-24 h-24 text-accent/30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Giorgi Lobjanidze</h3>
                <p className="text-accent mb-4 font-semibold">Lead Electrician & Founder</p>
                <p className="text-foreground/70 text-sm mb-4">
                  With 18 years of experience in electrical installations and maintenance, Giorgi leads our team with expertise and dedication.
                </p>
                <div className="text-sm text-foreground/60">
                  <p>✓ Master Electrician License</p>
                  <p>✓ Safety Certification</p>
                  <p>✓ Commercial & Residential Specialist</p>
                </div>
              </div>
            </Card>

            {/* Team Member 2 */}
            <Card className="bg-card border-border overflow-hidden">
              <div className="w-full h-48 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                <Users className="w-24 h-24 text-accent/30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Nino Kvaratskhelia</h3>
                <p className="text-accent mb-4 font-semibold">Senior Electrician</p>
                <p className="text-foreground/70 text-sm mb-4">
                  Specializing in complex commercial projects, Nino brings 12 years of technical expertise to every job.
                </p>
                <div className="text-sm text-foreground/60">
                  <p>✓ Certified Electrician</p>
                  <p>✓ Industrial Systems Expert</p>
                  <p>✓ Project Management</p>
                </div>
              </div>
            </Card>

            {/* Team Member 3 */}
            <Card className="bg-card border-border overflow-hidden">
              <div className="w-full h-48 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                <Users className="w-24 h-24 text-accent/30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Levan Beridze</h3>
                <p className="text-accent mb-4 font-semibold">Residential Specialist</p>
                <p className="text-foreground/70 text-sm mb-4">
                  Dedicated to residential electrical work, Levan ensures every home project is completed to perfection.
                </p>
                <div className="text-sm text-foreground/60">
                  <p>✓ Certified Electrician</p>
                  <p>✓ Home Renovation Expert</p>
                  <p>✓ Smart Home Installation</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications & Credentials */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center">Certifications & Credentials</h2>
          
          <div className="max-w-3xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Master Electrician License</h3>
                  <p className="text-foreground/70">Issued by Georgian Ministry of Energy</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Safety Certification</h3>
                  <p className="text-foreground/70">OSHA & International Safety Standards</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Commercial License</h3>
                  <p className="text-foreground/70">Authorized for commercial installations</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Insurance & Bonding</h3>
                  <p className="text-foreground/70">Fully insured for your protection</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Continuing Education</h3>
                  <p className="text-foreground/70">Regular training on latest technologies</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Industry Affiliations</h3>
                  <p className="text-foreground/70">Member of Georgian Electricians Association</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Commitment to You</h2>
          
          <div className="max-w-3xl mx-auto space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-accent">Quality Assurance</h3>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Every project undergoes rigorous quality checks. We inspect our work multiple times to ensure it meets our high standards and all electrical codes.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-accent">Safety First</h3>
              <p className="text-lg text-foreground/70 leading-relaxed">
                We follow all safety protocols and industry standards. Your safety and the safety of your property is our top priority on every job.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-accent">Transparent Communication</h3>
              <p className="text-lg text-foreground/70 leading-relaxed">
                We keep you informed every step of the way. You'll receive detailed quotes upfront, regular updates during work, and a complete explanation of what was done.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-accent">Satisfaction Guarantee</h3>
              <p className="text-lg text-foreground/70 leading-relaxed">
                If you're not completely satisfied with our work, we'll make it right. Your satisfaction is guaranteed, and we stand behind every job we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and discover why so many customers trust Voltage+ for their electrical needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent text-background hover:bg-accent/90 text-lg px-8">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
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
