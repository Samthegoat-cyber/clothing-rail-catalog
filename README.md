# STOUT Collection 001 — real 3D rack

This is the interactive four-product STOUT clothing rail. It uses four separate Hunyuan3D GLB meshes generated in Higgsfield from the user's supplied front/back photographs, not static garment photos with a fake spin.

## Interaction
- Hover over a garment to bring it slightly forward on the rack.
- Click a garment to move it to the foreground and open its product panel.
- Drag the selected garment in 3D; use FRONT / BACK for a 180° view change.
- Select a size, add it to the session-only bag, adjust quantities, and review the subtotal.
- On mobile, the rack can be scrolled horizontally; the selected model can be dragged with touch.

## Models
The four GLB model URLs are the original Higgsfield Hunyuan3D results. The front/back thumbnails in the bag are transparent cut-outs from the exact STOUT photos supplied by the user. The meshes load from Higgsfield's public asset host; Three.js is loaded from jsDelivr. An internet connection is required.

## Browser verification
`npm ci` followed by `npx playwright install --with-deps chromium` and `npm run test:e2e` checks all four GLB downloads, verifies the actual loaded mesh geometry, and exercises hover selection, product opening, front/back rotation, dragging, sizes, bag actions and mobile layout. GitHub Actions runs the same browser test on each push/PR to this branch.

## Prototype limits
Product prices and inventory are placeholders. Bag state is held in browser memory. Checkout, real payments, order storage, shipping and live inventory are not connected.