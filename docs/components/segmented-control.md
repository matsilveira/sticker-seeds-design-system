# Segmented control

Switches between a few fixed options, all visible at once.

## When to use

- Two to four short options, such as 21%, 7% and 0%

**Use something else when**

- the options are pages: `Tabs`
- there are more options: `Select`

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Options` | slot |  |

## Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |
| Padding, horizontal | `Scale/200` (8) |
| Gap | `Scale/100` (4) |
| Radius | `Border radius/lg` (12) |

## Segmented control / Item

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text |  |
| `Show icon` | `true` `false` | `false` |
| `Icon` | icon swap |  |
| `Type` | `inactive` `neutral` `active` `warning` `danger` `disabled` `selected` | `inactive` |

### Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |
| Padding, horizontal | `Scale/300` (12) |
| Gap | `Scale/100` (4) |
| Radius | `Border radius/md` (8) |
| Text style | `Label/md` |

| Type | Surface | Border | Text |
| --- | --- | --- | --- |
| `inactive` | none | none | `Text/body` |
| `neutral` | `Surface/container` | `Border/default-secondary` | `Text/body` |
| `active` | `Surface/action` | `Border/action` | `Text/on-action` |
| `warning` | `Surface/warning` | `Border/warning` | `Text/warning` |
| `danger` | `Surface/error` | `Border/danger` | `Text/danger` |
| `disabled` | none | none | `Text/disabled` |
| `selected` | `Surface/selected` | `Border/action` | `Text/on-action` |
