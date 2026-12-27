# Upload

Receives files by drag and drop or from the computer.

## When to use

- Adding one or more files to an order or an import

## Properties

| Property | Values | Default |
| --- | --- | --- |
| `State` | `default` `hover` `disabled` `uploaded` | `default` |

## Tokens

| Part | Token |
| --- | --- |
| Padding, vertical | `Scale/600` (24) |
| Padding, horizontal | `Scale/500` (20) |
| Gap | `Scale/400` (16) |
| Radius | `Border radius/xl` (16) |
| Text style | `Body/lg`, `Caption/lg` |

| State | Surface | Border | Text |
| --- | --- | --- | --- |
| `default` | `Surface/page` | `Border/default` | `Text/body` |
| `uploaded` | `Surface/page` | `Border/default` | `Text/body` |
| `hover` | `Surface/page` | `Border/action-hover` | `Text/body` |
| `disabled` | `Surface/disabled` | `Border/disabled` | `Text/disabled` |
