# Chart card

The container for charts, tables and form sections.

## When to use

- Any block of content with a title

**Use something else when**

- the block can be closed: `Expandable card`
- the content is a single number: `KPI card`

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Title` | text |  |
| `Show label` | `true` `false` | `true` |
| `Show checkbox` | `true` `false` | `false` |
| `Show select` | `true` `false` | `true` |
| `Content` | slot |  |
| `Show button` | `true` `false` | `false` |
| `Show icon` | `true` `false` | `false` |

## Tokens

| Part | Token |
| --- | --- |
| Radius | `Border radius/xl` (16) |

## Design decisions

**The content is a slot.** The card owns the title, the spacing and the actions, and knows nothing about what goes inside. That is why the same component holds charts, tables and forms.
