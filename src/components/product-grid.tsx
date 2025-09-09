'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '@/contexts/cart-context'

interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  brand: string
  model: string
  category: string
  features: string[]
  inStock: boolean
  stockCount: number
}

interface ProductGridProps {
  searchParams: {
    category?: string
    brand?: string
    search?: string
    sort?: string
    minPrice?: string
    maxPrice?: string
  }
}

export function ProductGrid({ searchParams }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem, toggleCart } = useCart()

  useEffect(() => {
    // For now, we'll use mock data. Later this will fetch from the API
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Luxury Masterpiece',
        description: 'An exquisite timepiece that combines traditional craftsmanship with modern innovation.',
        price: 2499.99,
        images: ['/api/placeholder/400/400'],
        brand: 'LuxuryBrand',
        model: 'LM-001',
        category: 'luxury',
        features: ['Swiss Movement', 'Sapphire Crystal', 'Water Resistant'],
        inStock: true,
        stockCount: 5
      },
      {
        id: '2',
        name: 'Sports Pro',
        description: 'Built for adventure with advanced features and rugged durability.',
        price: 899.99,
        images: ['/api/placeholder/400/400'],
        brand: 'SportsWatch',
        model: 'SP-200',
        category: 'sports',
        features: ['GPS', 'Heart Rate Monitor', '200m Water Resistant'],
        inStock: true,
        stockCount: 12
      },
      {
        id: '3',
        name: 'Classic Elegance',
        description: 'Timeless design that never goes out of style.',
        price: 1299.99,
        images: ['/api/placeholder/400/400'],
        brand: 'ClassicTime',
        model: 'CE-150',
        category: 'classic',
        features: ['Hand-wound Movement', 'Leather Strap', 'Roman Numerals'],
        inStock: true,
        stockCount: 8
      },
      {
        id: '4',
        name: 'Modern Minimalist',
        description: 'Clean lines and contemporary design for the modern professional.',
        price: 699.99,
        images: ['/api/placeholder/400/400'],
        brand: 'ModernTime',
        model: 'MM-100',
        category: 'classic',
        features: ['Quartz Movement', 'Stainless Steel', 'Minimalist Design'],
        inStock: true,
        stockCount: 15
      },
      {
        id: '5',
        name: 'Diving Champion',
        description: 'Professional diving watch with exceptional water resistance.',
        price: 1599.99,
        images: ['/api/placeholder/400/400'],
        brand: 'AquaPro',
        model: 'DC-300',
        category: 'sports',
        features: ['300m Water Resistant', 'Rotating Bezel', 'Luminous Hands'],
        inStock: true,
        stockCount: 6
      },
      {
        id: '6',
        name: 'Royal Heritage',
        description: 'A masterpiece of horological art with intricate complications.',
        price: 4999.99,
        images: ['/api/placeholder/400/400'],
        brand: 'RoyalTime',
        model: 'RH-500',
        category: 'luxury',
        features: ['Tourbillon', '18k Gold', 'Hand-engraved'],
        inStock: true,
        stockCount: 2
      }
    ]

    // Simulate filtering based on search params
    let filteredProducts = mockProducts

    if (searchParams.category) {
      filteredProducts = filteredProducts.filter(
        product => product.category === searchParams.category
      )
    }

    if (searchParams.brand) {
      filteredProducts = filteredProducts.filter(
        product => product.brand.toLowerCase().includes(searchParams.brand!.toLowerCase())
      )
    }

    if (searchParams.search) {
      const searchTerm = searchParams.search.toLowerCase()
      filteredProducts = filteredProducts.filter(
        product => 
          product.name.toLowerCase().includes(searchTerm) ||
          product.description.toLowerCase().includes(searchTerm) ||
          product.brand.toLowerCase().includes(searchTerm)
      )
    }

    if (searchParams.minPrice) {
      filteredProducts = filteredProducts.filter(
        product => product.price >= parseFloat(searchParams.minPrice!)
      )
    }

    if (searchParams.maxPrice) {
      filteredProducts = filteredProducts.filter(
        product => product.price <= parseFloat(searchParams.maxPrice!)
      )
    }

    // Simulate sorting
    if (searchParams.sort && searchParams.sort !== 'default') {
      switch (searchParams.sort) {
        case 'price-low':
          filteredProducts.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          filteredProducts.sort((a, b) => b.price - a.price)
          break
        case 'name':
          filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
          break
        default:
          break
      }
    }

    setTimeout(() => {
      setProducts(filteredProducts)
      setLoading(false)
    }, 500)
  }, [searchParams])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-muted aspect-square rounded-lg mb-4" />
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/2" />
              <div className="h-6 bg-muted rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold mb-2">No products found</h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or search terms
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">
          Showing {products.length} product{products.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-square relative overflow-hidden">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2">
                <Badge variant="secondary" className="bg-white/90 text-black">
                  {product.category}
                </Badge>
              </div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-2">
                <div>
                  <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.brand}</p>
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">
                    ${product.price.toLocaleString()}
                  </span>
                  <Badge variant={product.inStock ? "default" : "destructive"}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button asChild className="flex-1">
                    <Link href={`/products/${product.id}`}>
                      View Details
                    </Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={!product.inStock}
                    className="px-3"
                    onClick={() => {
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.images[0],
                        brand: product.brand
                      })
                      toggleCart()
                    }}
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
