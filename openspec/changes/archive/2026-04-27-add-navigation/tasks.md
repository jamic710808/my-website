## 1. 環境設定

- [x] 1.1 確認 `src/index.css` 中已啟用 `scroll-behavior: smooth`

## 2. 建立 NavigationBar Component

- [x] 2.1 建立 `src/components/NavigationBar.tsx` 檔案
- [x] 2.2 實作固定定位（`position: fixed` + `top: 0`）
- [x] 2.3 實作左側品牌標識區塊（名字）
- [x] 2.4 實作右側導航連結（首頁、項目、聯絡我）
- [x] 2.5 實作模糊背景效果（`backdrop-blur-md` + 半透明背景）
- [x] 2.6 加入亮色/暗色模式支援（`dark:` 前綴）
- [x] 2.7 加入 WCAG 無障礙屬性（`<nav>` landmark、focus ring）
- [x] 2.8 實作響應式樣式（漢堡選單或換行處理）

## 3. 建立頁面 Section 標記

- [x] 3.1 確認 HeroSection 有 `id="hero"` (HeroSection.tsx:21)
- [x] 3.2 建立 `#projects` section 作為專案展示區
- [x] 3.3 建立 `#contact` section 作為聯絡方式區

## 4. 整合至 App

- [x] 4.1 在 `src/App.tsx` 引入 NavigationBar 元件
- [x] 4.2 確認 NavigationBar 在 HeroSection 之前

## 5. 測試驗證

- [ ] 5.1 測試導航欄固定在頂部（滾動後仍可見）
- [ ] 5.2 測試點擊連結平滑滾動至目標 section
- [ ] 5.3 測試亮色/暗色模式切換
- [ ] 5.4 測試不同 viewport 寬度（桌面/平板/手機）
- [ ] 5.5 測試鍵盤導航和 focus ring 顯示
- [ ] 5.6 驗證 `prefers-reduced-motion` 環境下滾動行為