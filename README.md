# Horeb Seventh-Day Church Website

Production-ready church website built with Next.js 16, TypeScript, Tailwind CSS, PostgreSQL (Neon), Prisma, NextAuth v5, Stripe, and Cloudinary.

## Prerequisites

- Node.js 22+ (use `nvm use` to auto-select)
- PostgreSQL database (recommended: [Neon](https://neon.tech))
- [Cloudinary](https://cloudinary.com) account
- [Stripe](https://stripe.com) account

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in all values in `.env.local`. See `.env.example` for documentation on each variable.

### 3. Set up the database

```bash
# Push the Prisma schema to your Neon database
npx prisma db push

# Generate the Prisma client
npx prisma generate
```

### 4. Seed the admin user

```bash
SEED_ADMIN_EMAIL=admin@horebsdc.org SEED_ADMIN_PASSWORD=your-secure-password npx ts-node scripts/seed-admin.ts
```

This creates the first admin user and seeds default site content (hero text, about page, service times, etc.).

### 5. Run the development server

```bash
npm run dev
```

Visit http://localhost:3000

## Stripe Configuration

### Test Mode

1. Go to Stripe Dashboard > Developers > API keys
2. Copy `Publishable key` (pk_test_...) to `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
3. Copy `Secret key` (sk_test_...) to `STRIPE_SECRET_KEY`

### Webhook Setup

For local development:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret (whsec_...) to `STRIPE_WEBHOOK_SECRET`.

For production:
1. Go to Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://your-domain.com/api/webhooks/stripe`
3. Select event: `checkout.session.completed`
4. Copy the signing secret to `STRIPE_WEBHOOK_SECRET`

## Cloudinary Configuration

1. Sign up at cloudinary.com
2. Go to Settings > Account to find your cloud name
3. Go to Settings > API Keys for your API key and secret
4. Set all three values in your `.env.local`

## Neon Database Configuration

1. Create a project at neon.tech
2. Copy the pooled connection string
3. Ensure `?sslmode=require` is appended
4. Set as `DATABASE_URL` in `.env.local`

## Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add all environment variables from `.env.example`
4. Set `NEXTAUTH_URL` to your Vercel deployment URL
5. Deploy

## Project Structure

```
app/
  (public)/          Public-facing pages (home, about, events, media, donate)
  admin/             Admin dashboard (events, media, donations, content)
  api/               API routes (auth, events, media, donations, webhooks)
components/
  public/            Public UI components (Navbar, Footer, EventCard, etc.)
  admin/             Admin UI components (MediaUploader, ContentEditor, etc.)
  shared/            Shared components (Button, Input, Badge, Spinner, etc.)
lib/                 Configuration (db, stripe, cloudinary, validations)
services/            Business logic / data access layer
prisma/              Database schema
scripts/             Seed scripts
types/               TypeScript type definitions
```

## Admin Access

Navigate to `/admin/login` and sign in with the credentials you used during seeding.

Admin capabilities:
- Dashboard overview (events, media, donations stats)
- Create/edit/delete events with media attachments
- Upload and manage photos and videos via Cloudinary
- View donation records and summaries
- Edit all homepage and about page content
