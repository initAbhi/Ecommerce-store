import { Search, ShoppingBag, User, Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-background rounded-sm"></div>
            </div>
            <span className="text-xl font-bold glow-text">NEXUS</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Products
            </a>
            <a href="#" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Collections
            </a>
            <a href="#" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Technology
            </a>
            <a href="#" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              About
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <Button variant="glass" size="icon" className="hidden sm:flex">
              <Search className="w-4 h-4" />
            </Button>
            
            {/* User */}
            <Button variant="glass" size="icon">
              <User className="w-4 h-4" />
            </Button>
            
            {/* Shopping Bag */}
            <Button variant="glass" size="icon" className="relative">
              <ShoppingBag className="w-4 h-4" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full flex items-center justify-center">
                <span className="text-xs text-accent-foreground font-bold">2</span>
              </div>
            </Button>

            {/* Mobile Menu Toggle */}
            <Button 
              variant="glass" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={cn(
          "md:hidden mt-4 pb-4 space-y-4 transition-all duration-300",
          isMenuOpen ? "opacity-100 max-h-96" : "opacity-0 max-h-0 overflow-hidden"
        )}>
          <div className="glass-card p-4 space-y-4">
            <a href="#" className="block text-foreground/80 hover:text-primary transition-colors font-medium">
              Products
            </a>
            <a href="#" className="block text-foreground/80 hover:text-primary transition-colors font-medium">
              Collections
            </a>
            <a href="#" className="block text-foreground/80 hover:text-primary transition-colors font-medium">
              Technology
            </a>
            <a href="#" className="block text-foreground/80 hover:text-primary transition-colors font-medium">
              About
            </a>
            <div className="pt-2 border-t border-border">
              <Button variant="minimal" className="w-full justify-start">
                <Search className="w-4 h-4 mr-2" />
                Search Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}