# Search bar

Filters a list as the user types.

## When to use

- Toolbars and list headers, next to filters

**Use something else when**

- the value is saved as data: `Field`

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Value` | text |  |
| `State` | `default` `hover` `open` `disabled` | `default` |
| `Size` | `md` `lg` | `md` |

## Tokens

| | `lg` | `md` |
| --- | --- | --- |
| Height | 48 | 36 |
| Padding, vertical | `Scale/300` (12) | `Scale/200` (8) |
| Padding, horizontal | `Scale/400` (16) | `Scale/300` (12) |
| Gap | `Scale/300` (12) | `Scale/200` (8) |
| Radius | `Border radius/lg` (12) | `Border radius/lg` (12) |
| Text style | `Body/lg` | `Body/md` |
| Icon | 16 | 16 |

| State | Surface | Border | Text |
| --- | --- | --- | --- |
| `default` | `Surface/input` | `Border/default-secondary` | `Text/placeholder` |
| `hover` | `Surface/input` | `Border/action-hover` | `Text/placeholder` |
| `open` | `Surface/input` | `Border/action-hover` | `Text/placeholder` |
| `disabled` | `Surface/disabled` | `Border/default-secondary` | `Text/disabled` |
