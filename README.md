# Arafat LLC — Luxury Men's Leather Accessories

Premium e-commerce store for men's luxury leather accessories. Handcrafted quality from Wyoming, USA.

**Live site:** [arafatllc.shop](https://arafatllc.shop)

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — fast dev server & build
- **Tailwind CSS v4** — luxury dark leather theme
- **React Router v7** — client-side routing
- **Lucide React** — icons
- **localStorage** — cart & order persistence

## Features

- 17 luxury leather products across 6 categories
- Shopping cart with localStorage persistence
- Checkout with Stripe (card), PayPal, and Apple Pay UI
- Admin panel for order management (`/admin`, password: `arafat2026`)
- Responsive luxury dark leather design
- SEO meta tags & robots.txt
- FAQ page

## Product Categories

| Category | Products |
|----------|----------|
| Shoes | 3 |
| Briefcase / Money Bag | 3 |
| Keychain | 2 |
| Belt | 3 |
| Wrist Watch | 3 |
| Wallet | 3 |

**Total: 17 products** — Prices range from $89 to $599

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
arafatllc/
├── public/
│   ├── products/          # Product SVG images (17 files)
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/        # Header, Footer, Layout, ProductCard, PageHero
│   ├── context/           # CartContext, OrderContext
│   ├── data/              # products.ts (17 products)
│   ├── pages/             # All route pages including FAQ
│   ├── types/             # TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css          # Tailwind theme (Playfair Display + Inter)
├── index.html             # SEO meta tags
├── vercel.json            # SPA rewrites
└── package.json
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/shop` | Shop (with category filters) |
| `/product/:id` | Product Detail |
| `/cart` | Shopping Cart |
| `/checkout` | Checkout |
| `/about` | About |
| `/contact` | Contact |
| `/faq` | FAQ |
| `/shipping` | Shipping Info |
| `/returns` | Returns Policy |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/admin` | Admin Panel |

## Theme Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Dark Leather | `#1a1410` | Backgrounds, headers |
| Cognac | `#8B4513` | Leather accents |
| Bronze | `#B8860B` | Gold accent, CTAs |
| Cream | `#F5F0E8` | Text, light backgrounds |

## Deployment

Deploy to Vercel:

```bash
npm run build
vercel --prod
```

The `vercel.json` includes SPA rewrites for client-side routing.

## Admin Access

Navigate to `/admin` and enter password: `arafat2026`

Orders are stored in browser localStorage under key `arafatllc_orders`.

## License

© 2026 Arafat LLC. All rights reserved.