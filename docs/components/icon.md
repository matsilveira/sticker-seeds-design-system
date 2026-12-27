# Icon

A frame that sets the size and color of a glyph.

## When to use

- Any icon in the system. Size and color come from `Icon`; the drawing comes from `.Icon / Glyph`.

**Use something else when**

- You are about to place a glyph directly: `.Icon / Glyph` is hidden from the assets panel on purpose.

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Icon` | icon swap |  |
| `Size` | `12` `14` `16` `20` `24` | `12` |
| `Color` | `body` `default` `warning` `danger` `success` | `body` |

## Design decisions

**The drawing and the frame are separate.** Swapping a glyph never changes its size or color, and every icon follows the same scale.

**The icon size matches the line height of the text next to it:** 24 with `lg`, 20 with `md`, 16 with `sm`.
