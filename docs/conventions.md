# Conventions

## Names

- English, sentence case, singular: `Search bar`, not `SearchBars`.
- A slash groups a family: `Table / Row`, `Table / Cell`.
- A leading dot hides a part that is not used on its own: `.Icon / Glyph`.
- Property values are lowercase: `default`, `hover`, `sm`.
- On and off are `true` and `false`.
- An arrow marks a property that depends on the one above it: `↪ Icon right`.

The interface content stays in Spanish, because the people who use the app work in Spanish.

## Properties

| Property | Answers | Values |
| --- | --- | --- |
| `Type` | What role does it have? | `default` `secondary` `outline`… |
| `Tone` | What does it mean? | `success` `warning` `danger` `neutral`… |
| `State` | What is the user doing with it? | `default` `hover` `focus` `disabled`… |
| `Size` | How big is it? | `lg` `md` `sm` |

`Tone` and `State` are separate because a warning tag can also be hovered. Mixed in one property, each combination would need its own name.

## Tokens

- Color, spacing and radius always come from a token.
- Colors in components are semantic. `Primary/500` says which green it is; `Surface/action` says what it is for.
- Chart colors are numbered, not named after a color or a meaning, so a chart never looks like it is reporting a warning.

## Content

Content that repeats or varies goes in a slot. A table row, a tab bar or a card does not limit how many items it holds.

## Where components live

Main components live on the design system pages, grouped by family. Screens only contain instances.
