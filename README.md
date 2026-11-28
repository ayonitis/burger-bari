# BurgerBari

BurgerBari is a Next.js restaurant storefront with a categorized menu, a browser-local cart, and a demo checkout.

## Run locally

Use Node.js 20.9 or later.

1. Run `npm ci`.
2. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

The storefront runs without PostgreSQL. Set `DATABASE_URL` in an ignored `.env.local` file to enable the PostgreSQL check at `/api/health`. The endpoint returns HTTP 503 when the URL is unset.

## Verify

Run `npm run lint`, `npm run typecheck`, and `npm run build`.

## Demo content

The checkout simulates an order locally. The business details, social links, prices, delivery fee, and promotions are sample content. Update the menu in `src/data/menu.ts` and business information in `src/data/site.ts`. Food imagery is AI-generated.
