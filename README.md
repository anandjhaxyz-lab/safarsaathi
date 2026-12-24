# SafarSaathi

Mobile-first pilgrimage & family taxi booking website for **SafarSaathi** (Deoghar, Jharkhand, India).

- **Tagline:** हर सफर में, आपका साथी।
- **Primary Route:** Deoghar ↔ Basukinath & nearby pilgrimage destinations
- **Current Fleet:** 2026 Maruti Suzuki Ertiga S-CNG (7 Seater, AC with rear roof vents)
- **Booking & Fare Policy:** Direct WhatsApp quotations via `+91 6299 262 414` (`https://wa.me/916299262414`). No online payment is collected on this site.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React icons

## Development & Build

```bash
npm install
npm run dev        # Start local dev server
npm run typecheck  # Type-check TypeScript files
npm run build      # Production build to dist/
npm run preview    # Preview production build locally
```

## Scalable Future Expansion

### Adding More Vehicles to the Fleet
Open `src/data/vehicles.ts` and append a new `Vehicle` object to the `VEHICLES` array.
- While `VEHICLES.length === 1`, the site displays a rich flagship spotlight layout for the 2026 Maruti Suzuki Ertiga CNG.
- As soon as 2 or more vehicles exist, the **Our Vehicle** section automatically transitions into a responsive multi-vehicle grid with category filters, and the **Booking Form** automatically surfaces a vehicle dropdown selector.

### Adding Genuine Customer Reviews Only
Open `src/data/reviews.ts` and append verified reviews to `GENUINE_REVIEWS`.
- No fabricated testimonials or fake star ratings are included.
- While `GENUINE_REVIEWS` is empty, the Reviews section displays an honest verified-reviews notice with a direct WhatsApp review-submission link.

## Pre-Launch Checklist (When Ready to Go Live)

1. **Replace placeholder domain** (`https://safarsaathi.in`) with your real live domain in:
   - `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` & `image`)
   - `public/robots.txt`
   - `public/sitemap.xml`
   - `src/config/business.ts`
2. **Swap editorial images (optional):** Replace any image inside `public/images/` with real photography of your exact Ertiga unit (keep the same filenames or update paths in `src/data/vehicles.ts` and `index.html`).
3. **Add genuine reviews** only as passengers share them with permission in `src/data/reviews.ts`.
4. **Add operating hours or street address** (if desired) only when confirmed, in `index.html` structured data and `src/components/ContactSection.tsx`.
