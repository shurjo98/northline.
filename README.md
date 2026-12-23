# Northline Studio — portfolio starter

A React portfolio site for a small software studio, with three interactive business-workflow demos. The design direction is restrained and typographic: near-monochrome surfaces, one blue site accent, generous space and subtle motion.

## Requirements

- Node.js `20.19+` or `22.12+`
- npm `10+`

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The static production output is written to `dist/`.

## Deploy to Vercel

Import this folder as a project in Vercel. The included `vercel.json` rewrites app routes to `index.html`, so direct visits to `/products/commerce`, `/products/after-sales`, `/products/documents`, `/studio` and `/contact` resolve correctly.

Build command: `npm run build`  
Output directory: `dist`

## Studio details to update before launch

Edit `src/data/site.js` and add the Upwork, Fiverr and LinkedIn links when the profiles exist. Empty links are hidden across the site. The current name, `Northline Studio`, is a placeholder identity and can be changed in `site.js`, the page metadata in `index.html` and the wordmark in `Header.jsx` / `Footer.jsx`.

## Routes

- `/` — home narrative and three interactive business-workflow previews
- `/products/commerce` — social distribution, commerce analytics and order dashboard
- `/products/after-sales` — sale-linked product support, warranty and maintenance app
- `/products/documents` — indexed company knowledge, onboarding and historical sales/warranty lookup
- `/studio` — studio story and principles
- `/contact` — email, plus any profile links set in `site.js`
- `/privacy` — privacy policy (copy in `src/data/legal.js`)
- `/terms` — terms of use (copy in `src/data/legal.js`)

## Demo behavior

### Headless Commerce

- Switch between Overview, Social publishing and Orders.
- Compose one product post and select connected Instagram, Facebook, TikTok and LinkedIn business accounts.
- Publishing simulates a staggered delivery status for each selected channel.
- The overview displays sample revenue, order, conversion and average-order metrics, revenue trend, channel contribution and recent orders.
- Order filters work against the included fictional order sample.
- Social publishing and analytics are simulated; no social network, storefront or payment API is connected.

### AI After-Sales Support

- A fictional Aroma C2 coffee machine sale is registered to Meridian Café Ltd.
- The customer view shows the invoice, order, machine serial number, delivery date and active warranty period.
- A maintenance checklist can be ticked off in the browser.
- Suggested questions and free-text input return fixed product-guide answers with source labels and step-by-step troubleshooting.
- Human escalation creates a simulated service-request confirmation.
- No real AI, CRM, warranty service or ticket backend is connected.

### AI Document Assistant

- The sample company knowledge base includes onboarding, sales, warranty, service and product records.
- The workspace shows indexed-source status and lets users filter/search the sample file library.
- Suggested questions and free-text input retrieve prepared answers about onboarding, historic sales, serial numbers, warranty and service history.
- Every prepared answer links to a source record and highlights its supporting passage.
- The `248 documents indexed` figure is illustrative; only the five representative fictional sample records are present in this frontend demo. No documents are uploaded, parsed, trained on or sent to an AI service.

## Where to extend

- Demo UI and mock logic: `src/demos/`
- Product and case-study copy: `src/data/products.js`
- Site identity and external links: `src/data/site.js`
- Shared layout: `src/components/`
- Pages: `src/pages/`
- Styling: `src/index.css`
- Minimal client-side routing: `src/lib/router.jsx`

Demo logic is isolated from the site shell. Replace the mock data and local state handlers with authenticated API services when real integrations are ready.
