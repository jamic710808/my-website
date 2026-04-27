## Why

個人品牌站需要一個「關於我」區域，讓訪客能快速了解網站主人的背景與專業能力。現有網站有 Hero Section 與 Projects Section，但缺少個人介紹區塊，無法建立更深的人際連結與信任感。

## What Changes

### 新增功能
- 在 Hero Section 與 Projects Section 之间新增「關於我」區塊
- 左右佈局：左側放個人照片，右側放個人簡介（3 段文字）
- 區塊底部顯示品牌標語「賦范空間」
- 響應式設計：行動版改為上下堆疊（照片在上，文字在下）

### 資料變更
- 需新增個人照片 asset（使用 placeholder 圖片）

### Out of Scope（不做什麼）
- **不做聯絡表單**（嚴禁開發）
- 不做社交媒體連結區塊
- 不做個人經歷時間線

## Capabilities

### New Capabilities
- `about-section`: 關於我區塊 - 包含個人照片、个人簡介、品牌標語的佈局與內容結構

## Impact

- **受影響代碼**：
  - `src/App.tsx`：在 HeroSection 與 #projects 之間新增 AboutSection
  - `src/components/`：可能需要新增 `AboutSection.tsx` 元件
  - `public/` 或 `src/assets/`：新增個人照片 asset

- **依賴**：
  - Hero Section 已存在的 CTA 按鈕指向 #projects（無需變更）
  - Projects Section 已存在（無需變更）
