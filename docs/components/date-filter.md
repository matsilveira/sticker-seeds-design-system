# Date filter

Sets the period shown on the whole screen.

## When to use

- The page header, when the content depends on a period

**Use something else when**

- the date is a value in a form: `Field` with a calendar icon

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text |  |
| `State` | `default` `hover` `disabled` | `default` |

## Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/300` (12) |
| Padding, horizontal | `Scale/500` (20) |
| Gap | `Scale/300` (12) |
| Text style | `Label/md` |

| State | Surface | Border | Text |
| --- | --- | --- | --- |
| `default` | `Surface/container` | none | `Text/body` |
| `hover` | `Surface/container` | `Border/action-hover` | `Text/body` |
| `disabled` | `Surface/container` | none | `Text/body` |
