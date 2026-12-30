# Fonts

The site's own copies of its fonts, loaded in `src/app/fonts.ts`. They used to come from Google while the site was being built. Google sometimes answered in a form Next.js can't read, and the build failed.

| File | Used for | Weights | Made from |
|---|---|---|---|
| `inter.woff2` | Body text | 400 to 800 | Inter 4.001, Latin, plus the ₹ sign |
| `roboto-slab.woff2` | Headings | 600 to 800 | Roboto Slab 2.002, Latin |
| `rupee.woff2` | ₹ in headings (Roboto Slab has none) | 600 to 800 | Inter's ₹, with Roboto Slab's line height |
| `noto-sans-gurmukhi.woff2` | Punjabi | 400 to 700 | Noto Sans Gurmukhi 2.004, Gurmukhi only |

They were cut from Google Fonts' files on 30 Dec 2026 with fontTools (`instancer` for the weights, `subset` for the characters). Hindi uses the phone or computer's own font.

A weight outside these ranges, or an accented letter outside Western European ones, isn't in the files. To add one, start again from the Google Fonts files.

Licences: `OFL.txt` (Inter, Noto Sans Gurmukhi) and `LICENSE-roboto-slab.txt` (Apache 2.0).
