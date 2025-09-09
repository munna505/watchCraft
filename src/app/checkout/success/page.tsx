'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Package, Truck } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/contexts/cart-context'

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const { clearCart } = useCart()
  const [orderDetails, setOrderDetails] = useState<{
    id: string;
    total: number;
    items: Array<{ name: string; quantity: number; price: number }>;
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (sessionId) {
      // In a real app, you would fetch order details from your database
      // For now, we'll simulate this
      setTimeout(() => {
        setOrderDetails({
          id: sessionId,
          total: 2499.99,
          items: [
            { name: 'Luxury Masterpiece', quantity: 1, price: 2499.99 }
          ]
        })
        setLoading(false)
        clearCart() // Clear cart after successful order
      }, 1000)
    }
  }, [sessionId, clearCart])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Processing your order...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-600">Order Confirmed!</CardTitle>
            <p className="text-muted-foreground">
              Thank you for your purchase. Your order has been successfully placed.
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {orderDetails && (
              <div className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Order Details</h3>
                  <p className="text-sm text-muted-foreground">
                    Order ID: {orderDetails.id}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Total: ${orderDetails.total.toLocaleString()}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">Items Ordered</h3>
                  {orderDetails.items.map((item, index: number) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">${item.price.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="font-semibold">What&apos;s Next?</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 border rounded">
                  <Package className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Order Processing</p>
                    <p className="text-xs text-muted-foreground">
                      We&apos;re preparing your order for shipment
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-sm">Shipping</p>
                    <p className="text-xs text-muted-foreground">
                      You&apos;ll receive tracking information via email
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-4">
                A confirmation email has been sent to your email address with all the details.
              </p>
              
              <div className="flex gap-3">
                <Button asChild className="flex-1">
                  <Link href="/products">Continue Shopping</Link>
                </Button>
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/orders">View Orders</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
