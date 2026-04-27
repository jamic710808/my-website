# CLAUDE.md — OpenSpec 工作流規則

## 核心紀律

1. **先讀後做**：執行任何 OpenSpec 命令前，先讀取：
   - openspec/config.yaml（項目約束）
   - openspec/specs/ 目錄下相關域的規範（當前系統行為）
   - openspec/changes/ 當前活躍的變更（如果存在）

2. **不要猜測需求**：如果 spec 中沒有明確定義某個行為，問我，不要自行補充。

3. **out-of-scope 是紅線**：proposal.md 中標注為 out-of-scope 的功能，嚴禁實現。

## Apply 階段規則

1. 每完成一個 tasks.md 中的 Phase，停下來。
2. 總結當前階段的代碼變更（改了什麼文件、為什麼這麼改）。
3. 等待我 review 並確認後，再繼續下一 Phase。
4. 嚴禁一次性實現所有任務。

## 程式碼標準

- 所有元件使用 TypeScript + 函數式元件
- 樣式全部使用 Tailwind CSS，禁止內聯 style
- 支持暗色模式（dark: 前綴）
- 所有圖片使用 lazy loading
- 組件文件名使用 PascalCase