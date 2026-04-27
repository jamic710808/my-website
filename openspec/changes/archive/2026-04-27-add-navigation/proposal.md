## Why

現有的個人品牌站缺乏統一的導航系統，訪客需要滾動才能找到感興趣的內容。添加頂部導航欄可以提升網站的可用性和專業形象，讓訪客能夠快速導航至目標區塊，改善整體使用體驗。

## What Changes

- 新增固定頂部導航欄（fixed positioning）
- 左側顯示個人品牌標識（名字或 Logo）
- 右側導航連結：首頁（#hero）、項目（#projects）、聯絡我（#contact）
- 平滑滾動至對應 section
- 導航欄背景具備模糊效果（backdrop-filter blur）
- 響應式設計：移動裝置漢堡選單

## Capabilities

### New Capabilities

- `navigation-bar`: 頂部導航欄元件，包含品牌標識、導航連結、固定定位、模糊背景效果

### Modified Capabilities

- 無（不修改現有規格的行為）

## Impact

- 新增 `src/components/NavigationBar.tsx` 元件
- 修改 `src/App.tsx` 在頂部引入導航欄
- 需要滾動至的 section（#hero, #projects, #contact）必須存在於頁面中
- 模糊效果可能需要 polyfill 支援舊瀏覽器