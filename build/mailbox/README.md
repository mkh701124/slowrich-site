# 慢慢的新書信箱

AADC。僅新繪本通知，家長自願填 Email。書架、四本書及實體書頁的入口共用 family/storybooks/mailbox/mail.js，原許願 API、名單、PDF 與閱讀進度維持獨立。新繪本從 build/storybooks.js 產生時會自帶入口。後端未就緒時不顯示表單。

## 乾淨環境預覽

Node 24，在本目錄執行 npm ci、node test.mjs 和 node preview.mjs。前往 http://127.0.0.1:8392/family/storybooks/#new-books 。使用 example.com 測試信箱，表單成功後點本機模擬信箱。/inbox 顯示最後一封，/sample 預覽新書，/example 預覽確認信。確認頁本機畫面：http://127.0.0.1:8392/family/storybooks/mailbox/confirm/?preview=ok 。其他狀態可用 preview=loading、already、expired、invalid、missing、network。/admin 的本機金鑰為 preview，資料存記憶體，重啟清空，絕不真的寄信。preview.mjs 不可用於正式部署。

## 正式環境啟用前

1. 確認使用 Cloudflare D1 和 Resend、站主信箱及隱私說明。驗證 story@slowrichnotes.com 的寄件網域與 DNS，依服務實際提供的紀錄設定，確認 DMARC 對齊和收信信箱。勿刪除現有 MX 或重建重複 SPF。
2. 在本目錄用已授權的 Wrangler 建立獨立 D1 story-letters。將資料庫 ID 填入 wrangler.jsonc，執行 wrangler d1 execute story-letters --remote --file schema.sql。確認 letters.slowrichnotes.com 可供本服務獨立使用。
3. wrangler deploy --dry-run 後部署 worker.mjs。以 wrangler secret put 分別設定 RESEND_API_KEY、ADMIN_TOKEN（隨機長金鑰）、WEBHOOK_SECRET。切勿提交密鑰。Resend webhook 導向 https://letters.slowrichnotes.com/events，啟用 email.delivered、email.bounced 和 email.complained。保持 ALLOW_RELEASE 未設定。關閉寄信平台額外的開信和點擊追蹤，保護確認和退訂網址。限制日寄量、啟用 WAF 及限速，關閉含驗證網址的存取紀錄。
4. 先發布 story.jpg 和 postcard.jpg，確保可讀取。以站主授權的測試信箱驗收確認、信件渲染、明信片下載、退訂、過期、重寄和投訴。核對 /health、/admin、D1、DNS、寄件人和各裝置。測過再合併前端到主站。若停止服務，先隱藏入口，保留退訂端點。不得匯入其他許願資料或將名單提交 GitHub。

## 每次新書上架

更新 templates.mjs 的 book（slug 唯一、標題、導讀和親子問題，僅可由維護人員填入安全純文字）。核對封面 pages/p-01.jpg 和閱讀網址，重新測試後部署。管理員在 /admin 輸入金鑰，先預覽、寄給站主。測試連結僅用於校稿。站主確認收件內容與最終名單後才暫時設定 ALLOW_RELEASE=yes。24 小時內輸入畫面要求的完整確認語，每次最多 10 人，只寄給試寄時已確認且目前仍訂閱的信箱。同一 slug 自動跳過已寄名單。發送後移除 ALLOW_RELEASE。中斷時檢查供應商紀錄及 queued 狀態，不要任意重置發送紀錄。點擊統計按信件首次連結請求去重，可能包含郵件安全掃描。

## 驗收範圍

node test.mjs 測試本機記憶體 SQLite、模擬投遞、簽名回傳與狀態。node build/storybooks.test.js 從網站根目錄執行。正式金鑰、DNS、投遞率與信箱客戶端需另行驗收。訂閱表只記錄必要資訊；停寄名單及寄送歷史需依實際營運制定維護與刪除時程。移除讀者資料時須同時處理 deliveries、subscribers、limits 與服務端資料。
