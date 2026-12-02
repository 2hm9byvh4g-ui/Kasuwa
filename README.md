# KASUWA

**Your market. Your people.** A Nigerian marketplace and seller business-management platform.

## Current development status

### Completed
- Responsive marketplace storefront prototype with category navigation, client-side search and sample listings.
- Supabase PostgreSQL foundation with profiles, user roles, shops, categories, products, product images, inventory and stock movement tables.
- Row Level Security policies for buyer profiles, seller-owned shops, products and inventory.
- Automatic buyer profile and buyer role creation after Supabase Auth registration.
- Supabase browser and server clients with session refresh middleware.
- Email/password registration, sign-in, email confirmation callback and protected account page.
- Seller onboarding form that creates a pending shop profile for the signed-in user.
- Homepage account and seller navigation connected to the authentication and onboarding routes.
- Supabase security/performance review; corrected overlapping product-image access policies.

### Not yet available
- Product upload and product image storage interface.
- Live cart, checkout, orders or payments.
- Courier dispatch and tracking.
- Publicly approved seller verification workflow.
- Production deployment and end-to-end testing.

**Important:** products, shops, ratings and prices currently shown on the homepage are illustrative demo data. The site does not accept live orders or payments.

## Stack
- Next.js 15 App Router + TypeScript
- Tailwind CSS v4
- Supabase Auth + PostgreSQL + Row Level Security
- GitHub repository: https://github.com/2hm9byvh4g-ui/Kasuwa

## Environment variables

Create `.env.local` in the project root using `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://aiqywpnomqckfzselgsh.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Get the publishable key from the Supabase project API Keys page. It is designed for browser use with RLS enabled. Never use or expose the service-role key in browser code, GitHub commits, or public configuration.

## Supabase Auth setup

In the Supabase dashboard for the KASUWA project:
1. Open Authentication → URL Configuration.
2. Set the Site URL to your actual deployed website URL when deployment is ready.
3. Add these Redirect URLs:
   - `http://localhost:3000/auth/callback`
   - Your deployed URL followed by `/auth/callback` (add it after choosing a hosting domain).
4. Email confirmation must be enabled if you want users to confirm their email addresses.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
``
Open http://localhost:3000.

## Security notes
- User roles cannot be self-assigned through the public API.
- New shops are created with pending status and are not publicly visible until approved.
- Never commit secrets or expose a Supabase service-role key in browser code.
- Do not claim escrow, live payments or nationwide delivery coverage until operationally verified.

## Next milestones
1. Product upload and image storage, seller inventory and seller dashboard.
2. Admin review and shop activation workflow.
3. Server-validated carts and seller-split orders.
4. Manual delivery coordination and tracking.
5. Licensed payment integration after compliance and operations are ready.
