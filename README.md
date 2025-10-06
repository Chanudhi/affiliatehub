# AffiliateHub Pro

AffiliateHub Pro is a complete affiliate marketing platform built with Next.js, Tailwind CSS, and React Context API. This application provides a full-featured frontend for managing affiliates, tracking referrals, and processing orders.

## Features

- Affiliate registration and dashboard
- Referral link generation and tracking
- Product catalog and shopping cart
- Order processing with affiliate commission calculation
- Admin order management
- Blog with dynamic content
- Responsive design with Tailwind CSS

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── affiliates/      # Affiliate registration and dashboard
│   ├── admin/           # Admin order management
│   ├── blog/            # Blog pages
│   ├── products/        # Product pages
│   ├── cart/            # Shopping cart
│   ├── checkout/        # Checkout process
│   └── ...              # Other pages
├── components/          # Reusable UI components
├── contexts/            # React Context providers
└── ...
```

## Mock Data and Persistence

This application uses localStorage as a mock database for demonstration purposes. All data is stored in the browser's localStorage with the following keys:

- `affiliates` - Array of affiliate profiles
- `currentAffiliate` - Currently logged in affiliate
- `affiliate_ref` - Current referral ID with expiration
- `orders` - Array of orders
- `cart` - Current shopping cart items
- `affiliateClicks` - Affiliate click tracking data

## Replacing Mock Persistence with Real API Endpoints

To connect this frontend to a real backend, you'll need to replace the localStorage operations with actual API calls. Here are the key areas that need modification:

### 1. Affiliate Context (`contexts/AffiliateContext.tsx`)

Replace the mock functions with real API calls:

```typescript
// Before (mock)
const registerAffiliate = async (affiliateData) => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  // ... localStorage operations
};

// After (real API)
const registerAffiliate = async (affiliateData) => {
  const response = await fetch('/api/affiliates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(affiliateData)
  });
  
  if (!response.ok) {
    throw new Error('Failed to register affiliate');
  }
  
  return response.json();
};
```

### 2. Data Context (`contexts/DataContext.tsx`)

Replace the mock data operations:

```typescript
// Before (mock)
const createOrder = (orderData) => {
  const newOrder = {
    ...orderData,
    id: `ORD${Date.now()}`,
    orderDate: new Date()
  };
  setOrders(prev => [...prev, newOrder]);
  return newOrder;
};

// After (real API)
const createOrder = async (orderData) => {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  });
  
  if (!response.ok) {
    throw new Error('Failed to create order');
  }
  
  const newOrder = await response.json();
  setOrders(prev => [...prev, newOrder]);
  return newOrder;
};
```

### 3. User Context (`contexts/UserContext.tsx`)

Replace authentication functions:

```typescript
// Before (mock)
const login = async (email, password) => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  // ... validation logic
};

// After (real API)
const login = async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  if (!response.ok) {
    throw new Error('Invalid credentials');
  }
  
  const userData = await response.json();
  localStorage.setItem('user', JSON.stringify(userData));
  setUser(userData);
  return true;
};
```

## API Endpoints Needed

To fully replace the mock functionality, you'll need to implement the following API endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Affiliates
- `POST /api/affiliates` - Create new affiliate
- `GET /api/affiliates/:id` - Get affiliate by ID
- `PUT /api/affiliates/:id` - Update affiliate
- `GET /api/affiliates/:id/stats` - Get affiliate statistics

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product by ID

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - List all orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status

### Blog Posts
- `GET /api/blog` - List all blog posts
- `GET /api/blog/:slug` - Get blog post by slug
- `POST /api/blog` - Create new blog post
- `PUT /api/blog/:id` - Update blog post

## Commission Model

The application uses a default 10% commission rate for affiliates. This is configurable in the data context:

```typescript
const commissionRate = 0.10; // 10% commission
const commission = orderData.total * commissionRate;
```

To make this configurable, you could create a settings endpoint:

- `GET /api/settings` - Get application settings including commission rate

## Attribution Window

Referral tracking uses a default 30-day attribution window. This is implemented in the affiliate context:

```typescript
const attributionWindow = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds
```

This could also be made configurable via the settings API.

## Charts and Analytics

The dashboard includes placeholders for charts. To implement real charts:

1. Install a charting library:
   ```bash
   npm install chart.js react-chartjs-2
   # or
   npm install recharts
   ```

2. Replace the placeholder components in the dashboard with actual chart components.

## Deployment

To deploy this application:

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

Or deploy to platforms like Vercel, Netlify, or any Node.js hosting provider.

## Development

To run the development server:

```bash
npm run dev
```

The application will be available at http://localhost:3000.