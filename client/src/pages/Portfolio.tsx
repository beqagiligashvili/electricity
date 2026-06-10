import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, X } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

/**
 * Voltage+ Portfolio Page
 * Design: Industrial Minimalism with Gold Accents
 * Project gallery with filtering and lightbox
 */

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  services: string[];
  date: string;
}

const projects: Project[] = [
  {
    id: "1",
    title: "Ceiling Installation",
    category: "Commercial",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-ceiling-installation-DDSFmCfqDV3wbtwdFUdpnK.webp",
    description: "Professional ceiling electrical installation with recessed lighting and organized wiring in a modern commercial building.",
    services: ["Lighting Installation", "Wiring", "Commercial Setup"],
    date: "October 2025"
  },
  {
    id: "2",
    title: "Panel Installation",
    category: "Residential",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-panel-work-JBoEi8LxTcyy7LBQLHZNxC.webp",
    description: "Complete electrical panel installation with organized circuit breakers, proper labeling, and color-coded wiring.",
    services: ["Panel Installation", "Circuit Breaker Setup", "Safety Compliance"],
    date: "September 2025"
  },
  {
    id: "3",
    title: "Residential Wiring",
    category: "Residential",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-residential-wiring-GJYiZmma8GiJ69whY7bpPL.webp",
    description: "Modern residential electrical wiring installation with wall-mounted outlets, switches, and professional cable management.",
    services: ["Wiring Installation", "Outlets & Switches", "Home Renovation"],
    date: "August 2025"
  },
  {
    id: "4",
    title: "Commercial Lighting",
    category: "Commercial",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-ceiling-installation-DDSFmCfqDV3wbtwdFUdpnK.webp",
    description: "Large-scale commercial lighting system installation with energy-efficient LED fixtures.",
    services: ["Lighting Design", "LED Installation", "Energy Efficiency"],
    date: "July 2025"
  },
  {
    id: "5",
    title: "Home Automation",
    category: "Specialized",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-residential-wiring-GJYiZmma8GiJ69whY7bpPL.webp",
    description: "Smart home electrical setup with integrated automation systems and modern control interfaces.",
    services: ["Smart Home Setup", "Automation", "Modern Technology"],
    date: "June 2025"
  },
  {
    id: "6",
    title: "Emergency Repair",
    category: "Maintenance",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663518334087/NBGkzoJ6CvMu2sevf9y3wV/portfolio-panel-work-JBoEi8LxTcyy7LBQLHZNxC.webp",
    description: "Emergency electrical repair service completed within hours, restoring full power to the facility.",
    services: ["Emergency Repair", "Troubleshooting", "24/7 Service"],
    date: "May 2025"
  }
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "Residential", "Commercial", "Maintenance", "Specialized"];
  
  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Work</h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Showcasing our completed projects and the quality of our electrical installations
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-accent text-background'
                    : 'bg-card border border-border text-foreground hover:border-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden rounded-lg h-64 cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <p className="text-accent">{project.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur flex items-center justify-center p-4">
          <Card className="bg-card border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-background/80 hover:bg-background rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-96 object-cover"
              />
              
              <div className="p-8">
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-4">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-4xl font-bold mb-2">{selectedProject.title}</h2>
                  <p className="text-foreground/70">{selectedProject.date}</p>
                </div>

                <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4">Services Provided</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.services.map(service => (
                      <span
                        key={service}
                        className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <Link href="/contact">
                  <Button className="w-full bg-accent text-background hover:bg-accent/90">
                    Request Similar Service
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-accent mb-2">500+</div>
              <p className="text-foreground/70 text-lg">Projects Completed</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent mb-2">1000+</div>
              <p className="text-foreground/70 text-lg">Satisfied Customers</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent mb-2">15+</div>
              <p className="text-foreground/70 text-lg">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Impressed by Our Work?</h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Let us help you with your electrical project. Contact us today for a free consultation and quote.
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
