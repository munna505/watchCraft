import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Package, Eye } from 'lucide-react'
import Link from 'next/link'

// Mock orders data - in a real app, this would fetch from the database
const mockOrders = [
  {
    id: 'ord_123456',
    date: '2024-01-15',
    status: 'DELIVERED',
    total: 2499.99,
    items: [
      { name: 'Luxury Masterpiece', quantity: 1, price: 2499.99 }
    ]
  },
  {
    id: 'ord_123457',
    date: '2024-01-10',
    status: 'SHIPPED',
    total: 899.99,
    items: [
      { name: 'Sports Pro', quantity: 1, price: 899.99 }
    ]
  },
  {
    id: 'ord_123458',
    date: '2024-01-05',
    status: 'PROCESSING',
    total: 1299.99,
    items: [
      { name: 'Classic Elegance', quantity: 1, price: 1299.99 }
    ]
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'DELIVERED':
      return 'bg-green-100 text-green-800'
    case 'SHIPPED':
      return 'bg-blue-100 text-blue-800'
    case 'PROCESSING':
      return 'bg-yellow-100 text-yellow-800'
    case 'PENDING':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function OrdersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Orders</h1>
        <p className="text-muted-foreground">
          Track and manage your watch orders
        </p>
      </div>

      {mockOrders.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
            <p className="text-muted-foreground mb-4">
              Start shopping to see your orders here
            </p>
            <Button asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {mockOrders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Placed on {new Date(order.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                    <p className="text-lg font-semibold mt-1">
                      ${order.total.toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <h4 className="font-medium">Items:</h4>
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">${item.price.toLocaleString()}</p>
                    </div>
                  ))}
                  
                  <div className="flex gap-2 pt-4">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/orders/${order.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Link>
                    </Button>
                    {order.status === 'DELIVERED' && (
                      <Button variant="outline" size="sm">
                        Reorder
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
