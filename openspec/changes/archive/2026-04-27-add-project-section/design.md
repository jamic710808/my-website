## Context

現有個人品牌站結構：
- NavigationBar（已實現）
- HeroSection（含粒子背景、CTA 按鈕指向 #projects）
- 空的 #projects 和 #contact sections

規劃新增 Projects Section，需支援亮/暗模式，科技感設計風格。

## Goals / Non-Goals

**Goals:**
- 建立專案展示區，每個專案以卡片形式呈現
- 卡片內容：截圖、名稱、簡述、GitHub 連結
- 最少 4 個專案
- 懸浮微特效：卡片縮放 + 陰影增強
- Hero CTA 按鈕跳轉到此區塊

**Non-Goals:**
- 項目詳情頁（點擊卡片無反應或僅顯示提示）
- 項目搜尋功能

## Decisions

### 1. 專案卡片元件架構

**選擇：** 獨立 `ProjectCard.tsx` 元件 + 資料驅動

**理由：**
- 可維護性高：卡片樣式集中管理
- 擴展性強：未來新增專案只需修改資料陣列
- 复用性：HeroSection 等位置也可使用

**替代方案：** 直接在 App.tsx 寫死 JSX
- 缺點：代碼重複、難以維護

### 2. 專案資料管理

**選擇：** 在元件內部定義靜態資料陣列

**理由：**
- 目前需求簡單（4-6 個專案）
- 避免过度工程化（未來可遷移到 JSON 或 CMS）
- 無需額外依賴

### 3. 截圖處理

**選擇：** 使用 placeholder 圖片 + img 標籤

**理由：**
- 目前無實際專案截圖
- 使用 placeholder（如 via.placeholder.com）確保開發进度
- 未來可輕鬆替換為真實截圖

### 4. 微特效實現

**選擇：** Tailwind CSS `transform` + `shadow` 類別

**理由：**
- 原生 CSS 過渡效果，流暢效能
- 符合 Tailwind CSS 開發模式
- `hover:scale-105 hover:shadow-xl` 组合实现期望效果

## Risks / Trade-offs

| 風險 | 說明 | 緩解措施 |
|------|------|----------|
| 圖片加載效能 | 專案截圖可能較大，影響載入速度 | 使用 `loading="lazy"` + 適當尺寸壓縮 |
| 響應式設計 | 不同 viewport 寬度下列卡片數不同 | 使用 CSS Grid `auto-fit` + `minmax()` 自適應 |

## Open Questions

- 專案截圖的實際尺寸比例？（目前假設 16:9）
- 是否需要 GitHub 連結圖標？（假設需要）
- 卡片 hover 時是否需要過渡動畫？（假設需要 `transition-all duration-200`）
