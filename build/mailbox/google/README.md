# 慢慢的新書信箱 Google 版

正式服務採用獨立 Apps Script 專案。舊 Worker 檔案僅保留給本機畫面預覽。正式站不使用 Cloudflare 或 Resend。編輯器由 slowrichnotes@gmail.com 管理，請勿公開試算表或授予讀者編輯權。

1. 編輯器執行 createMailbox。第一次建立獨立表並把 ID 存在指令碼屬性 BOOKS_SHEET。重跑使用同一份表。隱藏的技術欄包含私密退訂碼。站主可於狀態欄設為停寄。不要手動填入既有許願名單。
2. 維持 ACCEPTING 關閉。第 6 階段取得授權後，以原帳號執行的 Web App 部署，允許任何人使用。用正式 /exec 網址設定指令碼屬性 WEB_URL 與 family/storybooks/mailbox/mail.js 的 endpoint，確認讀者不需登入。舊書封面及新書信箱圖檔須在主站可讀。管理入口另核對目前操作帳號，匿名要求一律拒絕。每次更新程式須同步更新原部署版本，沿用網址。
3. 先核對測試環境與寄件人。設定指令碼屬性 ACCEPTING=yes 才接受申請。公開前實測跨來源讀取、24 小時內確認、明信片及退訂。取消 ACCEPTING 即停止收件，退訂仍可使用。每信箱每小時最多三次，每次間隔至少一分鐘。剩餘額度低於或等於 10 時不收新申請。
4. 私下測試與明確同意後才在指令碼屬性設定 TEST_ONCE=yes，再執行 sendOwnerPreview，僅寄給站主。正式發送必須另經站主同意，於試寄後 24 小時內設定 APPROVE 為「確認寄出《書名》」再執行 queueApprovedBook。同一代號只准排一次。僅寄給試寄時已確認且當下仍訂閱者。新書請更改 BOOK，前一本完成後再排下一本。
5. installMailboxTimer 只需一次。每 15 分鐘清除過期待確認資料，並對已核准的新書按剩餘額度寄出至多 10 封，保留 20 名額給其他用途。當 Google 額度恢復才續寄。停下來可將排程改為暫停。處理中或待查核的收件人不會自動重寄，應核實結果後才改為已寄出或另行補寄。MailApp 接受信件不保證已送達，退信須由站主查看 Gmail 並停寄。
6. 本機測試 node build/mailbox/google/test.mjs。網站預覽與此測試完全不寄信。正式網站設定完成之前，主站隱藏表單。
7. 確認信與退訂連結改走自有網域 `https://slowrichnotes.com/family/storybooks/mailbox/confirm/`。頁面以不帶 cookie 的 fetch 呼叫 `?action=confirm|stop&format=json&token=...`。舊信若仍直接打開 `script.google.com/.../exec?action=confirm&key=...`，原本的 HtmlService 按鈕流程仍可使用。更新程式後請同步更新原部署版本，沿用同一組 /exec 網址；若更換部署網址，需同時改 `family/storybooks/mailbox/mail.js` 與 `family/storybooks/mailbox/confirm/confirm.js` 的 endpoint。
