# Sticker Seeds Design System

Design tokens and (soon) UI components for [Sticker Seeds](https://stickerseeds.es) — the customer-facing site and the internal operations app (app-ss).

Figma is the source of truth for design decisions. This repository turns them into code.

```
Figma variables ──► tokens/*.tokens.json ──► Style Dictionary ──► build/tokens.css
  (design)             (DTCG 2025.10)          (npm run tokens)      build/tokens.js
                                                                        │
                                                                        ▼
                                                              products (app-ss, site)
```

## Token architecture

Three layers, each one only referencing the layer below it:

| Layer | File | Example | Used by |
|---|---|---|---|
| **Brand** (primitives) | `brand.tokens.json` | `brand.Dark Green.700`, `brand.Scale.400` | Other tokens only, plus spacing |
| **Alias** (palette roles + radius, border, font) | `alias.tokens.json` | `Neutral.700`, `Border radius.lg` | Semantic tokens and components |
| **Semantic** (intent) | `semantic.tokens.json` | `Surface.disabled`, `Text.danger` | Components |
| **Responsive** (desktop / mobile) | `responsive.*.tokens.json` | `H1.font size` | Typography |

Rules of thumb:

- Components use **semantic** colors, never brand colors directly.
- Spacing uses the `brand.Scale` steps (`--brand-scale-400` = 16px). Step names are positions on the scale, not multipliers.
- Radius: `sm` 4 · `md` 8 · `lg` 12 · `xl` 16 · `full` 9999.
- `danger` = destructive action (delete). `error` = feedback state (invalid field). The values may match; the meaning doesn't.

## Using the tokens

```css
@import 'sticker-seeds-design-system/build/tokens.css';

.button-danger {
  background: var(--surface-danger);
  color: var(--text-danger);
  border: 1px solid var(--border-danger);
  border-radius: var(--border-radius-md);
  padding: var(--brand-scale-200) var(--brand-scale-300);
}
```

Mobile values (the `responsive` collection) switch automatically below 767px.

## Updating tokens after a change in Figma

1. **Export from Figma** with the plugin in `/figma-plugin` (first time only: Figma desktop → *Plugins → Development → Import plugin from manifest…* → choose `figma-plugin/manifest.json`).
   Run it in the design file and click **Download all**.
2. **Replace** the files in `tokens/` with the downloaded ones.
3. **Commit and push** to `main` (or open a pull request to review the diff first — the diff shows exactly which design decisions changed).
4. The **Build tokens** GitHub Action regenerates `build/tokens.css` and `build/tokens.js` and commits them.

To build locally instead: `npm install` then `npm run tokens`.

> Figma's native *Export variables* also produces DTCG files, but its file layout and naming haven't been tested against this build. The plugin guarantees the structure the build expects (including the `brand` namespace that keeps references between collections unique).

## Repository layout

```
tokens/            DTCG token files (exported from Figma — don't edit by hand)
build/             generated CSS and JS (committed by CI — don't edit by hand)
scripts/           build-tokens.mjs (Style Dictionary config)
figma-plugin/      development plugin that exports the tokens
src/               React playground for components (in progress)
```

## Roadmap

- [x] Tokens: brand, alias, semantic, responsive
- [x] Token pipeline: Figma → DTCG JSON → CSS/JS, automated with GitHub Actions
- [ ] Typography styles as composite tokens
- [ ] Components in React (Button first: types × states × sizes lg/md/sm)
- [ ] Consume the tokens in app-ss
