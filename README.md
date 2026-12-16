# RE:MOVE · SHIFT 01

Private Hebrew RTL storefront preview migrated from mobile concept v55. Tested on Node 24 and npm 11. The repository is self-contained.

## Local development

Run `npm ci`, then `npm run dev`. Open http://127.0.0.1:3000. To preview a production build, run `npm run build` followed by `npm start -- -p 3155`. Stop other instances using the same build directory before switching modes.

## Source layout

- `app/page.jsx` composes the page. The document language, direction and metadata live in `app/layout.jsx`.
- `components/` contains the sections and dialogs. Edit the two purchase panels together in QuickPurchase and ProductPurchase.
- `components/StoreInteractions.jsx` mounts the existing client-side behavior in `lib/store.js`. The script uses DOM events and shared in-memory selections. Keep data-action attributes and element IDs synchronized with the handlers.
- `app/globals.css` contains the responsive styles. Images and MP4s are in `public/media`.

## Before launch

This is a private prototype. The cart is in memory and has no checkout, payment, inventory or Shopify connection. Replace fictional reviews and sample popularity labels. Verify size data, physical product features, prices, trial policy, imagery and product claims before public release. Search indexing is disabled. Use private repository access and restricted hosting for previews.

## Smoke checks

Check the gallery and the review carousel, both purchase panels, mixed sizes, the fitting questionnaire and the floating action. Three pairs should total 399 ILS and reducing the order to two should update the total to 299 ILS. Check the desktop cart and the mobile drawer separately.
