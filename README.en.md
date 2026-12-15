# @ainlee/dsh-sidebar-footer-manager

[繁體中文（預設）](README.md) | English

Manage the **DeepSeek Harness (DSH)** sidebar footer action area: icon-only, compact spacing, collapse, and responsive layout — with resizable height and persistent settings.

## Features

- **Three display modes**
  - **Expanded (text)**: single-column, full-width items with ellipsized labels; 18px icons.
  - **Icon-only**: 36×36 icon buttons, labels hidden; 18px icons.
  - **Compact**: flow layout, items sized to their content, wrapping to multiple rows.
- **Resizable height** (all modes): drag the handle to adjust the footer block height; persisted to `localStorage`.
- **Auto-expand to content minimum**: when switching modes or row height, if the stored height is smaller than the natural content height, the panel smoothly animates to the minimum.
- **Collapsible footer**: optional collapse/expand with a chevron toggle.
- **Responsive to sidebar width**: rail (narrow) mode is left untouched; wide mode applies layout rules.
- **Row-height normalization**: all items share a consistent row height (`--dsh-sfm-row-h`).
- **Settings persisted** in `localStorage` (`dsh-sidebar-footer-manager:prefs`).

## Installation

Install from the DSH plugin market, or install manually in your DSH profile.

## Settings (via in-panel UI)

| Setting | Key | Default | Description |
|---|---|---|---|
| Mode | `mode` | `compact` | `expanded` / `icon-only` / `compact` |
| Gap | `gap` | `4` | Gap between items (px) |
| Row height | `rowHeight` | `36` | Item row height (px) |
| Collapsible | `collapsible` | `true` | Enable collapse toggle |
| Collapsed | `collapsed` | `false` | Collapsed state |
| Block height | `blockHeight` | `0` | Resized height (0 = auto) |

## Development

```bash
node --check lib/index.js
node --check lib/client.js
```

## Plugin structure

- `lib/index.js` — host plugin (client-side only).
- `lib/client.js` — web client module, injects the sidebar footer manager into `sidebar.footer.action`.
- `cordis.patch.yml` — bundle patch.
- `icon.svg` — plugin icon.
- `README.md` / `LICENSE`.

## Notes

- Client-side plugin: UI management is handled by `./client.js`.
- Link-installed: changes to `lib/client.js` require a DSH Web UI reload (or restart) to take effect.
- Dragging height does not shrink below the natural content height.

## License

[MIT](./LICENSE)
