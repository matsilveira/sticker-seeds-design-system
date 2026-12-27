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

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |
| Padding, horizontal | `Scale/300` (12) |
| Radius | `Border radius/lg` (12) |
| Text style | `Body/md` |

Heights: `lg` 48, `md` 36.

| State | Surface | Border | Text |
| --- | --- | --- | --- |
| `default` | `Surface/input` | `Border/default-secondary` | `Text/placeholder` |
| `hover` | `Surface/input` | `Border/action-hover` | `Text/placeholder` |
| `open` | `Surface/input` | `Border/action-hover` | `Text/placeholder` |
| `disabled` | `Surface/disabled` | `Border/default-secondary` | `Text/disabled` |
