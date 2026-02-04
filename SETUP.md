# Quick Setup Guide

## 1. Install Dependencies

```bash
pnpm install
```

## 2. Set Up Environment Variables

Copy `.env.example` to `.env` and fill in:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/viraasat?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
```

## 3. Set Up Database

```bash
# Generate Prisma Client
pnpm prisma generate

# Push schema to database
pnpm db:push

# Seed with sample data
pnpm db:seed
```

## 4. Run Development Server

```bash
pnpm dev
```

Visit: http://localhost:3000

## 5. Admin Login

- URL: http://localhost:3000/admin/login
- Email: `admin@viraasat.com`
- Password: `admin123`

**⚠️ Change password in production!**

## Project Structure

```
viraasat/
├── app/
│   ├── admin/              # Admin panel
│   │   ├── login/          # Admin login page
│   │   ├── products/       # Products CRUD
│   │   ├── categories/    # Categories CRUD
│   │   ├── gallery/       # Gallery management
│   │   ├── testimonials/  # Testimonials approval
│   │   ├── orders/        # Order management
│   │   └── settings/      # Store settings
│   ├── api/
│   │   ├── auth/          # NextAuth routes
│   │   ├── contact/       # Contact form API
│   │   ├── reviews/       # Review submission API
│   │   ├── orders/        # Order request API
│   │   └── admin/         # Admin API routes
│   ├── menu/              # Menu page
│   ├── about/             # About page
│   ├── gallery/           # Gallery page
│   ├── reviews/           # Reviews page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/
│   ├── admin/             # Admin components
│   ├── home/              # Homepage sections
│   ├── contact/           # Contact forms
│   ├── reviews/           # Review components
│   ├── ui/                # Reusable UI components
│   ├── navbar.tsx         # Navigation
│   └── footer.tsx         # Footer
├── lib/
│   ├── auth.ts            # NextAuth config
│   ├── auth-helpers.ts    # Auth utilities
│   ├── prisma.ts          # Prisma client
│   └── utils.ts           # Utility functions
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed script
├── public/                # Static assets
├── types/                 # TypeScript types
└── package.json
```

## Key Features Implemented

✅ Complete public website with heritage design
✅ Full admin panel with authentication
✅ Products & Categories CRUD
✅ Gallery management
✅ Testimonials approval system
✅ Order request management
✅ Store settings configuration
✅ Contact form & lead tracking
✅ Responsive design
✅ Real database integration
✅ Form validation with Zod
✅ Toast notifications

## Next Steps

1. Add your hero image to `public/images/hero.jpg`
2. Update store settings in admin panel
3. Add your products and categories
4. Upload gallery images
5. Customize content as needed

## Deployment

See README.md for Vercel deployment instructions.
