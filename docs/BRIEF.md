# The brief (the PDF report)

The brief is the sheet you hand to a jeweler. It is built by `vBrief()` in `js/app.js` from the
selected design. Nothing is stored for it; it is always rendered fresh from the current data.

## What it contains, in order

1. **Header**: app icon and name, jewelry type, today's date, and the needed-by date (or status).
2. **Title and summary tiles**: design name, then four tiles for center stone, metal, size and estimate.
3. **Notes for the jeweler**: the design's notes, highlighted.
4. **Specifications** (one block, or one per ring in a set): a to-scale line sketch from `sketch()`,
   then one rounded tile per field group as in the designer. Groups whose every answer is "None" are
   folded into a single "Not included" tile. Engravings (with a lettering preview) and cost follow.
5. **Who it is for**: sizes that matter for this jewelry type, and taste.
6. **Reference photos** and **listings we liked**.
7. On screen only: what the choices mean, and the AI image prompt from `aiPrompt()`.

Jeweler quotes are private and never appear on the brief.

## Saving as PDF

"Save as PDF" calls `window.print()`. The `@media print` rules at the end of `css/styles.css` hide the
app chrome, flow the tiles in three columns and use 10 mm margins. A single piece fits on one page and
a two-ring set on two. No PDF library is needed.

`docs/sample-brief.pdf` is the brief for the sample design "Emerald-cut solitaire", produced this way.

## The jeweler link

"Copy jeweler link" packs the design (without quotes or opinions), its wearers, web photos and saved
listings into the link itself as `#b=...`. Opening it runs `briefPage()`, which shows the brief
read-only with a Save as PDF button. It sets `VIEW_ONLY`, so nothing on the viewer's device is saved
or changed, and no account or server is involved.

## Changing the report

- Order and wording of sections: the template string in `vBrief()`.
- Which fields appear: `GROUPS` and `PGROUPS` in `js/options.js` (a field added there shows up in the designer, the
  comparison table and the brief automatically).
- The drawing: `sketch()` and `gemOutline()`; units are millimetres.
- Paper styling: the `.paper` rules and the print block in `css/styles.css`.
