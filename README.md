# @ainlee/dsh-sidebar-footer-manager

繁體中文（預設） | [English](README.en.md)

管理 **DeepSeek Harness (DSH)** 側欄底部 action 區塊：緊湊/展開/僅圖示模式、可拖曳高度、可折疊與響應式佈局。

## 功能特色

- **三種顯示模式**
  - **展開（文字）**：單欄全寬、label 自動省略（ellipsis）、icon 18px 固定。
  - **僅圖示**：36×36 icon 按鈕、隱藏 label、icon 18px。
  - **緊湊**：流式排列、items 依內容寬度、自動換行至多行。
- **可拖曳高度**（所有模式）：按住把手拖曳調整底部區塊高度；設定持久化至 `localStorage`。
- **自動展開至內容最小高度**：切換模式或列高時，若儲存高度小於內容自然高度，面板以絲滑動畫自動展開。
- **可折疊 footer**：可選的折疊/展開切換（chevron）。
- **響應式**：偵測 slot 容器寬度；rail（窄）模式不套用 layout 規則。
- **行高統一**：所有 items 共用同一行高（`--dsh-sfm-row-h`）。
- **設定持久化**：存於 `localStorage`（`dsh-sidebar-footer-manager:prefs`）。

## 安裝

從 DSH 插件市場安裝，或手動安裝至 DSH profile。

## 設定（透過面板 UI）

| 設定 | Key | 預設值 | 說明 |
|---|---|---|---|
| 模式 | `mode` | `compact` | `expanded` / `icon-only` / `compact` |
| 間距 | `gap` | `4` | items 間距（px） |
| 行高 | `rowHeight` | `36` | item 行高（px） |
| 可折疊 | `collapsible` | `true` | 啟用折疊切換 |
| 已折疊 | `collapsed` | `false` | 折疊狀態 |
| 區塊高度 | `blockHeight` | `0` | 拖曳後的高度（0 = 自動） |

## 開發

```bash
node --check lib/index.js
node --check lib/client.js
```

## 插件結構

- `lib/index.js` — host plugin（client-side only）。
- `lib/client.js` — web client module，注入 `sidebar.footer.action`。
- `cordis.patch.yml` — bundle patch。
- `icon.svg` — 插件圖示。
- `README.md` / `LICENSE`。

## 注意事項

- Client-side plugin：UI 管理由 `./client.js` 處理。
- 連結安裝：修改 `lib/client.js` 後需重載 DSH Web UI（或重啟）才生效。
- 拖曳高度不會低於內容的自然最小高度。

## License

[MIT](./LICENSE)
