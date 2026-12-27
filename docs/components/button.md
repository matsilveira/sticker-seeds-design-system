# Button

Triggers an action. The label says what happens when it is pressed.

![Button variants](../images/button.png)

*Columns: `default`, `hover`, `focus`, `disabled`. Rows, in `lg`, `md` and `sm`: `default`, `secondary`, `outline`, `ghost`, `destructive`.*

## When to use

| Type | Use it for | In app-ss |
| --- | --- | --- |
| `default` | The main action of a screen, panel or card | Nuevo registro, Guardar nueva versión |
| `secondary` | An action that adds to the content of a card | Nuevo producto, Añadir |
| `outline` | Toolbar actions that sit next to a main action | Importar, Exportar, Transferir ya |
| `ghost` | Low-emphasis actions | Website only |
| `destructive` | Removing data | Eliminar |

| Size | Use it for | In app-ss |
| --- | --- | --- |
| `lg` | The single main action of a panel | Copiar presupuesto, Crear pedido |
| `md` | Toolbars | Nuevo registro, Exportar |
| `sm` | Inside cards | Guardar nueva versión, Eliminar |

**Use something else when**

- the action has an icon and no label: `Button / Icon`
- the user moves between views: `Tabs`
- the user picks one of a few options: `Segmented control`

## Anatomy

1. **Container**
2. **`icon-left`** (optional), an `Icon` instance
3. **Label**
4. **`icon-right`** (optional), an `Icon` instance

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Label` | text | |
| `Icon left` | `true` `false` | `true` |
| `Icon right` | `true` `false` | `true` |
| `Type` | `default` `secondary` `outline` `ghost` `destructive` | `default` |
| `State` | `default` `hover` `focus` `disabled` | `default` |
| `Size` | `lg` `md` `sm` | `lg` |

To change an icon, select the nested `Icon` instance.

## Tokens

### Size

| | `lg` | `md` | `sm` |
| --- | --- | --- | --- |
| Height | 48 | 36 | 32 |
| Padding, vertical | `Scale/300` (12) | `Scale/200` (8) | `Scale/200` (8) |
| Padding, horizontal | `Scale/400` (16) | `Scale/300` (12) | `Scale/300` (12) |
| Gap | `Scale/300` (12) | `Scale/200` (8) | `Scale/100` (4) |
| Radius | `Border radius/xl` (16) | `Border radius/lg` (12) | `Border radius/md` (8) |
| Text style | `Label/lg` | `Label/md` | `Label/sm` |
| Icon | 24 | 20 | 16 |

### Color

| Type | State | Surface | Border | Text | Shadow |
| --- | --- | --- | --- | --- | --- |
| `default` | default | `Surface/action` | `Border/action` | `Text/on-action` | `Shadow/action` |
| | hover | `Surface/action-hover` | `Border/action-hover` | `Text/on-action-hover` | `Shadow/action` |
| `secondary` | default | `Surface/action-subtle` | `Border/action` | `Text/action` | `Shadow/action` |
| | hover | `Surface/action-hover-light` | `Border/action-hover` | `Text/action-hover` | `Shadow/action` |
| `outline` | default | `Surface/container` | `Border/default-secondary` | `Text/body` | none |
| | hover | `Surface/hover` | `Border/default-secondary` | `Text/heading` | none |
| `ghost` | default | none | none | `Text/body` | none |
| | hover | none | none | `Text/heading` | none |
| `destructive` | default | `Surface/danger` | `Border/danger` | `Text/danger` | `Shadow/danger` |
| | hover | `Surface/danger-hover` | `Border/danger` | `Text/danger-hover` | `Shadow/danger` |

- **Focus** keeps the default colors and adds a focus ring.
- **Disabled** uses `Surface/disabled`, `Border/disabled`, `Text/disabled` and `Shadow/disabled`. `outline` has no shadow; `ghost` only changes its text.

## Width

- **Hug** by default: toolbars, card headers, rows of actions.
- **Fill** when it is the single main action of a narrow panel, such as Copiar presupuesto.

## Design decisions

**Icons follow the line height of the label.** Each size pairs its icon with the label's line height (24, 20, 16), so adding an icon never changes the button's height.

**Buttons inside cards are smaller than the inputs around them.** The form is the content, so its actions use `sm` and stay below the fields in the hierarchy.

**Secondary has a light green background.** In the light theme it used to be white, so next to a field it looked like another input, and it was hard to tell from `outline`. The background is one step lighter than the color of selected items, so the button does not read as a selected option.

**Save buttons are enabled only after a change.** Configuración has 11 cards, each with its own Guardar nueva versión. When all of them were green, none stood out. Now each one starts `disabled` and turns `default` when a value in its card changes, so the only green buttons are the ones with something to save.

## Button / Icon

The same button without a label, for actions the icon explains on its own, such as close or edit. Give it an accessible name in code.

### Properties

| Property | Values | Default |
| --- | --- | --- |
| `State` | `default` `hover` `focus` `disabled` | `default` |
| `Type` | `default` `secondary` `ghost` `destructive` | `default` |
| `Size` | `lg` `md` `sm` | `lg` |

### Tokens

| | `lg` | `md` | `sm` |
| --- | --- | --- | --- |
| Height and width | 48 | 36 | 32 |
| Padding | `Scale/300` (12) | `Scale/200` (8) | `Scale/200` (8) |
| Radius | `Border radius/xl` (16) | `Border radius/lg` (12) | `Border radius/md` (8) |
| Icon | 24 | 20 | 16 |

The colors of each type are the same as in Button.
