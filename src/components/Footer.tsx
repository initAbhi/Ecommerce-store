import { Mail, Phone, MapPin, Github, Twitter, Instagram, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-secondary/50 backdrop-blur-lg border-t border-border/50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-background rounded-sm"></div>
              </div>
              <span className="text-xl font-bold glow-text">NEXUS</span>
            </div>
            <p className="text-foreground/70 leading-relaxed">
              Pioneering the future of technology with premium products that redefine what's possible.
            </p>
            <div className="flex space-x-4">
              <Button variant="glass" size="icon">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="glass" size="icon">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="glass" size="icon">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button variant="glass" size="icon">
                <Github className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Products</h3>
            <div className="space-y-3">
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Neural Interfaces
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Quantum Processors
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Holographic Displays
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                AI Assistants
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Smart Wearables
              </a>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Support</h3>
            <div className="space-y-3">
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Documentation
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                API Reference
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Community
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Tutorials
              </a>
              <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                Status Page
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-foreground/70">hello@nexus.tech</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent" />
                <span className="text-foreground/70">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-luxury mt-1" />
                <span className="text-foreground/70">
                  2077 Innovation Drive<br />
                  Silicon Valley, CA 94000
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/50 text-sm">
            © 2024 NEXUS Technologies. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}