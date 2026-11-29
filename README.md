# STOUT — Collection 001

A single-page storefront prototype for the first STOUT product: the navy longsleeve.

## Preview

Open `index.html` in a current browser while connected to the internet. The page loads the interactive GLB through Google's `<model-viewer>` component and the hosted Tripo model URL. The original front and back product photos are embedded in the HTML and remain available through the Front / Back view buttons.

## Included

- Responsive STOUT storefront with forest-green / warm off-white styling
- Interactive 3D garment viewer with auto-rotation, drag rotation and zoom
- Front and back photo fallback views
- Size selection, sample inventory, shopping bag, quantity controls and subtotal
- About section and mobile layout

## Prototype notes

- The displayed €59.95 price and stock counts are placeholders for review.
- The shopping bag works in the browser session, but checkout, payments, order storage, shipping, and real inventory are not connected.
- The GLB is currently loaded from its Higgsfield-hosted result URL rather than stored in this repository. The 3D view therefore requires that hosted asset to remain publicly accessible.
- The 3D component loads from jsDelivr, so an internet connection is required.
