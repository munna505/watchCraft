import { notFound } from 'next/navigation'
import { ProductDetails } from '@/components/product-details'
import { RelatedProducts } from '@/components/related-products'

interface ProductPageProps {
  params: {
    id: string
  }
}

// Mock data - in a real app, this would fetch from the database
const mockProducts = {
  '1': {
    id: '1',
    name: 'Luxury Masterpiece',
    description: 'An exquisite timepiece that combines traditional craftsmanship with modern innovation. This luxury watch features a Swiss-made movement, sapphire crystal, and premium materials that ensure both beauty and durability.',
    price: 2499.99,
    images: [
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600'
    ],
    brand: 'LuxuryBrand',
    model: 'LM-001',
    category: 'luxury',
    features: [
      'Swiss Automatic Movement',
      'Sapphire Crystal Glass',
      'Water Resistant to 50m',
      'Stainless Steel Case',
      'Genuine Leather Strap',
      'Luminous Hands and Markers',
      'Date Display',
      '2-Year International Warranty'
    ],
    inStock: true,
    stockCount: 5,
    specifications: {
      'Case Diameter': '42mm',
      'Case Material': 'Stainless Steel',
      'Crystal': 'Sapphire',
      'Movement': 'Swiss Automatic',
      'Water Resistance': '50m',
      'Strap Material': 'Genuine Leather',
      'Strap Width': '22mm',
      'Power Reserve': '42 hours'
    }
  },
  '2': {
    id: '2',
    name: 'Sports Pro',
    description: 'Built for adventure with advanced features and rugged durability. This sports watch is designed for athletes and outdoor enthusiasts who demand precision and reliability in any environment.',
    price: 899.99,
    images: [
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600'
    ],
    brand: 'SportsWatch',
    model: 'SP-200',
    category: 'sports',
    features: [
      'GPS Navigation',
      'Heart Rate Monitor',
      '200m Water Resistant',
      'Shock Resistant',
      'Solar Powered',
      'Stopwatch Function',
      'Alarm and Timer',
      'Bluetooth Connectivity'
    ],
    inStock: true,
    stockCount: 12,
    specifications: {
      'Case Diameter': '45mm',
      'Case Material': 'Titanium',
      'Crystal': 'Mineral Glass',
      'Movement': 'Quartz with GPS',
      'Water Resistance': '200m',
      'Strap Material': 'Silicone',
      'Strap Width': '24mm',
      'Battery Life': '6 months'
    }
  },
  '3': {
    id: '3',
    name: 'Classic Elegance',
    description: 'Timeless design that never goes out of style. This classic watch embodies traditional watchmaking excellence with its hand-wound movement and elegant aesthetic.',
    price: 1299.99,
    images: [
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600'
    ],
    brand: 'ClassicTime',
    model: 'CE-150',
    category: 'classic',
    features: [
      'Hand-wound Movement',
      'Genuine Leather Strap',
      'Roman Numerals',
      'Small Seconds Sub-dial',
      'Sapphire Crystal',
      'Stainless Steel Case',
      'Water Resistant to 30m',
      'Limited Edition'
    ],
    inStock: true,
    stockCount: 8,
    specifications: {
      'Case Diameter': '38mm',
      'Case Material': 'Stainless Steel',
      'Crystal': 'Sapphire',
      'Movement': 'Hand-wound Mechanical',
      'Water Resistance': '30m',
      'Strap Material': 'Genuine Leather',
      'Strap Width': '20mm',
      'Power Reserve': '48 hours'
    }
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = mockProducts[params.id as keyof typeof mockProducts]

  if (!product) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetails product={product} />
      <RelatedProducts currentProductId={product.id} category={product.category} />
    </div>
  )
}
