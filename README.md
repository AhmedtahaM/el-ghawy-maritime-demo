# EL GHAWY MARITIME - Homepage Demo

A single-page homepage demo for EL GHAWY MARITIME, built with React and Vite. This is a preview for review only.

Live preview: https://AhmedtahaM.github.io/el-ghawy-maritime-demo/

## What is in this repo

- `index.html` - the Vite entry page (head tags, favicon links, and the empty `root` element)
- `src/main.jsx` - starts the app and loads the stylesheet
- `src/App.jsx` - puts the sections in order
- `src/components/` - one component per section: `TopBar`, `Navbar`, `Hero`, `Services`, `About`, `FeaturedParts`, `WhyChooseUs`, `News`, `CtaBanner`, `Footer`, plus the `Icon` set
- `src/data/` - the text, links and card lists (see "Editing" below)
- `src/assets/css/style.css` - all styles (mobile first, colours and fonts set at the top)
- `src/assets/logo.jpg` - web copy of the approved logo (white margins trimmed; artwork unchanged)
- `src/assets/img-original/` - the original logo file, kept unchanged
- `src/assets/images/` - page photos (see `src/assets/images/README.md` for the replacement list)
- `src/assets/fonts/` - Poppins (headings) and Inter (body) font files, self-hosted, with licence files
- `public/icons/` - favicon and apple touch icon, cropped from the logo
- `CREDITS.md` - photo credits

## Running it locally

You need Node.js 22 or newer.

```
npm install
npm run dev       # local preview with live reload
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Preview and deployment

The site is published with GitHub Pages through the GitHub Actions workflow in `.github/workflows/deploy.yml`. Every push to `main` runs `npm ci` and `npm run build`, then publishes the `dist/` folder. The site is served at the same address as before: `/el-ghawy-maritime-demo/` (set as `base` in `vite.config.js`). If the address ever changes, update `base` there too.

## Editing

Content lives in `src/data/`, and each section's layout lives in `src/components/`.

- Company name, email, phone and shared links: `src/data/site.js`
- Menu items and social links: `src/data/site.js`
- Hero highlight row (24/7, All Egyptian Ports, Fast Response): `src/data/stats.js`
- The 10 service cards and the footer service list: `src/data/services.js`
- Featured Spare Parts cards: `src/data/parts.js`
- News cards: `src/data/news.js`
- Why Choose Us cards: `src/data/features.js`
- Hero, About and CTA text: the matching file in `src/components/`
- Icons: `src/components/Icon.jsx`
- Colours: the `:root` block at the top of `src/assets/css/style.css`.
- Images: keep the same file names and sizes, and put the new file in `src/assets/images/`. No code change is needed when the file name stays the same.
- Phone number: shown as plain text `+20 103 942 5110` in the top bar and footer (no call or WhatsApp link on the page). Email links use mailto.
- The Spare Parts button opens an email to the client with the subject "Spare parts list request".
- Service cards show icons only (no photos). The two old Services photos are kept in `src/assets/images/unused/`.

## Open items before launch

- Company stats row: 24/7 Port Support, All Egyptian Ports, Fast Response. The two text stats are generic (no numbers); confirm the 24/7 claim with the client.
- The LinkedIn link is a company search link until the client's official page URL is known.
- Several photos are temporary stock images (see `src/assets/images/README.md`).

## Notes

- Unsplash photos are used under the Unsplash licence; see `CREDITS.md`.
- The page has no trackers. The only JavaScript is the React app and the mobile menu, which is part of the navbar component.
