# Banded — Wedding Band Builder

Design, compare and brief an engagement ring, a wedding band, or a matched set. It is a static site
that needs no account and saves in the browser. Connecting a Supabase project is optional and adds
sign-in, designing together with a partner, shared photos and in-app search results:
see [docs/SUPABASE.md](docs/SUPABASE.md).

## Run it

Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works as is).
There is no build step. Fonts load from Google Fonts; the Supabase client loads from a CDN only when sign-in is configured.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Page shell: header, content area, bottom menu |
| `css/styles.css` | All styles. Colors, type and corner radius are tokens in `:root`. Print rules for the PDF are at the end |
| `js/options.js` | Every dropdown list, the designer's sections (`GROUPS`), and the meanings text |
| `js/app.js` | Sample data, saving, the dropdown component, each screen, the ring brief, photos, share links, account sync |
| `js/config.js` | Empty by default. Holds the Supabase URL and public key when sign-in is turned on |
| `supabase/schema.sql` | Tables, access rules and photo storage for the optional sign-in |
| `supabase/functions/ring-search/` | Server function behind in-app search results and link photos |
| `docs/SUPABASE.md` | Setup steps, how sync works, limits, what was tested |
| `schema/banded.schema.json` | JSON Schema for the saved data |
| `docs/SCHEMA.md` | The data model explained |
| `docs/RING-BRIEF.md` | How the PDF report is built and how to change it |
| `docs/sample-ring-brief.pdf` | Example report |
| `tools/gen-schema.js` | Rebuilds the schema from `js/options.js` (needs Node, nothing to install) |
| `assets/` | App icon in the sizes the page and manifest use |
| `manifest.webmanifest` | Lets phones add Banded to the home screen with its icon |

## Screens

- **Designs**: every ring or set as a card, with its cover photo when it has one. Open one to design it.
- **Designer**: Photos, Fit & band, Metal, Center stone, Setting, Accent stones, Hidden details,
  Engravings, Cost & sourcing, Finds & notes. In a set, each field can apply to one ring or to all rings.
  Each person can record what they think of the design. The More menu makes a share link.
- **Similar rings** (the "Search design" button): search words are built from the design, so nothing
  is retyped. Signed in, matching rings load on the page with photo, price and link, and Save keeps one
  as a find. Without sign-in, the same search opens on Google Shopping, Pinterest or any store in one tap.
- **Ring guide** (Menu > Ring guide, and automatically before the first new design): eight pages on
  the parts of a ring and a stone, shapes, styles, metals and karat, stone types and relative cost,
  and questions to ask a jeweler. Every dropdown in the designer also has an "i" that explains it.
- **People**: who the rings are for. A person's size fills in on every ring they wear, and changing
  it updates those rings.
- **Compare**: up to three designs side by side, differences marked.
- **Shop**: stores tagged by what they offer, and saved links to rings you liked, with photos.
- **Ring brief**: the full specification with photos, printable as a PDF, with an AI image prompt.

## Photos

Real photos only. The app never draws or generates a ring.

- **Upload** your own pictures. They are shrunk to 1400 px and kept on the device (IndexedDB), or in
  Supabase Storage when signed in.
- **From a website**: copy a ring photo's image address and paste it. The photo keeps loading from
  that site, so it disappears if the store removes it.

## Colors

The look is a set of tokens in `:root` at the top of `css/styles.css`: blush canvas, navy text and
buttons, rose accent. The header menu offers five other palettes under **Colors**; each is a short
block of token overrides right below `:root`. The default is "Blush & navy".

## Data

Saved under `localStorage` key `banded-v1`, with uploaded photos in IndexedDB. The menu in the header
loads the sample data, starts fresh, downloads a backup file (photos included) and restores one.
Clearing browser data removes everything on that device, so download a backup first, or sign in.

## Adding or changing a dropdown

Edit the list in `O` in `js/options.js`. To add a new field, add its options to `O`, then add
`['key','Label']` to the right section in `GROUPS`. It then appears in the designer, the comparison
table and the ring brief. Then run `node tools/gen-schema.js` to refresh the schema.

## Not built yet

- One row per design in the database, which would let two people edit at the same moment without the last save winning.
- Password reset and removing a partner from the app (both can be done from the Supabase dashboard).
