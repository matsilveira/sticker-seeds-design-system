# Sidebar

The main navigation.

The sidebar keeps the dark theme when the app is in light.

## When to use

- Once per screen, on the left

**Use something else when**

- switching views inside one page: `Tabs`

## Sidebar

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Collapsed` | `false` `true` | `false` |

### Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/300` (12) |
| Padding, horizontal | `Scale/400` (16) |
| Radius | `Border radius/xl` (16) |

## Sidebar / Section

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Section label` | text |  |
| `Leading icon` | icon swap |  |
| `Submenu items` | slot |  |
| `State` | `default` `hover` `active` `disabled` | `default` |
| `Type` | `closed` `opened` `collapsed` | `closed` |

### Tokens

| Part | Token |
| --- | --- |
| Gap | `Scale/100` (4) |
| Text style | `Label/md` |

## Sidebar / Sub item

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text |  |
| `Leading icon` | icon swap |  |
| `State` | `default` `hover` `active` | `default` |

### Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/200` (8) |
| Gap | `Scale/200` (8) |
| Text style | `Label/md` |

| State | Surface | Border | Text |
| --- | --- | --- | --- |
| `default` | `Surface/container` | none | `Text/body` |
| `hover` | `Surface/hover` | none | `Text/body` |
| `active` | `Surface/action-hover` | none | `Text/on-action` |

## Design decisions

**Groups are open by default.** Closed groups made the menu shorter but added a click to every task. Open groups keep each page one click away, organized by subject.
