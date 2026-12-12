# Font measurements (Phase 0)

Source: `@fontsource-variable/archivo` 5.3.1, `@fontsource-variable/source-serif-4` 5.3.2, `@fontsource-variable/martian-mono` 5.3.1. All three are SIL Open Font License 1.1, which allows self-hosting. Latin subset, WOFF2. Measured 12 December 2026.

## As shipped by Fontsource

| File | Bytes |
| --- | --- |
| Archivo, width and weight axes | 90,104 |
| Archivo, weight axis only | 34,928 |
| Source Serif 4, roman, weight axis | 50,936 |
| Source Serif 4, italic, weight axis | 51,576 |
| Martian Mono, weight axis | 23,556 |

Using these as they come, the plan's three families need the width axis for the name, which is 90 KB for Archivo alone. Total about 216 KB with the serif italic. Over budget.

## After pinning axes to the ranges the design uses

Done with fontTools `instancer`, then WOFF2 again.

| File | Axes kept | Bytes |
| --- | --- | --- |
| `archivo-display` | width 75, weight 900, glyphs of the name and digits only | 3,356 |
| `archivo-ui` | width 100, weight 400 to 800 | 32,748 |
| `source-serif-roman` | weight 400 to 700 | 34,920 |
| `source-serif-italic` | weight 400 to 700 | 35,628 |
| `martian-mono` | width 100, weight 400 to 600 | 16,692 |
| **Total** | | **123,344** |

Plan budget: 130,000 bytes, four files. Result: five files, 6,656 bytes under budget.

Without the serif italic: 87,716 bytes, four files.

## Rules that follow

- Only `archivo-display` is preloaded, because it paints the largest text on the home page.
- `font-display: swap` on all five, with metric-matched fallback stacks so the swap does not shift the layout.
- Anything outside the glyph set of `archivo-display` (a different name, a translated headline) falls back to `archivo-ui` at weight 800. Changing the hero text means regenerating that one file; the Milestone 1 kit includes the command.
- Latin only. Add a subset if a post ever needs Chichewa characters beyond Latin; Chichewa uses plain Latin letters, so none is expected.

## Method, to reproduce

```
pip install fonttools brotli
python -c "from fontTools.ttLib import TTFont; from fontTools.varLib import instancer; f=TTFont('archivo-latin-wdth-normal.woff2'); i=instancer.instantiateVariableFont(f,{'wdth':100,'wght':(400,800)}); i.flavor='woff2'; i.save('archivo-ui.woff2')"
```

The Milestone 1 kit ships the five finished files, so you do not need Python to build the site.
