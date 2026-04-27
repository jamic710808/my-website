## Context

現有的 Hero Section 已實作完成，提供了首屏的視覺效果。現需要添加頂部導航欄以便訪客快速導航至各區塊。導航欄需要固定在頂部，具備模糊背景效果，並支持亮/暗模式切換。

## Goals / Non-Goals

**Goals:**
- 建立固定頂部導航欄，始終可見
- 左側顯示品牌標識（名字）
- 右側顯示導航連結：首頁（#hero）、項目（#projects）、聯絡我（#contact）
- 平滑滾動至目標 section
- 背景模糊效果提升視覺層次
- 響應式設計（桌面/行動裝置）

**Non-Goals:**
- 不實作搜尋功能
- 不實作多級下拉選單
- 不實作用戶登入/註冊
- 不實作漢堡選單（out-of-scope 聲明中未提及，僅實作基本響應式）

## Decisions

### 1. 固定定位方式

**決定**：使用 `position: fixed` + `top: 0`

**考量**：
- Hero Section 已經使用 `h-screen`，導航欄固定頂部不會覆蓋首屏內容
- `fixed` 定位脫離文件流，不影響其他元件佈局

**替代方案**：
- `sticky`：`top: 0` 在大多數情況下效果相同，但fixed 更明確控制行為

### 2. 模糊背景效果

**決定**：使用 `backdrop-blur` + 半透明背景

```tsx
// 亮色模式
className="bg-white/80 backdrop-blur-md"

// 暗色模式
className="dark:bg-slate-900/80 dark:backdrop-blur-md"
```

**考量**：
- Tailwind CSS v4 原生支援 `backdrop-blur` 語法
- 半透明背景 + blur 可透出下方內容，增加視覺深度
- 需要考慮文字與背景的對比度

**替代方案**：
- CSS `filter: blur()`：需要額外 z-index 處理，效果不如 `backdrop-blur`
- 純色背景：缺乏層次感

### 3. 導航連結實作

**決定**：使用 `<a>` 標籤 + `href="#section-id"`

```tsx
<nav className="...">
  <a href="#hero">首頁</a>
  <a href="#projects">項目</a>
  <a href="#contact">聯絡我</a>
</nav>
```

**考量**：
- 原生 HTML 行為，無需 JavaScript
- 瀏覽器自動處理平滑滾動（CSS `scroll-behavior: smooth`）
- GitHub Pages base path 不影響錨點連結

**替代方案**：
- React Router：過度複雜，純單頁不需路由
- `scrollIntoView()`：需要 JavaScript，徒增複雜度

### 4. 平滑滾動

**決定**：在 HTML 層級啟用 `scroll-behavior: smooth`

```css
/* src/index.css */
html {
  scroll-behavior: smooth;
}
```

**考量**：
- 全域啟用，所有錨點連結都受益
- Tailwind CSS v4 支援 `scroll-smooth` 工具類別

**替代方案**：
- 各連結單獨處理：重複代碼

### 5. 亮/暗模式支援

**決定**：使用 Tailwind `dark:` 前綴

```tsx
<nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md ...">
```

**考量**：
- Hero Section 已使用相同模式，保持一致性
- `prefers-color-scheme` 自動檢測系統偏好

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| `backdrop-blur` 在舊瀏覽器不支援 | 漸進增強：提供不透明背景作為 fallback |
| 行動裝置螢幕窄，導航連結擁擠 | 先實作基本響應式，擠壓時允許換行 |
| 平滑滾動與手勢導航衝突 | 使用者偏好優先，系統級設定無法過濾 |