# Images

All photography used by the site is stored here. Product and site records in
`src/content/*.json` reference these files as `/images/...`.

## Replacing an image

1. Drop the new file in the matching subfolder (same filename), or add a new
   file and update the JSON path.
2. Recommended size: 1200 × 900 px (products, 4:3), 1920 × 1080 px (heroes),
   1600 px wide (about/international sections).
3. Format: JPG, quality ~80. Keep file sizes below ~300 KB each.

## Folders

- `products/` — product-specific photographs referenced by
  `src/content/products.json`. Keep gallery images within the matching product
  family, use browser-supported formats, and remove stale references when a
  source photo is removed.
- `home/` — `hero.jpg`, `showroom.jpg`, `international.jpg`, `quality.jpg`.
- `about/` — `main.jpg`, `secondary.jpg`.
- `shipping/` — `hero.jpg`.
- `og-image.jpg` — social share image (used in `index.html`).
