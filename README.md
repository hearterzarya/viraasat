# Viraasat Jalebi Ghar

A complete, production-ready full-stack website for "Viraasat Jalebi Ghar" - a heritage sweet shop. Built with Next.js 14, TypeScript, Prisma, PostgreSQL, and NextAuth.

## Features

### Public Pages
- **Homepage**: Hero section, our story, signature jalebi features, process, testimonials, location
- **Menu**: Browse products by category with pricing and availability
- **About**: Heritage story and values
- **Gallery**: Image gallery showcasing the shop
- **Reviews**: Customer testimonials with rating system
- **Contact**: Contact form and store information

### Admin Panel
- **Dashboard**: Overview of products, orders, testimonials, and leads
- **Products**: Full CRUD operations for menu items
- **Categories**: Manage product categories
- **Gallery**: Upload and manage gallery images
- **Testimonials**: Approve and feature customer reviews
- **Orders**: Manage order requests and update status
- **Settings**: Configure store information, contact details, and timings

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: PostgreSQL (Neon/Supabase compatible)
- **ORM**: Prisma
- **Authentication**: NextAuth.js (Credentials provider)
- **Validation**: Zod
- **UI Components**: Radix UI primitives

## Design System

### Colors
- Primary Jalebi Orange: `#F47C20`
- Deep Maroon: `#6A1B1A`
- Warm Cream: `#FFF3E0`
- Gold Accent: `#C9A227`
- Text Charcoal: `#2E2E2E`

### Typography
- Headings: Playfair Display (serif)
- Body: Poppins (sans-serif)

## Setup Instructions

### Prerequisites
- Node.js 18+ and pnpm installed
- PostgreSQL database (local or cloud like Neon/Supabase)

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/viraasat?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"
```

**Important**: Generate a secure `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

### 3. Database Setup

```bash
# Generate Prisma Client
pnpm prisma generate

# Push schema to database
pnpm db:push

# Seed database with sample data
pnpm db:seed
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Admin Access

After seeding, login with:
- **Email**: `admin@viraasat.com`
- **Password**: `admin123`

**⚠️ Change the admin password immediately in production!**

## Project Structure

```
viraasat/
├── app/                    # Next.js App Router pages
│   ├── admin/              # Admin panel pages
│   ├── api/                # API routes
│   └── [pages]/           # Public pages
├── components/            # React components
│   ├── admin/             # Admin-specific components
│   ├── home/              # Homepage sections
│   └── ui/                # Reusable UI components
├── lib/                   # Utility functions
│   ├── auth.ts            # NextAuth configuration
│   ├── prisma.ts          # Prisma client
│   └── utils.ts           # Helper functions
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed script
└── public/                # Static assets
```

## Database Models

- **User**: Admin users
- **Category**: Product categories
- **Product**: Menu items
- **GalleryImage**: Gallery images
- **Testimonial**: Customer reviews
- **OrderRequest**: Order requests from customers
- **Lead**: Contact form submissions
- **StoreSettings**: Store configuration

## API Routes

### Public
- `POST /api/contact` - Submit contact form
- `POST /api/reviews` - Submit testimonial
- `POST /api/orders` - Submit order request

### Admin (Protected)
- `GET/POST /api/admin/products` - Products CRUD
- `GET/POST /api/admin/categories` - Categories CRUD
- `POST /api/admin/gallery` - Gallery images
- `PUT/DELETE /api/admin/testimonials/[id]` - Manage testimonials
- `PUT /api/admin/orders/[id]` - Update order status
- `PUT /api/admin/settings/[id]` - Update store settings

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_URL` (your Vercel domain)
   - `NEXTAUTH_SECRET`
4. Deploy

### 3. Database Setup on Vercel

For production, use a managed PostgreSQL service:
- **Neon**: [neon.tech](https://neon.tech)
- **Supabase**: [supabase.com](https://supabase.com)

Update `DATABASE_URL` in Vercel environment variables.

### 4. Run Migrations

After deployment, run migrations:

```bash
# Via Vercel CLI or dashboard
pnpm db:push
pnpm db:seed
```

## Development Commands

```bash
# Development
pnpm dev

# Build
pnpm build

# Start production server
pnpm start

# Database
pnpm db:push          # Push schema changes
pnpm db:migrate       # Create migration
pnpm db:studio        # Open Prisma Studio
pnpm db:seed          # Seed database
```

## Customization

### Adding Images

1. Place images in `public/images/`
2. Update product/category image URLs in admin panel
3. For hero image, add `public/images/hero.jpg`

### Styling

- Colors: `tailwind.config.ts`
- Global styles: `app/globals.css`
- Component styles: Individual component files

### Content

- Edit homepage sections in `components/home/`
- Update about page in `app/about/page.tsx`
- Manage content via admin panel

## Security Notes

- Change default admin credentials in production
- Use strong `NEXTAUTH_SECRET`
- Enable HTTPS in production
- Regularly update dependencies
- Use environment variables for sensitive data

## Support

For issues or questions, please check:
- Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Prisma docs: [prisma.io/docs](https://www.prisma.io/docs)
- TailwindCSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)

## License

This project is proprietary software for Viraasat Jalebi Ghar.

---

Built with ❤️ for preserving heritage traditions
