# Banded data schema

Banded works with no server and no login. Everything is one JSON object kept in the browser's
`localStorage` under the key `banded-v1`. With the optional sign-in turned on, the same object
(minus `ui`) is also kept in one database row per couple; see [SUPABASE.md](SUPABASE.md). The formal definition is
[`schema/banded.schema.json`](../schema/banded.schema.json) (JSON Schema 2020-12). It is generated
from the option lists in `js/options.js`, so the allowed values in the schema always match the dropdowns.

## Shape

```
state
├─ people[]      who a ring is for: size, taste, budget
├─ designs[]     one ring or a matched set
│   ├─ cover, takes{}  cover photo id; what each person thinks, by person id
│   ├─ sharedKeys[]   (sets) field keys that apply to every ring
│   ├─ shared{}       (sets) the values for those keys
│   └─ rings[]
│       ├─ role, recipient?      tab label; person id if worn by someone else
│       ├─ f{}                   this ring's own field values
│       ├─ eng[]                 engravings
│       └─ cost{}                line items in US dollars
├─ finds[]       saved links to rings seen elsewhere, optionally pinned to a design
├─ photos[]      real photos attached to a design or a find (owner = its id)
├─ stores[]      places to shop, with offering tags
└─ ui{}          view state only; safe to discard
```

## Rules worth knowing

- **Empty string means "not chosen".** Every dropdown field is either one of its listed options or `""`.
- **Shared fields in a set.** To read a field for ring *i*: if the key is in `design.sharedKeys`, use
  `design.shared[key]`; otherwise use `design.rings[i].f[key]`. `resolve(design, i)` in `js/app.js` does this.
- **Size and a second wearer.** A ring with its own `recipient` (for example a partner band) always keeps
  its own `f.size`, even when size is shared across the set.
- **Wearer.** `ring.recipient || design.recipient` is the person who wears that ring.
- **Totals are derived.** Ring total is the sum of `cost`; design total is the sum of its rings. Nothing is stored.
- **Photos.** `photos[]` holds only small records. A `web` photo loads from its `url` on another site.
  An `upload` is shrunk to at most 1400 px and stored as a JPEG data URL in IndexedDB (database `banded`,
  store `photos`, key = photo id), because `localStorage` is too small for pictures. When signed in,
  uploads go to Supabase Storage instead and the record gets a `url`.
- **What each person thinks.** `design.takes` maps a person id to one of the `take` options.
- **Share link.** "Share link" packs `{ v, design, people, photos }` (photos with a `url` only) into the
  part of the address after `#s=`, compressed. Opening it offers to add a copy. Imported data is rebuilt
  field by field, because a link can come from anyone.
- **Backup file.** "Download backup" writes `{ app: "banded", version: 1, exported, data: { people, designs, finds, stores, photos }, images: { photoId: dataURL } }`.
  "Restore from backup" accepts that wrapper or a bare state object.

## Ring fields

These are the keys allowed in `ring.f` and `design.shared`. Full option lists are in `js/options.js` and the schema.

### Fit & band

| Key | Label | Options |
|---|---|---|
| `ringType` | Ring type | 7 choices, e.g. Engagement ring, Wedding band, Eternity band |
| `size` | Ring size | US 3 to 13 in quarter sizes |
| `fit` | Fit | 6 choices, e.g. Standard fit, Comfort fit, Euro shank (squared base) |
| `bandWidth` | Band width | 12 choices, e.g. 1.3 mm, 1.5 mm, 1.8 mm |
| `profile` | Band profile | 10 choices, e.g. Flat, Half-round, Domed |
| `style` | Overall style | 14 choices, e.g. Solitaire, Halo, Hidden halo |
| `pairing` | Fit with partner ring | 5 choices, e.g. Flush fit with partner ring, Curved / contour band, Notched band |

### Metal

| Key | Label | Options |
|---|---|---|
| `metal` | Metal | 11 choices, e.g. Yellow gold, White gold, Rose gold |
| `karat` | Purity | 8 choices, e.g. 10k, 14k, 18k |
| `finish` | Finish | 7 choices, e.g. High polish, Satin / brushed, Hammered |
| `accentMetal` | Prong metal | 5 choices, e.g. Same as band, Yellow gold prongs, White gold prongs |
| `edge` | Edge detail | 5 choices, e.g. Plain, Milgrain, Beveled |

