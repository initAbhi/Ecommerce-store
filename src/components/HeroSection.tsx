import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import heroImage from "@/assets/hero-ecommerce.jpg"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center particle-bg overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Futuristic Technology" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background/90"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 py-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="fade-in-up">
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground/80">
                Next-Generation Technology
              </span>
            </div>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="fade-in-up delay-100 text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              The Future of
              <span className="block text-transparent bg-gradient-primary bg-clip-text glow-text">
                Premium Tech
              </span>
            </h1>
            <p className="fade-in-up delay-200 text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Experience cutting-edge technology that redefines possibilities. 
              Discover products that blend sophistication with innovation.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="fade-in-up delay-300 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl" className="group">
              Explore Collection
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="glass" size="xl">
              Watch Demo
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="fade-in-up delay-400 flex flex-wrap justify-center gap-4 pt-8">
            <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-full">
              <Shield className="w-4 h-4 text-accent" />
              <span className="text-sm text-foreground/70">Premium Quality</span>
            </div>
            <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-full">
              <Zap className="w-4 h-4 text-luxury" />
              <span className="text-sm text-foreground/70">Lightning Fast</span>
            </div>
            <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-foreground/70">Future-Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-primary/20 rounded-lg rotate-45 float delay-200"></div>
      <div className="absolute top-1/3 right-16 w-16 h-16 border border-accent/20 rounded-full float delay-400"></div>
      <div className="absolute bottom-1/4 left-1/4 w-12 h-12 border border-luxury/20 rounded-lg float delay-300"></div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-up delay-500">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}