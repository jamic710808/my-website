## Context

現有 React 19 + Vite + TypeScript + Tailwind CSS v4 專案，部署於 GitHub Pages。設計風格為科技感、動態粒子風。專案目前缺少 Hero Section，無法有效傳達品牌形象。

## Goals / Non-Goals

**Goals:**
- 建立全屏 Hero Section（100vh），提供強烈的第一印象
- 使用 Canvas 粒子疊加在 CSS 漸層背景上，營造科技感
- 響應式設計，適配桌面與行動裝置
- 支持暗色/亮色模式切換
- 首屏載入效能 < 2 秒

**Non-Goals:**
- 不實作任何動畫效果（animation）
- 不實作導航列（navigation bar）
- 不實作後端 API

## Decisions

### 1. Canvas 粒子系統實作方式

**決定**：使用 `useParticles` Hook 封裝 Canvas 邏輯

**考量**：
- React 19 + TypeScript 環境，使用 Hook 封装 native Canvas API
- 粒子數量限制（桌面 80-100，行動裝置 30）
- `prefers-reduced-motion` 媒體查詢来停用粒子動畫
- `requestAnimationFrame` 實現 60fps 渲染，但使用者要求不做動畫，故粒子為靜態分佈

**替代方案**：
- 使用 Canvas library（如 particles.js）：增加依賴，不符合極簡原則
- CSS animation：明確在 out-of-scope 範圍內

### 2. CSS 漸層背景

**決定**：使用 Tailwind CSS 漸層語法 + 自定義漸層

```tsx
// 亮色模式
bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900

// 暗色模式 (dark:)
bg-gradient-to-br from-purple-950 via-slate-950 to-indigo-950
```

### 3. 響應式文字縮放

**決定**：使用 `clamp()` CSS 函數

```css
/* 名字：48px - 96px */
font-size: clamp(3rem, 8vw, 6rem);

/* 職稱：20px - 32px */
font-size: clamp(1.25rem, 3vw, 2rem);

/* 介紹：16px - 20px */
font-size: clamp(1rem, 2vw, 1.25rem);
```

### 4. 暗色模式實作

**決定**：使用 Tailwind CSS `dark:` 前綴配合 `prefers-color-scheme`

```tsx
// tailwind.config.js
darkMode: 'class', // 或 'media'

// HeroSection.tsx
<div className="bg-gradient-to-br from-slate-900 dark:bg-gradient-to-br dark:from-purple-950">
```

### 5. CTA 按鈕

**決定**：使用 `<Link>` 或 `<a>` 導向專案頁面 `#projects`

```tsx
<a
  href="#projects"
  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 rounded-full transition-colors"
>
  查看專案
</a>
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Canvas 在低效能裝置造成卡頓 | 粒子數量限制 + `prefers-reduced-motion` 檢測 |
| 暗色模式漸層色彩不佳 | 定義多組暗色漸層供選擇 |
| GitHub Pages base path `/my-website/` 影響錨點連結 | 使用相對路徑 `#projects` |

## Performance Considerations

- Canvas 延遲初始化（`useEffect` with `setTimeout` 100ms）
- 粒子使用 `will-change: transform` 硬體加速
- 圖片全部使用 `loading="lazy"`
- 字体使用 `font-display: swap`