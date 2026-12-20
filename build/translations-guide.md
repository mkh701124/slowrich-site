# 新增語言與文章

Mac 上雙擊專案根目錄的「多語管理.command」。選單只會修改本機，沒有上線按鈕。

1. 選 1 輸入語言代碼和原文名稱，例如 id 和 Bahasa Indonesia。系統會建立首頁草稿及新版流程已管理的文章草稿。
2. 選 2 建立新主題，例如 taiwan-etf-costs。所有已設定語言各有一份草稿。重複執行會跳過已有頁面。
3. 選 4 開啟翻譯資料夾。每個語言各有子資料夾，首頁是 _home.json，文章檔名就是網址最後一段。
4. 保留 lang、route、url。填入 title、description、paragraphs。文章還需填寫 faq 和 sources。確認各版本內容相互對應並校稿後，選 5 輸入語言代碼與文章代稱核准，首頁代稱是 _home。核准後檔案會移到 build/approved，草稿由 Git 忽略。
5. 選 3 看還缺哪些翻譯。選 6 建置，選 7 在本機瀏覽。用 Control+C 停止預覽。
6. 上線前確認實際變更，只提交已審核的翻譯原檔和輸出，勿提交未審稿。此流程不會將網址送交 Search Console。

文章內容欄位範例

```json
{
  "title": "文章標題",
  "description": "搜尋摘要",
  "paragraphs": ["第一段", "第二段"],
  "faq": [["讀者的問題", "回答"]],
  "sources": ["https://www.twse.com.tw/"]
}
```

首頁和文章屬於不同的審核單位。新語言要先核准首頁，或同一批核准。已建置的頁面要移除時需另外檢查連結，不能只將狀態改回 draft。新流程用同一個網址代稱配對相同主題，涵蓋新文章，不自動翻譯舊文章或複製試算工具。既有中英越專屬頁面繼續由原始產生器維護，不會依網址相似度推測翻譯關係。

## 技術維護

- 新語言與新文章也可以執行 `node build/languages.js add id "Bahasa Indonesia"` 和 `node build/languages.js new taiwan-etf-costs`。
- `node build/languages.js status` 顯示新流程的草稿。成功核准後用 `node build/languages.js build` 產生頁面與語言索引。
- `node build/sitemaps.js` 可以只建置網站地圖，`node build/sitemaps.js --check` 只比對。總索引是 /sitemap-index.xml。舊的三份清單網址保持不變。內容重大更新時，請確認對應 lastmod，無可靠日期可省略。
- `node build/build.js` 會重建包含既有中英越文章的完整網站。0050、0056 共用數據放在 build/etf-data.json，配息欄依序為除息日、發放日、每單位金額。換年度、調整成分排名或費率級距時也要重新查核文案、圖表與 FAQ。中文舊文章內的歷史案例保留當時數值。
