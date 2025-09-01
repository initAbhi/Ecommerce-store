import { ShoppingCart, Heart, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
  badge?: string
  description: string
}

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Neural Interface Pro",
    price: 2999,
    originalPrice: 3499,
    rating: 4.9,
    reviews: 1247,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400&h=300&fit=crop",
    badge: "New",
    description: "Next-generation brain-computer interface with quantum processing capabilities"
  },
  {
    id: 2,
    name: "Holographic Display X1",
    price: 1899,
    rating: 4.8,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=300&fit=crop",
    badge: "Bestseller",
    description: "Ultra-immersive 3D holographic display with gesture control technology"
  },
  {
    id: 3,
    name: "Quantum Processor Core",
    price: 4599,
    rating: 4.9,
    reviews: 634,
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6b?w=400&h=300&fit=crop",
    badge: "Limited",
    description: "Revolutionary quantum computing processor for next-level performance"
  }
]

interface ProductCardProps {
  product: Product
  index: number
}

function ProductCard({ product, index }: ProductCardProps) {
  return (
    <div className={`group glass-card p-6 rounded-2xl hover:shadow-glow-primary transition-all duration-500 fade-in-up delay-${(index + 1) * 100}`}>
      {/* Product Image */}
      <div className="relative mb-6 overflow-hidden rounded-xl">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <Badge 
            variant={product.badge === "New" ? "default" : product.badge === "Bestseller" ? "secondary" : "outline"} 
            className="absolute top-3 left-3"
          >
            {product.badge}
          </Badge>
        )}
        <Button 
          variant="glass" 
          size="icon" 
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Heart className="w-4 h-4" />
        </Button>
      </div>

      {/* Product Info */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-foreground/60 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-luxury fill-luxury' : 'text-foreground/20'}`} 
              />
            ))}
          </div>
          <span className="text-sm text-foreground/60">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-foreground">
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-foreground/40 line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button variant="hero" className="flex-1 group">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
          <Button variant="glass" size="icon">
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export function FeaturedProducts() {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="fade-in-up inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 text-luxury" />
            <span className="text-sm font-medium text-foreground/80">
              Featured Collection
            </span>
          </div>
          
          <h2 className="fade-in-up delay-100 text-4xl md:text-5xl font-bold mb-4">
            Premium
            <span className="block text-transparent bg-gradient-accent bg-clip-text">
              Technology
            </span>
          </h2>
          
          <p className="fade-in-up delay-200 text-xl text-foreground/70 max-w-2xl mx-auto">
            Discover our curated selection of cutting-edge products designed for the future
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 fade-in-up delay-500">
          <Button variant="accent" size="xl" className="group">
            View All Products
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}