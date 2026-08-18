# Impressive Real Estate LLC — Website

A premium, light/ivory, one-page website for **Impressive Real Estate LLC**, a 4.9★-rated
(97 Google reviews) Dubai real estate agency. Built as a plain static site — no build step,
hosts anywhere (GitHub Pages, Netlify, Vercel, cPanel…).

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Full one-pager — hero, services, stats, communities, process, team, reviews, contact |
| `404.html` | Styled not-found page |
| `favicon.svg` | Brand favicon (gold "I" monogram) |

## Sections (in order)

1. **Cinematic intro gate** — letter-by-letter brand reveal + "Enter the Experience" button.
   Shows once per session (`sessionStorage`), skippable, auto-closes, and is disabled for
   users with reduced-motion preference.
2. Top bar (RERA-certified · BurJuman · phone)
3. Sticky nav (solidifies on scroll, mobile drawer)
4. Hero — "Exclusive Homes. Smart Investment." + 4.9★ proof + floating badges
5. Community marquee
6. Services — Buy / Sell / Rent (copy from impressiverealestate.net)
7. Stats — 4.9★, 97 reviews, 5 consultants + review-keyword chips (real Google data)
8. Why Choose Us — RERA experts / High ROI / Transparent
9. Communities — Dubai Marina, Downtown Dubai, Dubai Hills, Palm Jumeirah
10. Process — 4 steps
11. Team — Umesh Shetty, Chethan, Jamsheer, Ajay, Santhosh (initials avatars)
12. Reviews — 4 client reviews (from their site) + 3 Google reviews (real)
13. CTA band
14. Contact — cards, WhatsApp-powered enquiry form, live Google Maps embed
15. Footer

## Real data used (nothing invented)

- **From Google Maps listing:** 4.9★ / 97 reviews, address (Office # 963, Burjuman Business
  Tower, Mankhool), phone +971 50 746 5012, "open daily from 9:00 AM", geo
  25.2516171 / 55.3012382, review-keyword counts (property selection 20, apartment
  selection 14, helpful team 11, patient agent 4), Google reviews by Kannappan K,
  Senthilkumar Gandhi, Akib Mandhu.
- **From impressiverealestate.net:** service copy, RERA-certified positioning, communities
  (Dubai Marina, Downtown Dubai, Dubai Hills), 4 client testimonials, team names.

## Placeholders to replace before going live

1. **Photos** — see `IMAGES.md`. Every image has a graceful branded fallback until replaced.
2. **Email** — `info@impressiverealestate.net` is used in the footer + schema; confirm the
   real address.
3. **Hours** — the site says "open daily from 9:00 AM" (per Maps). Confirm closing time and
   add it if you like.
4. **Team photos & roles** — avatars are initials; add real photos and job titles.
5. **Domain** — `impressiverealestate.net` is already the client's live domain, so
   canonical/sitemap/OG URLs are set to it. Update `sitemap.xml`/`robots.txt` if deploying
   to a different URL.

## WhatsApp

All CTAs open WhatsApp to **+971 50 746 5012** with service-specific pre-filled messages.
Edit the templates in `index.html` (the `wa.me/971507465012?text=…` links) or centralize
them via `window.ire.waLink(msg)` in `assets/js/main.js`.

## Run locally

```bash
cd impressive-real-estate
python -m http.server 8080
# → http://localhost:8080
```

## Tech

- Vanilla HTML / CSS / JS — zero dependencies, no build step.
- Fonts: Cormorant Garamond (display serif) + Manrope (UI sans), via Google Fonts.
- Schema: `RealEstateAgent` + `AggregateRating` (4.9 / 97) + GeoCoordinates JSON-LD.
- SEO: per-page meta, Open Graph, canonical, `robots.txt`, `sitemap.xml`.
- Accessibility: semantic landmarks, aria labels, focus states, `prefers-reduced-motion`
  support.
