# 生生不息情報站

網站路徑：`/dividends/`。首頁與 `/calculators/` 提供入口；既有文章與試算功能維持原樣。

- `data/stocks.json` 是唯一股票資料來源，沿用使用者 2026-12-17 交接資料；本次整合沒有重新查證或改寫財務數據。
- `app.js` 以 fetch 載入資料，支援載入失敗與搜尋無結果提示。須透過 HTTP 預覽。
- **AI／搜尋引擎可讀性（2026-12-25）**：`build/dividends.js` 在產生 `index.html` 時，會從當下的 `data/stocks.json` 產生一份 JSON-LD（Dataset＋100 檔 ItemList 快照，標註資料日）嵌進頁面 head，因為爬蟲不跑 JS、讀不到 `app.js` 動態渲染的表格。Dataset 層只連到 `data/stocks.json`，不受收盤更新影響；ItemList 層是註明資料日的快照。
- **收盤更新後必做**：`data/stocks.json` 每次更新後（例如每日收盤價 cron），必須再跑 `node build/build.js` 重新產生 `dividends/index.html` 並一起推上，否則頁面裡的 JSON-LD 快照會停在舊的 `price_as_of`。只推 `stocks.json` 的話，瀏覽器看到的是新價、爬蟲看到的是舊快照。
- `share-card.js` 在瀏覽器以 Canvas 產生個股分享卡 PNG，不需後端。
- `style.css` 所有選擇器限定於 `.dividend-app`，不修改全站樣式。
- 頁面內容維護於 `build/dividends-body.html`，頁面設定為 `build/dividends.js`，不要直接編輯產生的 `index.html`。
- `node build/build.js` 重建站內頁面；`node build/dividends.test.js` 檢查資料數、門檻、排名、失真分數上限、零股利與載入錯誤。
- 公式失真資料仍保留，綜合分在所有門檻均不超過原始 `score_6pct` 與 60 分。殖利率排名仍按原始預估值排序，使用時須閱讀警示。
- 金融股調整與其他研究假設均保留原始值。這是日期快照，並非即時行情。
