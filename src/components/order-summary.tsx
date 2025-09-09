'use client'

import { useCart } from '@/contexts/cart-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'

export function OrderSummary() {
  const { state, getTotalPrice, getTotalItems } = useCart()

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Cart Items */}
        <div className="space-y-3">
          {state.items.map((item) => (
            <div key={item.id} className="flex gap-3">
              <div className="relative w-16 h-16 flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover rounded"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                <p className="text-xs text-muted-foreground">{item.brand}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm">Qty: {item.quantity}</span>
                  <span className="text-sm font-semibold">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Pricing Breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal ({getTotalItems()} items)</span>
            <span>${getTotalPrice().toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Tax</span>
            <span>Calculated at checkout</span>
          </div>
        </div>

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>${getTotalPrice().toLocaleString()}</span>
        </div>

        {/* Security Badges */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <span>🔒</span>
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-1">
              <span>🛡️</span>
              <span>Stripe Protected</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
