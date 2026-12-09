# Product photos — what Hunar needs to supply

All files currently here are **placeholders** (grey boxes with text). Replace them with real photos.

## Folder & naming convention

```
public/images/<category>/<product-slug>-<shot>.<jpg|png|webp>
```

- `<category>`: `fight-gear`, `leather` or `instruments`
- `<product-slug>`: lowercase, hyphens, same as `slug` in `src/data/products.ts`
- `<shot>`: `main`, `side`, `detail`, `branding`

Then run `npm run optimize-images` (converts to WebP, max 1600px wide, updates `src/data/image-meta.json`).

## Shots needed per product (4 photos, portrait 4:5, min 1200 x 1500 px)

| Shot | File suffix | What to photograph |
|------|-------------|--------------------|
| 1. Main | `-main` | Whole product, clean plain background (white/light grey), straight on. This is the card image, the Google/WhatsApp share image. |
| 2. Side | `-side` | A different angle (side/back/open). Shown when hovering a card. |
| 3. Detail | `-detail` | Close-up of material, stitching, hardware or finish. |
| 4. Branding | `-branding` | Close-up of the logo: print, embossing, laser engraving or label. |

Up to 6 images per product are supported: add more as `-5`, `-6` (e.g. `-lifestyle`) and list them in `products.ts`.

## Required photos per current product

Each of these needs `-main`, `-side`, `-detail`, `-branding`:

- fight-gear: `olive-leather-boxing-gloves`, `red-black-boxing-gloves`, `muay-thai-boxing-gloves`, `muay-thai-fight-shorts`
- leather: `classic-leather-biker-jacket`, `leather-bomber-jacket`, `leather-driving-gloves`
- instruments: `rose-gold-eyelash-extension-tweezers-set`, `professional-barber-scissors`, `hair-thinning-shears`, `professional-cuticle-nippers`

## Site images (`public/images/site/`)

| File | Size | Use |
|------|------|-----|
| `hero.webp` | 1600x1000+ landscape | Home hero (dark/mid-tone works best; text overlays it) |
| `../tile-fight-gear.webp`, `../tile-instruments.webp`, `../tile-leather.webp` (in `public/images/`) | 4:5 portrait | Home category tiles |
| `../about.webp` (`public/images/about.webp`) | 1600x690 landscape, BRIGHT with empty left side | About page banner (dark text on the left) |
| `about-1..4.webp` | 4:5 portrait | About photo grid (workshop, makers, materials, finished goods) |
| `sialkot.webp` | 4:3 landscape | Home "Why Sialkot" |
| `../private-label.webp` (`public/images/private-label.webp`) | 1600x690 landscape, BRIGHT with empty left side | Private label page banner (dark text on the left) |
| `og-default.webp` | 1200x630 | Default social share image |

## Rules

- Use only your own photos. **No stock photos or competitor images with other brands' logos.**
- Keep originals elsewhere; only optimised WebP is needed in the repo.
