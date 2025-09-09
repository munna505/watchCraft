'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

export function ProductFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'default',
  })

  const categories = [
    { value: 'luxury', label: 'Luxury' },
    { value: 'sports', label: 'Sports' },
    { value: 'classic', label: 'Classic' },
  ]

  const brands = [
    { value: 'LuxuryBrand', label: 'Luxury Brand' },
    { value: 'SportsWatch', label: 'Sports Watch' },
    { value: 'ClassicTime', label: 'Classic Time' },
    { value: 'ModernTime', label: 'Modern Time' },
    { value: 'AquaPro', label: 'Aqua Pro' },
    { value: 'RoyalTime', label: 'Royal Time' },
  ]

  const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'name', label: 'Name: A to Z' },
  ]

  const updateFilters = (newFilters: Partial<typeof filters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    
    const params = new URLSearchParams()
    
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (value && value !== 'default') {
        params.set(key, value)
      }
    })

    // Preserve search query if it exists
    const search = searchParams.get('search')
    if (search) {
      params.set('search', search)
    }

    router.push(`/products?${params.toString()}`)
  }

  const clearFilters = () => {
    setFilters({
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      sort: 'default',
    })
    
    const params = new URLSearchParams()
    const search = searchParams.get('search')
    if (search) {
      params.set('search', search)
    }
    
    router.push(`/products?${params.toString()}`)
  }

  const hasActiveFilters = Object.values(filters).some(value => value !== '')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Sort */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Sort By</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Select value={filters.sort} onValueChange={(value) => updateFilters({ sort: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Category */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Category</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-2">
          {categories.map((category) => (
            <div key={category.value} className="flex items-center space-x-2">
              <input
                type="radio"
                id={`category-${category.value}`}
                name="category"
                value={category.value}
                checked={filters.category === category.value}
                onChange={(e) => updateFilters({ category: e.target.value })}
                className="rounded border-gray-300"
              />
              <Label htmlFor={`category-${category.value}`} className="text-sm">
                {category.label}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Brand */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Brand</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-2">
          {brands.map((brand) => (
            <div key={brand.value} className="flex items-center space-x-2">
              <input
                type="radio"
                id={`brand-${brand.value}`}
                name="brand"
                value={brand.value}
                checked={filters.brand === brand.value}
                onChange={(e) => updateFilters({ brand: e.target.value })}
                className="rounded border-gray-300"
              />
              <Label htmlFor={`brand-${brand.value}`} className="text-sm">
                {brand.label}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="minPrice" className="text-xs text-muted-foreground">
                Min Price
              </Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="0"
                value={filters.minPrice}
                onChange={(e) => updateFilters({ minPrice: e.target.value })}
                className="h-8"
              />
            </div>
            <div>
              <Label htmlFor="maxPrice" className="text-xs text-muted-foreground">
                Max Price
              </Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="10000"
                value={filters.maxPrice}
                onChange={(e) => updateFilters({ maxPrice: e.target.value })}
                className="h-8"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Filters */}
      {hasActiveFilters && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Active Filters</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {filters.category && (
                <Badge variant="secondary" className="text-xs">
                  Category: {categories.find(c => c.value === filters.category)?.label}
                  <button
                    onClick={() => updateFilters({ category: '' })}
                    className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.brand && (
                <Badge variant="secondary" className="text-xs">
                  Brand: {brands.find(b => b.value === filters.brand)?.label}
                  <button
                    onClick={() => updateFilters({ brand: '' })}
                    className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.minPrice && (
                <Badge variant="secondary" className="text-xs">
                  Min: ${filters.minPrice}
                  <button
                    onClick={() => updateFilters({ minPrice: '' })}
                    className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.maxPrice && (
                <Badge variant="secondary" className="text-xs">
                  Max: ${filters.maxPrice}
                  <button
                    onClick={() => updateFilters({ maxPrice: '' })}
                    className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
