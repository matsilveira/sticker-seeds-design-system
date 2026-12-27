# Field

The base of every text input, plus the pieces built on it: `Input`, `Input / Number` and `Label`.

## When to use

- `Field` on its own inside a table, a toolbar or another component
- `Input` in forms: it adds a label above and a hint below
- `Input / Number` for a quantity changed in small steps

**Use something else when**

- the user picks from a list: `Select`
- the user filters a list by typing: `Search bar`

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Value` | text |  |
| `↪ Icon left` | icon swap |  |
| `Icon left` | `true` `false` | `true` |
| `Icon right` | `true` `false` | `false` |
| `↪ Icon right` | icon swap |  |
| `State` | `default` `hover` `focus` `disabled` | `default` |
| `Filled` | `false` `true` | `false` |
| `Error` | `false` `true` | `false` |
| `Size` | `sm` `md` `lg` | `sm` |

## Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |
| Padding, horizontal | `Scale/300` (12) |
| Gap | `Scale/200` (8) |
| Radius | `Border radius/lg` (12) |
| Text style | `Body/sm` |

Heights: `lg` 48, `md` 36, `sm` 32.

| State | Filled | Error | Surface | Border | Text |
| --- | --- | --- | --- | --- | --- |
| `default` | `false` | `false` | `Surface/input` | `Border/default-secondary` | `Text/placeholder` |
| `hover` | `false` | `false` | `Surface/input` | `Border/action-hover` | `Text/placeholder` |
| `focus` | `false` | `false` | `Surface/input` | `Border/focus` | `Text/placeholder` |
| `disabled` | `false` | `false` | `Surface/disabled` | `Border/disabled` | `Text/disabled` |
| `default` | `true` | `false` | `Surface/input` | `Border/default-secondary` | `Text/heading` |
| `hover` | `true` | `false` | `Surface/input` | `Border/action-hover` | `Text/body` |
| `focus` | `true` | `false` | `Surface/input` | `Border/focus` | `Text/body` |
| `disabled` | `true` | `false` | `Surface/disabled` | `Border/disabled` | `Text/disabled` |
| `default` | `false` | `true` | `Surface/input` | `Border/error` | `Text/placeholder` |
| `hover` | `false` | `true` | `Surface/input` | `Border/error` | `Text/placeholder` |
| `focus` | `false` | `true` | `Surface/input` | `Border/error` | `Text/placeholder` |
| `disabled` | `false` | `true` | `Surface/disabled` | `Border/disabled` | `Text/disabled` |
| `default` | `true` | `true` | `Surface/input` | `Border/error` | `Text/body` |
| `hover` | `true` | `true` | `Surface/input` | `Border/error` | `Text/body` |
| `focus` | `true` | `true` | `Surface/input` | `Border/error` | `Text/body` |
| `disabled` | `true` | `true` | `Surface/disabled` | `Border/disabled` | `Text/disabled` |

## Input

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Hint` | `true` `false` | `false` |
| `Hint text` | text |  |
| `Hint copy` | `true` `false` | `false` |
| `↪ Hint copy` | text |  |
| `Multiline` | `false` `true` | `false` |
| `Error` | `false` `true` | `false` |

### Tokens

| Part | Token |
| --- | --- |
| Gap | `Scale/100` (4) |
| Text style | `Body/sm` |

## Input / Number

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Value` | text |  |
| `State` | `default` `hover` `focus` `disabled` | `default` |

### Tokens

| Part | Token |
| --- | --- |
| Padding, horizontal | `Scale/200` (8) |
| Gap | `Scale/200` (8) |
| Radius | `Border radius/xl` (16) |
| Text style | `Body/lg` |

| State | Surface | Border | Text |
| --- | --- | --- | --- |
| `default` | `Surface/input` | `Border/default-secondary` | `Text/body` |
| `hover` | `Surface/input` | `Border/action-hover` | `Text/body` |
| `focus` | `Surface/input` | `Border/focus` | `Text/body` |
| `disabled` | `Surface/disabled` | `Border/disabled` | `Text/disabled` |

## Label

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Value` | text |  |
| `Emoji` | `true` `false` | `true` |
| `Required` | `true` `false` | `true` |
| `Tooltip` | `true` `false` | `true` |
| `↪ Emoji` | icon swap |  |
| `State` | `default` `disabled` | `default` |
| `Size` | `md` `sm` `lg` | `sm` |

### Tokens

| Part | Token |
| --- | --- |
| Gap | `Scale/200` (8) |
| Text style | `Caption/md` |

## Design decisions

**A filled field changes its text, not its border.** The border is reserved for hover, focus and error, so a form full of data stays calm and an error stands out.

**Required fields are marked on the label.** `Required` adds a red asterisk, so the field itself keeps the same look.
