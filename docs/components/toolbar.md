# Toolbar

The row of filters and actions above the content of a screen.

## When to use

- One per screen, below the page header. Filters go on the left, actions on the right.

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `Value` | text |  |
| `Search bar` | `true` `false` | `true` |
| `Pendientes` | `true` `false` | `true` |
| `Transferir ya` | `true` `false` | `true` |
| `Importar` | `true` `false` | `true` |
| `Exportar` | `true` `false` | `true` |
| `Nuevo registro` | `true` `false` | `true` |
| `Filtro` | `true` `false` | `true` |
| `Layout` | `Filters` `Filter only` `Sync` `Sync + actions` | `Filters` |

## Tokens

| Part | Token |
| --- | --- |
| Radius | `Border radius/lg` (12) |
| Text style | `Body/sm` |

## Design decisions

**Only one `default` button.** The other actions use `outline`, so the main action of the screen is always clear.
