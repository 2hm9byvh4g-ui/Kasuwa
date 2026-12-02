# KASUWA

**Your market. Your people.** A Nigerian marketplace and seller business-management platform.

## Current development status

KASUWA is an active prototype. The codebase includes the following workflows:

### Implemented in code
- Mobile-responsive marketplace storefront with sample listings and category filtering.
- Supabase Auth registration, login, email callback and protected account page.
- Buyer profiles and role-based access foundation.
- Seller onboarding with pending shop applications.
- Seller dashboard, product draft creation, product catalogue and inventory foundation.
- Admin shop approval and product moderation screens.
- Admin account permissions for seller and courier roles.
- Seller order management and delivery request workflow.
- Admin courier assignment and courier delivery-status dashboard.
- Buyer order history, delivery tracking and delivery event history.
- Buyer dispute reporting and admin dispute review.
- Supabase Row Level Security policies for core tables and dispute access.
- Automated GitHub Actions checks for TypeScript, ESLint and Next.js production build.

### Still required before a public launch
- Run and resolve the first CI checks; a committed workflow is not proof that the build passes.
- Complete an end-to-end test using separate buyer, seller, admin and courier accounts.
- Verify every database policy and server-side action, including role changes and shop/product approval.
- Complete product image upload/storage testing and failure cleanup.
- Implement and test a real payment-provider integration before accepting online payments.
- Connect real delivery partners and verify their operating areas, fees and service terms.
- Add operational monitoring, backups, support processes, privacy notices, terms and refund policies.
- Confirm hosting and Supabase free-tier limits and commercial-use terms before relying on them.

**Important:** Sample homepage products and prices are illustrative. A successful code build does not mean payments, courier services or real marketplace fulfilment are live. Do not collect customer payments until payment and order workflows have been tested and approved for launch.

## Technology
- Next.js 15 App Router + TypeScript
- React 19
- Tailwind CSS v4
- Supabase Auth, PostgreSQL, Storage and Row Level Security
- GitHub Actions for automated checks

## Repository
https://github.com/2hm9byvh4g-ui/Kasuwa

## Environment variables

Create `.env.local` in the project root using `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://aiqywpnomqckfzselgsh.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Get the publishable key from the Supabase project API Keys page. It is designed for browser use with RLS enabled. Never use or expose the service-role key in browser code, GitHub commits, or public configuration.

## Supabase Auth setup

In Supabase Authentication → URL Configuration:
1. Set the Site URL to the actual deployed website URL after hosting is configured.
2. Add `http://localhost:3000/auth/callback` for local development.
3. Add the deployed website URL followed by `/auth/callback` after choosing a domain.
4. Confirm email templates and confirmation settings before inviting real users.

## Local development

Install Node.js 22 or later, then:

```bash
npm install
npm run lint
npx tsc --noEmit
npm run build
npm run dev
```

Set the two Supabase environment variables before using authenticated pages. The GitHub Actions build uses placeholder public Supabase values only to compile the application; it does not connect to a real project or perform integration tests.

## Security principles
- Keep the Supabase service-role key out of the browser and Git repository.
- Enforce authorization in server actions and database Row Level Security.
- Do not let users grant themselves admin, seller or courier permissions.
- Keep payment processing server-side and verify provider webhooks.
- Validate all prices, quantities, ownership and state transitions on the server.

## Product status

KASUWA is not yet a live nationwide marketplace. Seller and courier workflows are prototypes until tested with real approved accounts and real operating partners. Nationwide availability is the ambition, not a claim that delivery is currently available everywhere.
