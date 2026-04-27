## Why

個人品牌站需要一個專案展示區，讓訪客能快速了解我的作品能力。現有網站只有 Hero Section 和 Navigation，需要增加專案區塊提升網站完整性與專業度。

## What Changes

### 新增功能
- 在 Hero Section 下方新增 Projects Section
- 卡片式佈局展示專案，每張卡片包含：
  - 專案截圖
  - 專案名稱
  - 專案簡述
  - GitHub 連結
- 最少展示 4 個專案
- 卡片懸浮時有微特效（縮放、陰影增強）

### 修改功能
- Hero Section 的 CTA 按鈕錨點現已跳轉到新的 Projects Section（#projects）

## Capabilities

### New Capabilities
- `project-showcase`: 專案展示區 - 包含專案卡片的佈局、內容結構、微特效行為

### Modified Capabilities
- `hero-section`: CTA 按鈕的錨點目標（已確認 spec 中已定義為 #projects，無需變更規格）

## Impact

- **受影響代碼**：
  - `src/App.tsx`：新增 Projects Section 結構
  - `src/components/`：可能需要新增 `ProjectCard.tsx` 元件
  - `src/index.css`：需確認 scroll-behavior 已設定

- **依賴**：
  - Hero Section 的 CTA 按鈕已指向 `#projects`
  - NavigationBar 的 Projects 連結已指向 `#projects`
