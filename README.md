# STOUT — Collection 001

A single-product clothing-rack storefront for the navy longsleeve.

## Run locally

Serve this folder with a local web server (for example, VS Code Live Server) or deploy the folder to a static web host. The page loads the Three.js modules from jsDelivr, so an internet connection is required.

## Product views

- The rack and the default product view use the original front photo cut out from its white background.
- The product detail includes exact front and back photo views.
- The optional 3D tab loads the supplied Higgsfield/Tripo FBX asset. The FBX file was delivered with a `.glb` filename, but its binary header is FBX; the page uses `FBXLoader`.
- The model uses the Tripo colour atlas with a matte, non-metallic fabric material and is fitted to the viewer using its measured bounds.

## Included assets

- `assets/stout-navy-longsleeve.fbx` — original generated 3D geometry
- `assets/fbx-textures/` — original Tripo PBR texture maps
- `assets/longsleeve-front.png`, `assets/longsleeve-back.png` — reference photos with transparent backgrounds for the rack and product views
- `assets/tripo_pbr_model_0a4b14f1-9154-4882-84ee-0c1c068ef9b7.fbm/` — texture folder named to match the FBX references

## Prototype limitations

The displayed €59.95 price and stock counts are placeholders. The bag works in the current browser session only; payment, order storage, shipping, and live inventory are not connected. The generated mesh and Tripo texture may not reproduce the logo artwork as accurately as the original photo views.