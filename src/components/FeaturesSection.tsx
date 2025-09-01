import { Shield, Zap, Globe, Headphones, Truck, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Quantum Security",
    description: "Military-grade encryption with quantum-resistant algorithms protecting your data",
    gradient: "gradient-primary"
  },
  {
    icon: Zap,
    title: "Instant Performance",
    description: "Experience zero-latency interactions with our advanced neural processing units",
    gradient: "gradient-luxury"
  },
  {
    icon: Globe,
    title: "Global Connectivity",
    description: "Seamless integration across all platforms and devices worldwide",
    gradient: "gradient-accent"
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Premium concierge service available around the clock for all customers",
    gradient: "gradient-primary"
  },
  {
    icon: Truck,
    title: "Quantum Delivery",
    description: "Same-day delivery with real-time tracking and secure packaging",
    gradient: "gradient-accent"
  },
  {
    icon: Award,
    title: "Lifetime Warranty",
    description: "Comprehensive coverage with free upgrades and maintenance for life",
    gradient: "gradient-luxury"
  }
]

interface FeatureCardProps {
  feature: typeof features[0]
  index: number
}

function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = feature.icon
  
  return (
    <div className={`group glass-card p-8 rounded-2xl hover:shadow-elegant transition-all duration-500 fade-in-up delay-${(index + 1) * 100}`}>
      {/* Icon */}
      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${feature.gradient} mb-6 shadow-glow-primary`}>
        <Icon className="w-8 h-8 text-primary-foreground" />
      </div>

      {/* Content */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {feature.title}
        </h3>
        <p className="text-foreground/70 leading-relaxed">
          {feature.description}
        </p>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  )
}

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 particle-bg">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="fade-in-up inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">
              Why Choose NEXUS
            </span>
          </div>
          
          <h2 className="fade-in-up delay-100 text-4xl md:text-5xl font-bold mb-4">
            Revolutionary
            <span className="block text-transparent bg-gradient-primary bg-clip-text">
              Features
            </span>
          </h2>
          
          <p className="fade-in-up delay-200 text-xl text-foreground/70 max-w-2xl mx-auto">
            Experience the next evolution of technology with features designed for tomorrow's challenges
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}