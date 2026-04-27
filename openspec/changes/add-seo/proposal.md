## Why

個人品牌站需具備基礎 SEO 能力，讓搜尋引擎能正確索引內容並在社群分享時顯示正確的預覽資訊。目前網站缺少 HTML meta 標籤、語義化結構和爬蟲設定，影響搜尋能見度與社群分享效果。

## What Changes

- 新增 HTML `<title>` 與 `<meta description>` 標籤
- 新增 Open Graph 與 Twitter Card meta 標籤
- 建立 `robots.txt` 允許 Google 爬蟲索引
- 審查並改進語義化 HTML 結構（header、nav、main、article、footer）
- 新增網站地圖 `sitemap.xml` 加速搜尋引擎發現頁面

## Capabilities

### New Capabilities

- `seo-meta-tags`：定義 HTML meta 標籤結構與內容準則
- `semantic-html`：定義語義化 HTML 結構要求
- `robots-txt`：定義爬蟲存取規則
- `sitemap-xml`：定義網站地圖結構

### Modified Capabilities

- （無現有 capability 需要修改）

## Impact

- 影響 `index.html` 的 head 區段
- 新增 `public/robots.txt` 檔案
- 新增 `public/sitemap.xml` 檔案
- 需要審查 `App.tsx` 與元件的 HTML 結構

## Out of Scope

- Analytics 追蹤代碼
- Sitemap 提交到搜尋引擎Console
- AMP 版本
- 多語言 SEO