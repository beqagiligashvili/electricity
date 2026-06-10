import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

/**
 * Voltage+ Contact Page
 * Design: Industrial Minimalism with Gold Accents
 * Contact form, location, and multiple contact methods
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    message: '',
    preferredContact: 'email'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      toast.success('Thank you! We\'ll contact you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceType: '',
        message: '',
        preferredContact: 'email'
      });
      setIsSubmitting(false);
    }, 1000);
  };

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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            We're here to help. Contact us today for a free consultation and quote.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <Card className="bg-card border-border">
              <div className="p-6">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Phone</h3>
                <a href="tel:+995591144848" className="text-accent hover:text-accent/80 transition-colors">
                  +995 591 14 48 48
                </a>
              </div>
            </Card>

            <Card className="bg-card border-border">
              <div className="p-6">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Email</h3>
                <a href="mailto:Georgianelectrician@gmail.com" className="text-accent hover:text-accent/80 transition-colors text-sm">
                  Georgianelectrician@gmail.com
                </a>
              </div>
            </Card>

            <Card className="bg-card border-border">
              <div className="p-6">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Address</h3>
                <p className="text-foreground/70 text-sm">
                  ვ.ლობჟანიძის 24<br />Tbilisi, Georgia
                </p>
              </div>
            </Card>

            <Card className="bg-card border-border">
              <div className="p-6">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Hours</h3>
                <p className="text-foreground/70 text-sm">
                  24/7 Emergency<br />Service Available
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+995 XXX XX XX XX"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Service Type</label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                >
                  <option value="">Select a service...</option>
                  <option value="residential">Residential Services</option>
                  <option value="commercial">Commercial Solutions</option>
                  <option value="maintenance">Maintenance & Repair</option>
                  <option value="specialized">Specialized Services</option>
                  <option value="emergency">Emergency Repair</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your electrical needs..."
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">Preferred Contact Method</label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="preferredContact"
                      value="email"
                      checked={formData.preferredContact === 'email'}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span>Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="preferredContact"
                      value="phone"
                      checked={formData.preferredContact === 'phone'}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span>Phone</span>
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent text-background hover:bg-accent/90 text-lg py-6 font-semibold"
              >
                {isSubmitting ? 'Sending...' : 'Send Inquiry'}
              </Button>

              <p className="text-center text-foreground/70 text-sm">
                We'll respond to all inquiries within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Other Ways to Reach Us</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <Card className="bg-card border-border text-center">
              <div className="p-8">
                <Phone className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-bold mb-2">Call Us</h3>
                <p className="text-foreground/70 mb-4">Available 24/7 for emergencies</p>
                <a href="tel:+995591144848" className="text-accent font-semibold hover:text-accent/80 transition-colors">
                  +995 591 14 48 48
                </a>
              </div>
            </Card>

            <Card className="bg-card border-border text-center">
              <div className="p-8">
                <MessageSquare className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-bold mb-2">WhatsApp</h3>
                <p className="text-foreground/70 mb-4">Quick messages and updates</p>
                <a href="https://wa.me/995591144848" target="_blank" rel="noopener noreferrer" className="text-accent font-semibold hover:text-accent/80 transition-colors">
                  Message on WhatsApp
                </a>
              </div>
            </Card>

            <Card className="bg-card border-border text-center">
              <div className="p-8">
                <Mail className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-bold mb-2">Email</h3>
                <p className="text-foreground/70 mb-4">Detailed inquiries welcome</p>
                <a href="mailto:Georgianelectrician@gmail.com" className="text-accent font-semibold hover:text-accent/80 transition-colors">
                  Send Email
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">How quickly can you respond to emergencies?</h3>
                <p className="text-foreground/70">
                  We aim to respond to emergency calls within 30 minutes. Our 24/7 emergency service is always available.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Do you provide free estimates?</h3>
                <p className="text-foreground/70">
                  Yes! We provide free consultations and detailed written estimates for all projects before any work begins.
                </p>
              </div>
            </Card>

            <Card className="bg-background border-border">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">What areas do you serve?</h3>
                <p className="text-foreground/70">
                  We primarily serve Tbilisi and the surrounding areas. Contact us to confirm if we service your location.
                </p>
              </div>
            </Card>
          </div>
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
