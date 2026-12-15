# Sidebar Footer Manager — 規格書

**插件 ID**：`ainlee-sidebar-footer-manager`  
**套件名**：`@ainlee/dsh-sidebar-footer-manager`  
**版本**：`1.0.0`  
**DSH 相容性**：`>=0.2.2-rc.3 <0.5.0`  
**倉庫**：https://github.com/ainlee/dsh-sidebar-footer-manager

## 1. 目的

管理 DSH 側欄 footer action 區塊的顯示模式、間距、行高、可折疊狀態與可拖曳高度，提供一致且可持久化的 UI 體驗。

## 2. 功能需求

### 2.1 顯示模式

| 模式 | 行為 |
|---|---|
| `expanded` | 單欄全寬、label ellipsis、icon 18px 固定 |
| `icon-only` | 36×36 icon 按鈕、隱藏 label、icon 18px |
| `compact` | 流式排列、items 依內容寬度、wrap 至多行 |

### 2.2 可拖曳高度（所有模式）

- 拖曳把手位於 bar 同一行（settings/collapse 旁），顯示「線 + 圖示 + 線」。
- 拖曳方向：往上拖 → 變高；往下拖 → 變矮。
- 拖曳中直接寫 inline style，避免 React 重渲染抖動。
- 高度下限：`max(rowHeight + 8, naturalContentMinHeight)`，不會小於內容。
- 放開後持久化 `blockHeight` 至 `localStorage`。

### 2.3 模式/列高切換自動展開

- 若儲存高度 < 內容最小高度，自動以 CSS transition（0.18s ease）展開至最小高度並持久化。

### 2.4 可折疊

- `collapsible` 啟用折疊切換；`collapsed` 控制收合狀態。
- 折疊時隱藏所有項目，僅保留 manager host。

### 2.5 響應式

- 偵測 slot 容器寬度；rail（窄）模式不套用 layout 規則。
- wide 模式套用上述模式規則。

### 2.6 持久化

- 所有設定存於 `localStorage` key `dsh-sidebar-footer-manager:prefs`。
- 預設值：`{ mode:'compact', gap:4, rowHeight:36, blockHeight:0, collapsible:true, collapsed:false }`。

## 3. 非功能需求

- `node --check` 語法檢查通過。
- 不刪除非 temp 檔；軟刪除原則。
- 連結安裝：變更需重載 DSH Web UI。

## 4. 驗證清單

- [x] 緊湊模式高度一致（36px）
- [x] 拖曳無抖動（Playwright 量測）
- [x] 三模式皆有拖曳把手
- [x] 最小高度保護（h ≥ contentMin）
- [x] 模式切換絲滑展開
- [x] 持久化（reload 後保留）

## 5. 提交記錄

| Commit | 說明 |
|---|---|
| `11c54c2` | 穩定展開文字模式排版 + 面板 × |
| `703b502` | compact host 獨立一列 |
| `65db198` | compact 流式 + 可拖曳高度 |
| `da89e22` | 統一 compact 高度 + 把手 UX |
| `3a20b36` | 消除抖動 + 三模式一致 + 自動展開 |
