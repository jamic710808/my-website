## 1. 環境設定

- [x] 1.1 確認 tailwind.config.js 中 `darkMode` 設定為 `'class'` 或 `'media'`
- [x] 1.2 確認 Tailwind CSS v4 已正確安裝

## 2. 建立 useParticles Hook

- [x] 2.1 建立 `src/hooks/useParticles.ts` 檔案
- [x] 2.2 實作 Canvas 粒子生成邏輯（桌面 80-100 粒子，行動 30 粒子）
- [x] 2.3 加入 `prefers-reduced-motion` 檢測邏輯
- [x] 2.4 實作 `useEffect` 延遲初始化（100ms debounce）

## 3. 建立 HeroSection Component

- [x] 3.1 建立 `src/components/HeroSection.tsx` 檔案
- [x] 3.2 實作 CSS 漸層背景（亮色/暗色雙版本）
- [x] 3.3 實作 Canvas 疊加層
- [x] 3.4 實作居中文字區塊（名字、職稱、介紹）
- [x] 3.5 實作響應式文字縮放（使用 `clamp()`）
- [x] 3.6 實作 CTA 按鈕（連結至 `#projects`）
- [x] 3.7 加入 WCAG 無障礙屬性（`aria-hidden`, `tabIndex`, focus ring）

## 4. 整合至 App

- [x] 4.1 在 `src/App.tsx` 引入 HeroSection 元件
- [x] 4.2 確認 Hero Section 在頁面最頂部

## 5. 測試驗證

- [x] 5.1 測試亮色/暗色模式切換
- [x] 5.2 測試不同 viewport 寬度（桌面/平板/手機）
- [x] 5.3 測試 CTA 按鈕點擊滾動行為
- [x] 5.4 驗證 `prefers-reduced-motion` 環境下粒子不渲染