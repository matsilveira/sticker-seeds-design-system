# Table

Rows and cells for lists of records.

`Table / Row` holds `Table / Cell` instances in a slot, so each table chooses its own columns.

## When to use

- Records with several attributes the user compares or edits

**Use something else when**

- records that move through stages: `Kanban`

## Table / Row

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Cells` | slot |  |
| `Type` | `header` `body` | `header` |
| `State` | `default` `hover` `selected` `disabled` | `default` |

### Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |

| Type | State | Surface | Border | Text |
| --- | --- | --- | --- | --- |
| `header` | `default` | none | `Border/subtle` | `Text/secondary` |
| `body` | `default` | none | `Border/subtle` | `Text/body` |
| `body` | `hover` | `Surface/hover` | `Border/subtle` | `Text/body` |
| `body` | `selected` | `Surface/selected` | `Border/subtle` | none |
| `body` | `disabled` | none | `Border/subtle` | none |

## Table / Cell

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Value` | text |  |
| `Show actions` | `true` `false` | `false` |
| `Show icon` | `true` `false` | `false` |
| `Icon` | icon swap |  |
| `Type` | `header` `text` `strong` `muted` `tag` `select` `checkbox` `status` `actions` | `header` |
| `Align` | `left` `right` | `left` |
| `Sorted` | `false` `true` | `false` |

### Tokens

| Part | Token |
| --- | --- |
| Gap | `Scale/200` (8) |
| Text style | `Body/sm` |

| Type | Surface | Border | Text |
| --- | --- | --- | --- |
| `header` | none | none | `Text/secondary` |
| `text` | none | none | `Text/body` |
| `strong` | none | none | `Text/heading` |
| `muted` | none | none | `Text/secondary` |
| `tag` | none | none | `Text/on-action` |
| `select` | none | none | `Text/heading` |
| `checkbox` | none | none | none |
| `status` | none | none | `Text/success` |
| `actions` | none | none | none |

## Design decisions

**Body rows are always 48 high.** Long names stay on one line instead of growing the row, so more records fit on the screen.

**Numbers align right,** so digits line up and can be compared.
