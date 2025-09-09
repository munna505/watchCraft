import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Star, Shield, Truck } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Timeless Elegance
              <span className="block text-3xl md:text-5xl text-slate-300 mt-2">
                Meets Modern Innovation
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Discover our curated collection of premium watches. From luxury timepieces to sports watches, 
              find the perfect companion for every moment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-slate-900">
                <Link href="/products?category=luxury">
                  View Luxury Collection
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full mb-4">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Authentic Guarantee</h3>
              <p className="text-muted-foreground">
                Every watch comes with a certificate of authenticity and comprehensive warranty.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full mb-4">
                <Truck className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-muted-foreground">
                Complimentary worldwide shipping on all orders with secure packaging.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full mb-4">
                <Star className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">
                Handpicked collection of the finest timepieces from renowned manufacturers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our carefully curated collections designed for every lifestyle and occasion.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Luxury Category */}
            <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-amber-100 to-amber-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute bottom-4 left-4 text-white">
                  <Badge className="bg-amber-600 text-white mb-2">Luxury</Badge>
                  <h3 className="text-2xl font-bold">Premium Timepieces</h3>
                  <p className="text-sm opacity-90">Exquisite craftsmanship meets timeless design</p>
                </div>
              </div>
              <CardContent className="p-6">
                <Button asChild className="w-full">
                  <Link href="/products?category=luxury">Explore Collection</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Sports Category */}
            <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute bottom-4 left-4 text-white">
                  <Badge className="bg-blue-600 text-white mb-2">Sports</Badge>
                  <h3 className="text-2xl font-bold">Adventure Ready</h3>
                  <p className="text-sm opacity-90">Built for performance and durability</p>
                </div>
              </div>
              <CardContent className="p-6">
                <Button asChild className="w-full">
                  <Link href="/products?category=sports">Explore Collection</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Classic Category */}
            <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute bottom-4 left-4 text-white">
                  <Badge className="bg-slate-600 text-white mb-2">Classic</Badge>
                  <h3 className="text-2xl font-bold">Timeless Style</h3>
                  <p className="text-sm opacity-90">Elegant designs that never go out of fashion</p>
                </div>
              </div>
              <CardContent className="p-6">
                <Button asChild className="w-full">
                  <Link href="/products?category=classic">Explore Collection</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Watch?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust WatchCraft for their timepiece needs.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/products">
              Browse All Watches
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
