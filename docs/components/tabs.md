# Tabs

Switches between views of the same page.

## When to use

- Related views that share a title, such as the four views of Rentabilidad

**Use something else when**

- different sections of the app: `Sidebar`
- two to four values in a form: `Segmented control`

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Items` | slot |  |

## Tabs / Item

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text |  |
| `State` | `active` `default` | `active` |

### Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |
| Padding, horizontal | `Scale/400` (16) |
| Text style | `Label/md` |

| State | Surface | Border | Text |
| --- | --- | --- | --- |
| `active` | none | `Border/action` | `Text/action` |
| `default` | none | none | `Text/heading` |

## Design decisions

**Items go in a slot.** The first version had four fixed labels. Now a page uses as many tabs as it needs.
