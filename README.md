# Genorae

*Every heirloom begins with an idea.*

Design, compare and brief custom jewelry: engagement rings, wedding bands, ring sets, other rings,
necklaces, bracelets, earrings, nose rings and anklets. It is a static site that saves in the browser.
Connecting a Supabase project adds sign-in, designing together with a partner, shared photos, the
partner questionnaire and link photos: see [docs/SUPABASE.md](docs/SUPABASE.md).

The app began as "Banded", a ring planner. The repository name, the web address and the storage key
`banded-v1` keep that name so nothing already saved or bookmarked breaks.

## Run it

Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works as is).
There is no build step. Fonts load from Google Fonts; the Supabase client loads from a CDN only when sign-in is configured.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Page shell: header, content area, bottom menu |
| `css/styles.css` | All styles. Colors, type and corner radius are tokens in `:root`. Print rules for the PDF are at the end |
| `js/options.js` | Every dropdown list, the jewelry types and their sections (`PIECES`, `GROUPS`, `PGROUPS`), and the meanings text |
| `js/app.js` | Saving, the dropdown component, each screen, the guide, the brief, photos, share links, account sync, the questionnaire |
| `js/config.js` | Holds the Supabase URL and public key when sign-in is turned on |
| `supabase/schema.sql` | Tables, access rules and photo storage for sign-in |
| `supabase/questionnaire.sql` | The one extra table and two functions behind the partner questionnaire |
| `supabase/functions/ring-search/` | Optional server function that fetches the photo for a pasted store link |
| `docs/SUPABASE.md` | Setup steps, how sync works, limits, what was tested |
| `schema/genorae.schema.json` | JSON Schema for the saved data (generated) |
| `docs/SCHEMA.md` | The data model, with every field by jewelry type (generated) |
| `docs/BRIEF.md` | How the PDF brief is built and how to change it |
| `docs/sample-brief.pdf` | Example brief |
| `tools/gen-schema.js` | Rebuilds the schema and `docs/SCHEMA.md` from `js/options.js` (needs Node, nothing to install) |
| `assets/` | App icon in the sizes the page and manifest use |
| `manifest.webmanifest` | Lets phones add Genorae to the home screen with its icon |

## Screens

- **Designs**: every piece or set as a card, with its cover photo when it has one.
- **New design**: pick the jewelry type first, then who it is for and whether it is for her or for him.
  Only the sections and fields for that type are shown from then on.
- **Designer**: Photos, the sections for the chosen type, Engravings, Cost & sourcing, Finds & notes.
  In a ring set, each field can apply to one ring or to all rings. Each person can record what they think.
- **Search design**: search words and a price range are built from the design, so nothing is retyped.
  Signed in, matching pieces load on the page with photo, price and link. Otherwise the same search
  opens on Google Shopping, Pinterest or any store in one tap.
- **Jewelry guide** (Settings > Jewelry guide, and before the first new design): a short illustrated guide
  for each jewelry type. Every dropdown in the designer also has an "i" that explains it.
- **People**: who the jewelry is for, with ring size, other sizes, taste and budget.
- **Partner questionnaire** (Settings, or People): sends a link to a short form. The answers come back
  to review, and can be ignored or turned into a new design.
- **Compare**: up to three designs side by side, differences marked.
- **Shop**: stores tagged by what they offer, and saved links to pieces you liked, with photos.
- **Brief**: a one-page sheet of rounded tiles with a to-scale line sketch, every spec, notes and photos. Print it as a PDF or copy a read-only link (`#b=`) for a jeweler. The link holds the design itself; nothing is uploaded.
- **Sketch**: `sketch(f)` draws a top view and profile in millimetres from the chosen options. No images, no AI.
- **Quotes & timing**: a needed-by date with an order-by countdown, and private jeweler quotes per design.
- **Forgot password**: the sign-in page emails a reset link through Supabase; opening it asks for a new password.

## Photos

Real photos only. The app never draws or generates a piece of jewelry; the guide uses simple line diagrams.

- **Upload** your own pictures. They are shrunk to 1400 px and kept on the device (IndexedDB), or in
  Supabase Storage when signed in.
- **From a website**: paste a photo's image address. The photo keeps loading from that site.

## Data

Saved under `localStorage` key `banded-v1`, with uploaded photos in IndexedDB. Settings in the header
loads the sample data, starts fresh, downloads a backup file (photos included) and restores one.

## Adding or changing a dropdown

Edit the list in `O` in `js/options.js`. To add a field, add its options to `O`, then add
`['key','Label']` to the right section in `GROUPS` (rings) or `PGROUPS` (every other type). It then
appears in the designer, the comparison table and the brief. To add a jewelry type, add it to `PIECES`
and give it sections in `PGROUPS`. Then run `node tools/gen-schema.js`.

## Not built yet

- One row per design in the database, which would let two people edit at the same moment without the last save winning.
- Password reset and removing a partner from the app (both can be done from the Supabase dashboard).
