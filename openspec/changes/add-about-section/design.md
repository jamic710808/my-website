## Context

現有個人品牌站結構：
- NavigationBar（已實現）
- HeroSection（含粒子背景、CTA 按鈕指向 #projects）
- Projects Section（卡片式佈局展示專案）
- 空的 #contact sections

規劃新增「關於我」區塊，位於 Hero 與 Projects 之間，需支援亮/暗模式、科技感設計風格。

## Goals / Non-Goals

**Goals:**
- 建立個人介紹區塊，讓訪客快速了解網站主人
- 左右對稱佈局：左側照片、右側文字
- 底部品牌標語「賦范空間」
- 響應式設計：手機上下堆疊、桌面左右並排

**Non-Goals:**
- 聯絡表單（嚴禁開發）
- 社交媒體連結
- 經歷時間線

## Decisions

### 1. 元件架構

**選擇：** 獨立 `AboutSection.tsx` 元件

**理由：**
- 可維護性高：樣式集中管理
- 扩展性強：未來只需修改內容資料
- HeroSection 等位置也可參考此模式

### 2. 佈局實現

**選擇：** 使用 CSS Flexbox

**理由：**
- 左右對稱：`flex-row` 桌面佈局
- 上下堆疊：`flex-col` 行動版
- Tailwind `md:flex-row` 響應式斷點

### 3. 照片處理

**選擇：** 使用 placeholder 圖片 + `aspect-square` 正方形比例

**理由：**
- 目前無真實照片
- 使用 `picsum.photos` 確保開發进度
- 未來可輕鬆替換為真實照片

### 4. 品牌標語定位

**選擇：** 獨立於主要內容之外，水平居中置於底部

**理由：**
- 符合視覺層次：先看內容，最後看品牌標語
- 增強品牌記憶點

## Risks / Trade-offs

| 風險 | 說明 | 緩解措施 |
|------|------|----------|
| 照片比例 | 正方形與個人照片習慣不同 | 使用 `object-cover` 裁切確保美觀 |
| 文字內容 | 3 段文字內容待提供 | 使用 placeholder 文字，後續替換 |

## Open Questions

- 個人照片的實際尺寸？（目前假設正方形頭像）
- 3 段文字的實際內容？（目前用 placeholder）
- 品牌標語「賦范空間」是否需要特殊樣式？（目前假設普通文字）
