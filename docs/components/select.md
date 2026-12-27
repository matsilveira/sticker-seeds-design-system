# Select

Picks one option from a list.

## When to use

- Five or more options, or options that change over time

**Use something else when**

- two to four fixed options: `Segmented control`
- an on/off choice: `Checkbox`

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Value` | text |  |
| `State` | `default` `hover` `open` `disabled` | `default` |
| `Filled` | `true` `false` | `false` |
| `Size` | `md` `lg` | `md` |

## Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |
| Padding, horizontal | `Scale/300` (12) |
| Radius | `Border radius/lg` (12) |
| Text style | `Body/md` |

Heights: `lg` 48, `md` 36.

| State | Filled | Surface | Border | Text |
| --- | --- | --- | --- | --- |
| `default` | `false` | `Surface/input` | `Border/default-secondary` | `Text/body` |
| `hover` | `false` | `Surface/input` | `Border/action-hover` | `Text/body` |
| `open` | `false` | `Surface/input` | `Border/action-hover` | `Text/body` |
| `disabled` | `false` | `Surface/disabled` | `Border/default-secondary` | `Text/disabled` |
| `default` | `true` | `Surface/input` | `Border/default-secondary` | `Text/heading` |
| `hover` | `true` | `Surface/input` | `Border/action-hover` | `Text/heading` |
| `open` | `true` | `Surface/input` | `Border/action-hover` | `Text/heading` |
| `disabled` | `true` | `Surface/disabled` | `Border/default-secondary` | `Text/disabled` |
