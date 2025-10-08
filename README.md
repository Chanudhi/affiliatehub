# AffiliateHub Pro

A comprehensive affiliate marketing platform built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Landing Page**: Engaging hero section, features grid, blog preview, and featured product showcase
- **Affiliate Module**: Registration form, dashboard with link generation, earnings overview, and stats
- **Blog Module**: Article listing and individual post pages
- **Store Module**: Product display, cart functionality, and checkout process
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Context API**: State management for user, data, and affiliate functionality
- **Mock Data**: JSON-based data layer for posts, products, orders, and affiliates

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── affiliates/      # Affiliate registration and dashboard
│   ├── blog/            # Blog listing and individual posts
│   ├── store/           # Product listings and store pages
│   └── ...              # Other pages
├── components/          # Reusable UI components
├── contexts/            # React context providers
└── data/                # Mock data files
```

## Technologies Used

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Context API** for state management
- **Material Symbols** for icons

## Functionality Overview

### Landing Page
- Hero section with call-to-action buttons
- Features grid highlighting key offerings
- Blog preview section with latest articles
- Featured product showcase

### Affiliate Module
- Registration form with validation
- Dashboard with affiliate link generation
- Earnings overview and performance stats
- Copy-to-clipboard functionality

### Blog Module
- Blog listing page with article previews
- Individual blog post pages
- Navigation between posts

### Store Module
- Product listing and detail pages
- Shopping cart functionality
- Checkout process
- Affiliate referral tracking

## Data Management

All data is stored in the browser's localStorage:
- User and affiliate information
- Shopping cart items
- Order history
- Affiliate referrals

## Customization

### Styling
- Tailwind CSS configuration in `tailwind.config.ts`
- Global styles in `src/app/globals.css`
- Custom color palette defined in CSS variables

### Fonts
- Work Sans font from Google Fonts
- Configured in `src/app/layout.tsx`

## Deployment

Deploy easily to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

Or use the build command for other platforms:
```bash
npm run build
```