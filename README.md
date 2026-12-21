# AI × SSI | Research Analysis

AI × SSI 系統性回顧的互動式初步分析網站，供研究團隊討論使用。
An interactive preliminary-analysis site for the AI × SSI systematic review, built for research-team discussion.

> **本 repo 不含任何研究資料。** 編碼表（Coding_table_*.xlsx）由使用者在瀏覽器內從本機載入，所有計算都在瀏覽器中完成，檔案不會上傳。
> **No research data is stored here.** Each user loads the coding workbook from their own computer; all computation runs in the browser and the file is never uploaded.

## 使用方式 / How to use

1. 開啟網站（GitHub Pages）或在本機執行 `npm run serve` 後開啟 `http://localhost:8000`。
2. 將編碼表（含 `Coding Matrix`、`Code Reference`、`Coding Details` 三個工作表）拖進頁面，或按「Import .xlsx」。
3. 頁面上方的「Sample」可切換納入文獻、移除 Try16、套用「暫編 0 改為 1」或顯示 Others 次類別草案。

## 模組 / Modules

| # | Module | 內容 |
|---|---|---|
| 0 | Overview | 樣本、排除紀錄、七構面涵蓋率 |
| 1 | Research Landscape | 年份、出版類型、期刊領域、國家、跨國合作、教育階段、場域、研究設計 |
| 2 | Coding Distribution | 各代碼次數、百分比、覆蓋率、支持文獻 |
| 3 | Association Analysis | 六組跨構面共現矩陣；Count / Jaccard / 條件比例；2×2 細節 |
| 4 | Network Analysis | 雙部加權網絡（可選構面、門檻、權重） |
| 5 | Sankey & Configurations | 分數計數或完整組態計數的 2–4 層桑基圖、編碼組態 |
| 6 | Sensitivity & Research Gaps | 逐篇排除（LOO）、移除 Try16、暫編 0 情境、研究缺口矩陣 |
| 7 | Data Explorer | 原始／正規化矩陣、編碼簿、Coding Details、資料驗證報告 |
| 8 | Research Discussion | 詮釋性假設、限制、待決事項、本機討論筆記 |

## 內建的團隊決策 / Built-in team decisions

`index.html` 中的 `team-decisions` 區塊記錄本輪分析決策（依 Article ID 套用）：

- 正式樣本為 Try01–Try08、Try10–Try15（14 篇）。預設排除 Try09、Try16、Try17；Try17 與 Try14 為重複登錄（所有欄位相同），保留 Try14。Try16（Try16 與 Try04 為同一樣本，2026-12-08 團隊會議決定保留初次檢索取得的 Try04）；可在介面中加回 Try16 比較差異。
- 部分構面不適用：Try07（研究者操作 AI 評分學生作答）在互動、認識論實踐、成效與 AI 素養為不適用；Try15（工具示範）在 SSI 教學階段、互動、認識論實踐、成效與 AI 素養為不適用。不適用的格子不計入分母，所以各構面的有效 N 為 12–14；介面可切換「不適用改為 0」作敏感度比較。
- 已完成編碼的文獻，核心欄位空白視為 0；`N/A`、`?`、`NR` 與無法判讀的值分別標示，不轉為 0。
- A-AO 維持單一代碼；A-GO、SSI-OT、I-P_Others、I-E_Others、AI_Others 不計入。
- Try13、Try14 年份為 2026（團隊確認；Try14 與 Try17 為同一筆紀錄）。
- 「暫編 0」清單與 Others 次類別草案可在介面中開啟，預設關閉。

分析方法依 `01_Data_Analysis_Protocol` v1.0（研究團隊內部文件，未放入本 repo）。

## 開發與測試 / Development

```bash
npm install
npm test                                   # synthetic tests (no data needed)
npm run test:workbook -- path/to/Coding_table_1207.xlsx   # baseline checks against the 1207 workbook
npm run serve                              # http://localhost:8000
```

- `engine.js`：純函數分析引擎（解析、正規化、描述統計、共現、網絡、桑基、組態、LOO）。
- `app.js`：介面；`index.html`：版面與團隊決策。
- `vendor/xlsx.full.min.js`：SheetJS Community Edition 0.18.5（Apache-2.0，見 `vendor/LICENSE-SheetJS`）。

## 注意 / Caution

- 請勿將 `.xlsx`、`.csv` 或任何匯出的資料提交到此 repo（`.gitignore` 已排除）。
- 本網站為探索性描述分析，不是效果估計、因果推論或正式 ENA。
- 討論筆記只存在各自的瀏覽器，不會同步。
