## Context

現有個人品牌站結構單純，包含 NavigationBar、HeroSection、AboutSection、Projects Section、Contact Section。部署於 GitHub Pages，base path 為 `/my-website/`。

目前缺少：
- HTML meta 標籤（title、description、OG、Twitter Card）
- `robots.txt` 爬蟲規則
- `sitemap.xml` 網站地圖
- 語義化 HTML 結構審查

## Goals / Non-Goals

**Goals:**
- 建立完整的 SEO meta 標籤體系
- 允許 Google 爬蟲正確索引
- 提供網站地圖加速頁面發現
- 改善 HTML 語義化結構

**Non-Goals:**
- 不實作 Analytics 或追蹤代碼
- 不實作多語言 SEO
- 不申請 Google Search Console（手動操作）
- 不實作 AMP 版本

## Decisions

### 1. Meta 標籤放置位置

**選擇：** 在 `index.html` 的 `<head>` 區段靜態設定

**理由：**
- Vite 預設模板已有 `<title>` 標籤，可直接修改
- 靜態設定簡單且高效，不影響效能
- React 應用的 meta 標籤無法動態修改（SSR 除外）

### 2. robots.txt 內容

**選擇：** 允許所有爬蟲存取，禁搜 `/api/` 類路徑

```
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://[username].github.io/my-website/sitemap.xml
```

**理由：**
- GitHub Pages 已有基礎 robots.txt，需客製化
- 只禁 `/api/`（後端模擬路徑，無內容）
- Sitemap 指向協助爬蟲發現所有頁面

### 3. sitemap.xml 結構

**選擇：** 靜態 sitemap.xml 包含所有公開頁面

**頁面清單：**
- `/`（首頁）
- `/#about`（關於我）
- `/#projects`（專案展示）
- `/#contact`（聯絡方式）

**理由：**
- GitHub Pages 無動態伺服器，無法生成動態 sitemap
- 靜態 XML 簡單可靠，覆蓋所有主要頁面
- 每頁 URL 包含錨點（`#`）表示區段

### 4. 語義化 HTML 審查範圍

**選擇：** 審查 `App.tsx` 與主要元件

**審查重點：**
- `<header>` 用於頁首導航
- `<nav>` 用於導航連結
- `<main>` 用於主要內容
- `<article>` 用於獨立文章內容
- `<section>` 搭配正確的 `aria-labelledby`
- `<footer>` 用於頁尾資訊

## Risks / Trade-offs

| 風險 | 說明 | 緩解措施 |
|------|------|----------|
| GitHub Pages base path | sitemap.xml URL 需準確包含 `/my-website/` | 使用完整絕對 URL |
| 社群分享預覽 |OG image 缺少| 後續可新增 og:image |
| Vite 預設 index.html | 重建專案會覆寫 head 內容 | 註解標記方便識別 |

## Open Questions

- 是否需要 `og:image`（社群分享圖片）？
-網站標題與描述的實際內容？
- 是否需要 `canonical` URL 標籤？