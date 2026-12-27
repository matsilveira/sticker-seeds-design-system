# Tag

Labels an item with a short piece of information: a category, a status or an ID.

![Tag variants](../images/tag.png)

*Columns: `default`, `neutral`, `success`, `warning`, `danger`, `violet`, `orange`, `pink`, `blue`, `militar`. Rows: `default`, `active`, `hover`, `copied`, `disabled`.*

## When to use

| Tone | Use it for | In app-ss |
| --- | --- | --- |
| `default` | Counters | 8 pedidos, 9 registros |
| `neutral` | IDs, and information that needs no follow-up | #34272, No existe |
| `success` | Something is complete or correct | Factura enviada |
| `warning` | Something to check or come back to | Pendiente, ≈ 0,00 |
| `danger` | Something is wrong and needs action | Not used yet |
| `blue` `violet` `orange` `pink` `militar` | Categories, one color per family | Materiales, Envíos, Comisiones |

**Use something else when**

- it labels a product on a kanban card: `Tag / Card`
- it shows how long an order has been waiting: `Tag / Age`
- pressing it triggers an action other than copying: `Button`

## Anatomy

1. **Container**
2. **Label**
3. **Icon right** (optional)

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text | `Label` |
| `Icon right` | `true` `false` | `true` |
| `↪ Icon right` | icon swap | `help` |
| `Tone` | `default` `neutral` `success` `warning` `danger` `blue` `violet` `orange` `pink` `militar` | `default` |
| `State` | `default` `active` `hover` `copied` `disabled` | `default` |

## States

| State | What changes |
| --- | --- |
| `active` | Plain surface; the tone moves to the border and, for semantic tones, the text |
| `hover` | The label is replaced by a clipboard icon: the tag can be copied |
| `copied` | The clipboard becomes a check |
| `disabled` | Looks the same in every tone |

`hover` and `copied` apply only to tags that can be copied, such as order IDs. In code, keep the tag's width fixed while the icon replaces the label, so the layout does not shift.

## Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/100` (4) |
| Padding, horizontal | `Scale/300` (12) |
| Gap | `Scale/200` (8) |
| Radius | `Border radius/full` |
| Text style | `Label/sm` |

### Color, default state

| Tone | Surface | Border | Text |
| --- | --- | --- | --- |
| `default` | `Surface/action` | none | `Text/on-action` |
| `neutral` | `Surface/page` | `Border/subtle` | `Text/body` |
| `success` | `Surface/success` | `Border/success` | `Text/success` |
| `warning` | `Surface/warning` | `Border/warning` | `Text/warning` |
| `danger` | `Surface/danger-hover` | `Border/danger` | `Text/danger-hover` |
| `blue` | `Surface/chart-3` | none | `Text/heading` |
| `violet` | `Surface/chart-5` | none | `Text/heading` |
| `orange` | `Surface/chart-4` | none | `Text/heading` |
| `pink` | `Surface/chart-6` | none | `Text/heading` |
| `militar` | `Surface/chart-other` | none | `Text/heading` |

- **The icon** always takes the color of the text, so it stays visible in every tone.
- **Active** uses `Surface/default-secondary` in every tone.
- **Disabled** uses `Surface/disabled`, `Border/disabled` and `Text/disabled`.

## Design decisions

**Tone and State are separate properties.** Tag used to have a single `State` property with 14 values that mixed color, meaning and interaction, such as `success`, `neutral-hover` and `coloured-blue`. Now `Tone` says what the tag means and `State` says what the user is doing with it. Every combination exists, and the names map directly to props in code.

**Color means there is something to follow up.** The same invoice information appears on two screens. In Gastos variables it is a status the user comes back to update before the quarter closes, so Pendiente is `warning` and Factura enviada is `success`. An expense that will never have an invoice (No existe) needs no action, so it is `neutral`. In Costes fijos it is only a fact about the record, so it stays `neutral`. The labels differ too: Pendiente and Factura enviada describe a process, Con factura and Sin factura describe a fact.

**Category colors come from the chart palette.** A category can keep the same color in a table and in a chart, without a second set of color tokens.

**Expense categories are colored by family.** The app can have more than 20 categories, and that many colors would be impossible to tell apart. Each color stands for a family, and a new category takes the color of the family it belongs to. The label identifies the category; the color groups it.

| Family | Tone | Categories |
| --- | --- | --- |
| Production | `blue` | Materiales, Producción |
| Shipping | `violet` | Envíos, Packaging |
| Fees | `orange` | Comisiones |
| Overhead | `militar` | Alquiler, Tecnología, Contabilidad |
| Other | `neutral` | Otros |

`pink` is free for a future family.

## Tag / Card

Labels a product on a kanban card. The number points to the chart palette, not to a meaning.

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text |  |
| `Color` | `1` `2` `3` `4` `5` `6` | `1` |
| `Size` | `md` `lg` `sm` | `sm` |

### Tokens

| | `lg` | `md` | `sm` |
| --- | --- | --- | --- |
| Height | 28 | 24 | 24 |
| Padding, vertical | `Scale/100` (4) | `Scale/100` (4) | `Scale/100` (4) |
| Padding, horizontal | `Scale/200` (8) | `Scale/200` (8) | `Scale/100` (4) |
| Radius | `Border radius/md` (8) | `Border radius/sm` (4) | `Border radius/sm` (4) |
| Text style | `Caption/lg` | `Caption/md` | `Caption/sm` |

| Color | Surface | Border | Text |
| --- | --- | --- | --- |
| `1` | `Surface/chart-1` | none | `Text/heading` |
| `2` | `Surface/chart-2` | none | `Text/heading` |
| `3` | `Surface/chart-3` | none | `Text/heading` |
| `4` | `Surface/chart-4` | none | `Text/heading` |
| `5` | `Surface/chart-5` | none | `Text/heading` |
| `6` | `Surface/chart-6` | none | `Text/heading` |

## Tag / Age

Shows how long an order has been waiting.

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text |  |
| `Age` | `1-2d` `3d` `4d+` | `1-2d` |
| `Size` | `md` `lg` `sm` | `sm` |

### Tokens

| | `lg` | `md` | `sm` |
| --- | --- | --- | --- |
| Height | 28 | 24 | 24 |
| Padding | `Scale/100` (4) | `Scale/100` (4) | `Scale/100` (4) |
| Gap | `Scale/100` (4) | `Scale/100` (4) | `Scale/100` (4) |
| Radius | `Border radius/md` (8) | `Border radius/sm` (4) | `Border radius/sm` (4) |
| Text style | `Caption/lg` | `Caption/md` | `Caption/sm` |
| Icon | 16 | 14 | 12 |

| Age | Surface | Border | Text |
| --- | --- | --- | --- |
| `1-2d` | none | none | `Text/body` |
| `3d` | `Surface/warning` | none | `Text/warning` |
| `4d+` | `Surface/danger` | none | `Text/danger` |
