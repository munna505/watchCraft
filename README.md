# WatchCraft - Premium Watch E-commerce

A modern, full-stack e-commerce website for selling premium watches built with Next.js, PostgreSQL, and Stripe.

## Features

- 🛍️ **Product Catalog** - Browse watches with filtering and search
- 🛒 **Shopping Cart** - Add/remove items with real-time updates
- 💳 **Stripe Integration** - Secure payment processing
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Built with shadcn/ui components
- 🔍 **Search & Filters** - Find watches by category, brand, price
- 📦 **Order Management** - Track orders and view history

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Payments**: Stripe
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Stripe account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mynext-commerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/watchcommerce?schema=public"

   # Stripe
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

   # Next.js
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret_here
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Stripe Setup

1. **Create a Stripe account** at [stripe.com](https://stripe.com)

2. **Get your API keys** from the Stripe Dashboard

3. **Set up webhooks**:
   - Go to Stripe Dashboard > Webhooks
   - Add endpoint: `http://localhost:3000/api/webhooks/stripe`
   - Select events: `checkout.session.completed`, `payment_intent.succeeded`
   - Copy the webhook secret to your `.env` file

## Database Schema

The application uses the following main models:

- **Product**: Watch information, pricing, images
- **User**: Customer information
- **Cart/CartItem**: Shopping cart functionality
- **Order/OrderItem**: Order management
- **OrderStatus**: Order tracking

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   ├── checkout/          # Checkout pages
│   ├── products/          # Product pages
│   └── orders/            # Order management
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── ...               # Custom components
├── contexts/             # React contexts
├── lib/                  # Utilities and configurations
└── prisma/               # Database schema
```

## Key Features Explained

### Shopping Cart
- Context-based state management
- Persistent cart across page refreshes
- Real-time item count in navigation

### Product Catalog
- Server-side filtering and search
- Category-based navigation
- Responsive grid layout

### Checkout Flow
- Stripe Checkout integration
- Secure payment processing
- Order confirmation and tracking

### Responsive Design
- Mobile-first approach
- Tailwind CSS for styling
- shadcn/ui component library

## Deployment

### Vercel (Recommended)

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Add environment variables**
4. **Deploy**

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@watchcraft.com or create an issue in the repository.