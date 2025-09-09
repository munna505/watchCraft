import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { headers } from 'next/headers'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const headersList = await headers()
  const signature = headersList.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 })
  }

  let event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object
        
        // Create order in database
        const customerInfo = JSON.parse(session.metadata?.customerInfo || '{}')
        const items = JSON.parse(session.metadata?.items || '[]')
        
        // For now, we'll create a mock user. In a real app, you'd handle user authentication
        const user = await prisma.user.upsert({
          where: { email: customerInfo.email },
          update: {},
          create: {
            email: customerInfo.email,
            name: `${customerInfo.firstName} ${customerInfo.lastName}`,
          },
        })

        // Create order
        const order = await prisma.order.create({
          data: {
            userId: user.id,
            stripePaymentId: session.id,
            status: 'PROCESSING',
            total: session.amount_total! / 100, // Convert from cents
            shippingAddress: {
              name: `${customerInfo.firstName} ${customerInfo.lastName}`,
              address: customerInfo.address,
              city: customerInfo.city,
              state: customerInfo.state,
              zipCode: customerInfo.zipCode,
              country: customerInfo.country,
            },
            billingAddress: {
              name: `${customerInfo.firstName} ${customerInfo.lastName}`,
              address: customerInfo.address,
              city: customerInfo.city,
              state: customerInfo.state,
              zipCode: customerInfo.zipCode,
              country: customerInfo.country,
            },
            items: {
              create: items.map((item: { id: string; quantity: number; price: number }) => ({
                productId: item.id,
                quantity: item.quantity,
                price: item.price,
              })),
            },
          },
        })

        console.log('Order created:', order.id)
        break
      }
      
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object
        console.log('Payment succeeded:', paymentIntent.id)
        break
      }
      
      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook handler error:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}
