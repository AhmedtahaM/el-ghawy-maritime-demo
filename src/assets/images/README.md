# Image replacement list

Keep the same file name, and put the new file in this folder. The page imports these files by name, so no code change is needed. Use a photo of the same orientation, at least as large as the size listed, and save it as JPEG under 500 KB where possible.

## Client photos (in use)

These slots now hold photos supplied by the client. Keep them unless the client sends a better one.

| File | Where it appears |
| --- | --- |
| about-port-cranes-sunset.jpg | About Us |
| parts-caterpillar-engine.jpg | Featured Spare Parts, card 1 (engine room control panel) |
| news-1-port-coverage.jpg | News, card 1 (container ships at port; small file, fine at card size) |

## Client photos kept, not on the page

These two photos were removed from the Services cards so all 10 cards show icons only. Copies are kept in `unused/` (the originals also remain in this folder for reuse). Nothing on the page links to them now.

| File | Previously used in |
| --- | --- |
| unused/safety-maritime.jpg | Services, Industrial Safety card (life jackets) |
| unused/recruitment-seafarers.jpg | Services, Crew Recruitment card (ship officers on the bridge) |

## Still temporary (replace later)

| File | Where it appears | Recommended size | What the real image should show |
| --- | --- | --- | --- |
| hero-container-ship-port.jpg | Hero background (full width) | 1600 x 2400 (portrait works best; landscape also works) | A container ship or cargo ship at an EL GHAWY port, with cranes. Must be at least 1600 px wide |
| parts-piston.jpg | Featured Spare Parts, card 2 | 800 x 600 | A real piston or engine component supplied by EL GHAWY (now a generic engine cutaway) |
| parts-control-unit.jpg | Featured Spare Parts, card 3 | 800 x 1261 | A real control unit or panel supplied by EL GHAWY |
| news-2-parts-partnership.jpg | News, card 2 | 800 x 534 | Spare parts stock, a warehouse, or the partner's products |
| news-3-crew-recruitment.jpg | News, card 3 | 800 x 600 | Seafarers or a crew recruitment event (now a ship deck photo) |

The image width and height used on the page are set in `src/data/parts.js` and `src/data/news.js` (and in the hero and about components). Change them there if a new photo has a different size.

Logo and icons (do not redraw or recolour):

- `../logo.jpg` - web copy of the approved logo
- `../img-original/el-ghawy-logo-original.jpg` - original file
- `public/icons/` (in the repo root) - favicon and apple touch icon
