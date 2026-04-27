## Why

個人品牌站需要一個強烈的第一印象。Hero Section 是訪客進入網站後第一個看到的區塊，直接影響品牌形象。目前沒有 Hero Section，無法有效傳達個人價值主張。需要一個全屏、高impact 的設計，讓訪客立即了解我是誰、做什麼。

## What Changes

- 新增全屏高度的 Hero Section（100vh）
- 水平垂直居中顯示：名字、职业、一句話介紹
- 加入 CTA 按鈕連結到專案頁面
- 背景：CSS 漸層底 + Canvas 粒子疊加層
- 支持亮色/暗色模式切換（Tailwind dark: 前綴）

## Capabilities

### New Capabilities

- `hero-section`: 全屏 Hero 區塊，包含Canvas粒子背景、響應式文字縮放、暗色模式支持

### Modified Capabilities

（無）

## Impact

- 新增 `src/components/HeroSection.tsx`
- 新增 `src/hooks/useParticles.ts`（Canvas 粒子系統）
- 修改 `src/App.tsx` 引入 Hero Section
- 修改 `tailwind.config.js` 加入暗色主題樣式
- Canvas 粒子系統需注意效能問題（行動裝置限制）

## Out of Scope（嚴禁開發）

- 不做動畫效果（animation）
- 不做導航列（navigation bar）
- 不做後端 API