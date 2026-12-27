# KPI card

Shows one key number and what it means.

## When to use

- `default`: the main numbers of a dashboard, three at most
- `compact`: a row of supporting numbers
- `mini`: the breakdown of a total, with a color dot that matches a chart

**Use something else when**

- the number needs a chart or a table: `Chart card`

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text |  |
| `Value` | text |  |
| `Delta text` | text |  |
| `Goal label` | text |  |
| `Goal value` | text |  |
| `Icon` | icon swap |  |
| `Description` | `true` `false` | `false` |
| `Description text` | text |  |
| `Show icon` | `true` `false` | `true` |
| `Show tooltip` | `true` `false` | `true` |
| `Tone` | `success` `goal` `neutral` `warning` `danger` | `success` |
| `Size` | `default` `compact` `mini` | `default` |

## Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/500` (20) |
| Padding, horizontal | `Scale/500` (20) |
| Gap | `Scale/200` (8) |
| Radius | `Border radius/xl` (16) |
| Text style | `Label/md`, `H4` |

## Design decisions

**One card, three sizes.** The breakdown in the order screen used to be a separate component. As a size of `KPI card`, it follows the same names and tokens.

**The tone colors the change, not the number.** The value stays in the heading color, so numbers can be compared across cards.
