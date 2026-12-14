# PAMI-1

Hover a logo, or a part of the satellite in the middle: it stays bright with everything it is tied to, the rest dims, and the left side shows its text.
Click to keep it open. Click empty space or press Esc to close.

## Open
- **Quick look:** double-click `index.html`.
- **To edit:** double-click `PAMI-1-map.code-workspace` to open it in VS Code. Install **Live Server** when asked, then right-click `index.html` → **Open with Live Server**. The page reloads when you save.

## Files
| File | What it does |
|---|---|
| `index.html` | The page: start text about the satellite (left), money (right), and your artwork |
| `css/style.css` | The look: colours, sizes, where the panels sit |
| `js/data.js` | The content: text and sources for each logo and part, and what lights up together |
| `js/map.js` | Makes it interactive (hover, click, dimming) |

## Common edits
- **Text of a company or part:** `js/data.js`. Find its name, for example `rtx: {`.
- **What lights up together:** the `links` list of an item in `js/data.js`. A link works both ways, so write it once. `'sat'` lights up the whole satellite.
- **New source:** add it to `SOURCES` in `js/data.js`, then put its name in an item's `sources`.
- **Start text (the satellite's own info) or money panel:** `index.html`.
- **Colours and sizes:** `css/style.css`.

## Names
Each logo and part in the artwork has a `data-id` that matches a name in `js/data.js`:

`def` Defensie · `ez` Economische Zaken · `rtx` · `fso` · `demcon` · `vdl` · `axient` · `astrion` · `cosine` · `bct` Blue Canyon · `mda` · `dawn` · `gtm` · `seops` · `tno` · `nlr`
Parts of the satellite in the middle (inside `<g id="satellite">`): `p_solar` both solar panels · `p_bus` body and base plate · `p_cam` camera · `p_laser` laser terminal (dome) · `p_drive` thruster
Also: `ring` (circle), `bg` (background)

## New artwork from Illustrator
1. Name each logo and part in the Layers panel with the names above. Put the satellite's parts in one group named `satellite`.
2. Export as SVG with **Object IDs: Layer Names** and **Font: Convert to Outlines**.
3. Paste everything between `<svg …>` and `</svg>` into `index.html`, between `#region artwork` and `#endregion`.
