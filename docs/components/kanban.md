# Kanban

Columns and cards that show where each order is in production.

## When to use

- Orders that move through stages

**Use something else when**

- records without stages: `Table`

## Kanban / Column

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Title` | text |  |
| `Count` | text |  |
| `Cards` | slot |  |
| `Show collapse icon` | `true` `false` | `false` |
| `State` | `open` `collapsed` | `open` |
| `Stage` | `new` `test` `printing` `finishing` `ready` | `new` |

### Tokens

| Part | Token |
| --- | --- |
| Radius | `Border radius/xl` (16) |
| Text style | `Body/lg`, `Label/md`, `Caption/lg` |

## Kanban / Card

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Name` | text |  |
| `Quantity` | text |  |
| `Progress text` | text |  |
| `Due label` | text |  |
| `Done` | `true` `false` | `false` |
| `Tags` | slot |  |
| `Image` | `true` `false` | `true` |
| `Due` | `default` `soon` `late` | `default` |
| `Progress` | `empty` `partial` `complete` | `empty` |

### Tokens

| Part | Token |
| --- | --- |
| Radius | `Border radius/lg` (12) |

## Design decisions

**Columns can collapse.** Listo grows without limit and is rarely read, so it can shrink to a narrow bar with its count.

**Dates are relative and change color.** The question in production is what is due next, so the card says Mañana instead of a date.
