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

## After pinning axes to the ranges the design uses (as shipped in `assets/fonts/`)

Done with fontTools `instancer`, then WOFF2 again. The families are renamed "Portfolio ..." in the font files, because the Source Serif licence reserves its name for unmodified copies. `LICENSE-OFL.txt` sits beside the files.

| File | Axes kept | Bytes |
| --- | --- | --- |
| `archivo-display` | width 75, weight 900, letters A to Z in both cases, digits, basic punctuation | 5,264 |
| `archivo-ui` | width 100, weight 400 to 800 | 32,804 |
| `source-serif-roman` | weight 400 to 700 | 34,956 |
| `source-serif-italic` | weight 400 to 700 | 35,664 |
| `martian-mono` | width 100, weight 400 to 600 | 16,696 |
| **Total** | | **125,384** |

Plan budget: 130,000 bytes, four files. Result: five files, 4,616 bytes under budget. The display file grew from 3.4 KB to 5.3 KB when I widened it from the name's letters to the full alphabet, so changing the hero text never needs a new font.

A page loads only the files it uses: home 38 KB of font (display and interface), prose pages 68 KB (interface and serif), a post with code 85 KB (adds mono). Mono is used for code only.

## Rules that follow

- Home preloads the display file and the interface file. The plan said display only; with the interface file left to load after the CSS, Lighthouse measured a layout shift of 0.064 as the text swapped. Preloading both measured 0 in two runs and 0.032 in a third.
- Prose pages (About, Hire, CV, case studies, posts) preload the serif file for the same reason: layout shift fell from 0.051 to 0 on the CV page.
- `font-display: block` on the display file (3 KB, preloaded, and the hero layout depends on its exact widths), `swap` on the other four.
- The hero name is sized from a measured width: its longest line, MWENELUPEMBE, is 7.5 em wide in this file, so the CSS sets the size to column width divided by 7.56. A test checks the name fills 96 to 100 percent of the column at 320, 390, 768, 1024, 1440 and 1920 px.
- Latin only. Chichewa uses the Latin alphabet, so no other subset is expected.

## Method, to reproduce

```
pip install fonttools brotli
python -c "from fontTools.ttLib import TTFont; from fontTools.varLib import instancer; f=TTFont('archivo-latin-wdth-normal.woff2'); i=instancer.instantiateVariableFont(f,{'wdth':100,'wght':(400,800)}); i.flavor='woff2'; i.save('archivo-ui.woff2')"
```

You do not need Python to build the site: the finished files are in the repository.
