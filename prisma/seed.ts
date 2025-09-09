import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create sample products
  const products = [
    {
      name: 'Luxury Masterpiece',
      description: 'An exquisite timepiece that combines traditional craftsmanship with modern innovation. This luxury watch features a Swiss-made movement, sapphire crystal, and premium materials that ensure both beauty and durability.',
      price: 2499.99,
      images: ['/api/placeholder/600/600'],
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
      stockCount: 5
    },
    {
      name: 'Sports Pro',
      description: 'Built for adventure with advanced features and rugged durability. This sports watch is designed for athletes and outdoor enthusiasts who demand precision and reliability in any environment.',
      price: 899.99,
      images: ['/api/placeholder/600/600'],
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
      stockCount: 12
    },
    {
      name: 'Classic Elegance',
      description: 'Timeless design that never goes out of style. This classic watch embodies traditional watchmaking excellence with its hand-wound movement and elegant aesthetic.',
      price: 1299.99,
      images: ['/api/placeholder/600/600'],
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
      stockCount: 8
    },
    {
      name: 'Modern Minimalist',
      description: 'Clean lines and contemporary design for the modern professional. This watch combines minimalist aesthetics with reliable functionality.',
      price: 699.99,
      images: ['/api/placeholder/600/600'],
      brand: 'ModernTime',
      model: 'MM-100',
      category: 'classic',
      features: [
        'Quartz Movement',
        'Stainless Steel',
        'Minimalist Design',
        'Water Resistant to 30m',
        'Leather Strap',
        'Date Window',
        'Scratch Resistant Crystal'
      ],
      inStock: true,
      stockCount: 15
    },
    {
      name: 'Diving Champion',
      description: 'Professional diving watch with exceptional water resistance and robust construction. Built for underwater adventures.',
      price: 1599.99,
      images: ['/api/placeholder/600/600'],
      brand: 'AquaPro',
      model: 'DC-300',
      category: 'sports',
      features: [
        '300m Water Resistant',
        'Rotating Bezel',
        'Luminous Hands',
        'Titanium Case',
        'Silicone Strap',
        'Automatic Movement',
        'Unidirectional Rotating Bezel',
        'Screw-down Crown'
      ],
      inStock: true,
      stockCount: 6
    },
    {
      name: 'Royal Heritage',
      description: 'A masterpiece of horological art with intricate complications and luxurious materials. The pinnacle of watchmaking excellence.',
      price: 4999.99,
      images: ['/api/placeholder/600/600'],
      brand: 'RoyalTime',
      model: 'RH-500',
      category: 'luxury',
      features: [
        'Tourbillon Movement',
        '18k Gold Case',
        'Hand-engraved Dial',
        'Alligator Leather Strap',
        'Sapphire Crystal',
        'Power Reserve Indicator',
        'Limited Edition of 50',
        '5-Year Warranty'
      ],
      inStock: true,
      stockCount: 2
    }
  ]

  for (const product of products) {
    await prisma.product.create({
      data: product
    })
  }

  console.log('✅ Database seeded successfully!')
  console.log(`📦 Created ${products.length} products`)
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