### Center stone

| Key | Label | Options |
|---|---|---|
| `stoneType` | Stone | 18 choices, e.g. None (plain band), Natural diamond, Lab diamond |
| `stoneColor` | Stone color | 13 choices, e.g. Colorless, Near colorless, Champagne |
| `shape` | Shape | 15 choices, e.g. Round, Oval, Emerald |
| `carat` | Carat weight | 13 choices, e.g. 0.25 ct, 0.50 ct, 0.75 ct |
| `colorGrade` | Color grade | 10 choices, e.g. D, E, F |
| `clarity` | Clarity | 10 choices, e.g. FL, IF, VVS1 |
| `cut` | Cut grade | 5 choices, e.g. Ideal, Excellent, Very good |
| `ratio` | Length to width | 9 choices, e.g. 1.00 (square or round), 1.10, 1.20. Shown for shapes that are not round |
| `fluorescence` | Fluorescence | 5 choices, e.g. None, Faint, Medium. Shown for diamonds |
| `origin` | Origin | 5 choices, e.g. Natural, mined, Lab-grown, Recycled / vintage |
| `cert` | Certificate | 6 choices, e.g. GIA, IGI, AGS |
| `orientation` | Orientation | 3 choices, e.g. North-south, East-west, Diagonal |

### Setting & head

| Key | Label | Options |
|---|---|---|
| `settingType` | Setting | 9 choices, e.g. Prong, Bezel, Half-bezel |
| `prongCount` | Prongs | 6 choices, e.g. 3 prongs, 4 prongs, 6 prongs |
| `prongStyle` | Prong style | 7 choices, e.g. Round, Claw, Tab |
| `headHeight` | Head height | 3 choices, e.g. Low profile, Medium, High set |
| `gallery` | Gallery (side view) | 7 choices, e.g. Plain, Hidden halo, Peekaboo side stones |
| `gallery2` | Second gallery detail | 6 choices. Shown once `gallery` is set to something other than Plain |
| `gallery3` | Third gallery detail | 6 choices. Shown once `gallery2` is set |

### Accent stones

| Key | Label | Options |
|---|---|---|
| `halo` | Halo | 5 choices, e.g. None, Single halo, Double halo |
| `sideStones` | Side stones | 7 choices, e.g. None, Two rounds, Two pears |
| `accentCoverage` | Stones along the band | 5 choices, e.g. None, Quarter way, Half way |
| `accentStone` | Accent stone | 17 choices, e.g. Natural diamond, Lab diamond, Moissanite |
| `accentSetting` | Accent setting | 8 choices, e.g. Micro-pavé, Pavé, French pavé |
| `accentLayout` | Band stone layout | 9 choices, e.g. Straight row, Twisted / rope, Double row |
| `accentCount` | Number of stones | 11 choices, e.g. 0, 6, 10 |
| `accentSize` | Accent stone size | 8 choices, e.g. 0.8 mm, 1.0 mm, 1.2 mm |

### Hidden details

| Key | Label | Options |
|---|---|---|
| `insideStones` | Stones inside the band | 5 choices, e.g. None, 1 hidden stone, 2 hidden stones |
| `insideStoneType` | Hidden stone type | 22 choices, e.g. Natural diamond, Lab diamond, Moissanite |
| `insideStonePos` | Hidden stone placement | 5 choices, e.g. Inside of band, palm side, Inside of band, top, Under the center stone |
| `surprise` | Hidden surprise | 6 choices, e.g. None, Hidden heart in gallery, Initials cut into gallery |

### Sourcing (per ring, never shared)

| Key | Label |
|---|---|
| `source` | Price from |
| `jeweler` | Where to buy |
| `leadTime` | Lead time |
| `returns` | Returns |
| `resizing` | Resizing |
| `warranty` | Warranty |
| `appraisal` | Appraisal |
| `insurance` | Insurance |

## In the database

With sign-in on, `supabase/schema.sql` stores the whole object as JSON in `spaces.data`, one row per
couple. That keeps the app and the schema identical in both modes. If Banded ever needs many users or
search across designs, the shape maps directly onto tables: `people`, `designs`, `rings` (design_id,
position, role, recipient_id, fields JSON), `engravings`, `finds`, `photos`, `stores`.
