import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface RelatedProductsProps {
  currentProductId: string
  category: string
}

// Mock related products data
const mockRelatedProducts = {
  luxury: [
    {
      id: '6',
      name: 'Royal Heritage',
      price: 4999.99,
      image: '/api/placeholder/300/300',
      brand: 'RoyalTime'
    },
    {
      id: '7',
      name: 'Diamond Elite',
      price: 8999.99,
      image: '/api/placeholder/300/300',
      brand: 'EliteTime'
    }
  ],
  sports: [
    {
      id: '5',
      name: 'Diving Champion',
      price: 1599.99,
      image: '/api/placeholder/300/300',
      brand: 'AquaPro'
    },
    {
      id: '8',
      name: 'Mountain Explorer',
      price: 1199.99,
      image: '/api/placeholder/300/300',
      brand: 'AdventureTime'
    }
  ],
  classic: [
    {
      id: '4',
      name: 'Modern Minimalist',
      price: 699.99,
      image: '/api/placeholder/300/300',
      brand: 'ModernTime'
    },
    {
      id: '9',
      name: 'Vintage Classic',
      price: 999.99,
      image: '/api/placeholder/300/300',
      brand: 'VintageTime'
    }
  ]
}

export function RelatedProducts({ category }: RelatedProductsProps) {
  const relatedProducts = mockRelatedProducts[category as keyof typeof mockRelatedProducts] || []

  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Related Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-square relative overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2">
                <Badge variant="secondary" className="bg-white/90 text-black">
                  {category}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-2">
                <div>
                  <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.brand}</p>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">
                    ${product.price.toLocaleString()}
                  </span>
                </div>
                
                <Button asChild className="w-full">
                  <Link href={`/products/${product.id}`}>
                    View Details
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
