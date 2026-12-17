# EL GHAWY MARITIME - Homepage Demo

A single-page homepage demo for EL GHAWY MARITIME. This is a preview for review only.

## What is in this repo

- `index.html` - the one-page site (top bar, navbar, hero, services, about, spare parts, why choose us, news, CTA, footer)
- `assets/css/style.css` - all styles (mobile first, colours and fonts set at the top)
- `assets/js/main.js` - mobile menu toggle (the page also works without it)
- `assets/logo.jpg` - web copy of the approved logo (white margins trimmed; artwork unchanged)
- `assets/img-original/` - the original logo file, kept unchanged
- `assets/icons/` - favicon and apple touch icon, cropped from the logo
- `assets/images/` - page photos (see `assets/images/README.md` for the replacement list)
- `assets/fonts/` - Poppins (headings) and Inter (body) font files, self-hosted, with licence files
- `CREDITS.md` - photo credits

## Preview

Hosted with GitHub Pages from the `main` branch, root folder.

## Editing

There is no build step. Edit the files and push to `main`; Pages updates in a minute or two.

- Colours: the `:root` block at the top of `assets/css/style.css`.
- Images: keep the same file names and sizes, or update the `src`, `width` and `height` in `index.html`.
- Phone number: shown as plain text `+20 103 942 5110` in the top bar and footer (no call or WhatsApp link on the page). Email links use mailto.
- The Spare Parts button opens an email to the client with the subject "Spare parts list request".
- Service cards show icons only (no photos). The two old Services photos are kept in `assets/images/unused/`.

## Open items before launch

- Company stats row: 24/7 Port Support, All Egyptian Ports, Fast Response. The two text stats are generic (no numbers); confirm the 24/7 claim with the client.
- The LinkedIn link is a company search link until the client's official page URL is known.
- Several photos are temporary stock images (see `assets/images/README.md`).

## Notes

- Unsplash photos are used under the Unsplash licence; see `CREDITS.md`.
- The page uses plain HTML, CSS and a little JavaScript, with no frameworks or trackers.
