# KASUWA

**Your market. Your people.** A Nigerian marketplace and seller business-management platform.

## Milestone 1 — storefront foundation
Responsive Next.js storefront prototype with category navigation, client-side search and filtering, sample product cards, saved-item interactions and seller early-access CTA.

**Important:** products, shops, ratings and prices are illustrative demo data. The prototype does not accept live orders or payments.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Supabase packages included for the next backend milestone

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Next milestones
1. Supabase Auth and PostgreSQL with Row Level Security.
2. Seller onboarding, shops and product management.
3. Server-validated carts and seller-split orders.
4. Admin moderation and manual delivery coordination.
5. Licensed payment integration after compliance and operations are ready.

Never commit secrets or expose a Supabase service-role key in browser code. Do not claim escrow, live payments or nationwide delivery coverage until operationally verified.
