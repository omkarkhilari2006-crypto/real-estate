# Replacing the placeholder images

Every photo on the site loads from a real path first and falls back to a branded
placeholder (`assets/img/placeholder.svg`) automatically. So the simplest way to add real
photos is to **drop files at the exact paths below** — no code changes needed.

## Where each image lives

| On-page use | File path to create | Suggested content |
|-------------|--------------------|--------------------|
| Hero (right side) | `assets/img/hero.jpg` | Dubai skyline or your best property/team photo, portrait 4:5 |
| Community card | `assets/img/communities/marina.jpg` | Dubai Marina waterfront |
| Community card | `assets/img/communities/downtown.jpg` | Downtown / Burj Khalifa view |
| Community card | `assets/img/communities/dubai-hills.jpg` | Dubai Hills villas / golf course |
| Community card | `assets/img/communities/palm-jumeirah.jpg` | Palm Jumeirah villas / beach |

Keep images under ~300 KB each (resize to ~1200×1500 or 1600×1000). JPG or WebP both work —
just keep the same filename and extension as the `src` in `index.html`.

## Team avatars

Team members currently show elegant **initials** (US, CH, JM, AJ, SA) — a deliberate look,
so photos are optional. If you want real photos: swap the `.member__avatar` div for an
`<img>` in `index.html` (e.g. `assets/img/team/umesh-shetty.jpg`) with
`data-fallback="assets/img/placeholder.svg"`.

## Tips

- If you prefer different filenames, update the `src` in `index.html` and keep
  `data-fallback="assets/img/placeholder.svg"` so a missing file never shows a broken icon.
- Optimize before uploading: https://squoosh.app or any image compressor.
- Add descriptive `alt` text (already written for you — tweak to match the actual photo).
