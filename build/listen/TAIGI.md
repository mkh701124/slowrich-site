# 慢慢聽，慢慢講｜台語三代共聽計畫

## 每日執行指令（可貼給 Grok 或 Muse）

先同步 manman-listen 與 slowrich-site 的 origin/main，使用各自乾淨分支，不覆寫未提交修改。讀 manman-listen/AGENTS.md、docs/DAILY.md 和 slowrich-site/build/listen/README.md、TAIGI.md。確認台北日期、當期三則在播放器的順序與音檔。若已刊且資料正確就跳過，不重複開 PR。

1. 在 manman-listen/episodes/YYYY-MM-DD/web.json 按 art 檔名填三則文章資料，沿用 2026-12-28/web.json 格式。每天至少一則適合祖孫討論，優先第一則。tell 是孩子能轉述的一句新知，ask 是請長輩說一段回憶的開放問題。逐則聽台語版，挑三個確實聽見的詞，逐一查教育部臺灣台語常用詞辭典，填 taigi 的台文、台羅本調、華語、數字詞目 ID。不得用未查證的詞或猜測網址。缺件時列明缺項。
2. 在 slowrich-site 根目錄跑 python3 build/listen/daily.py ../manman-listen YYYY-MM-DD（路徑依實際工作區）。再跑 node build/listen/test.js 和 git diff --check。只改模板或常見問題時跑不帶參數的 daily.py。不可直接改產出的 HTML。
3. 檢查 /family/listen/taigi/ 最新標題、三篇文章、詞庫、分享問題和日期。台語首頁固定網址及祖孫插畫不換。當日第一則免費音檔必須可播，國語與睡前入口能正確切換，第二、三則不暴露完整音檔。分享只使用第一則公開網址。320、390 與桌機實測。
4. Q&A 由 build/listen/taigi.js 產生，保留常青問題，試聽與詞卡隨最新一則更新。不要每天重寫，不要每篇複製。每週依 Search Console 台灣查詢與家長真實回饋，評估補一個問題或改善舊答案。過年後撤換季節性標語。每週兩篇家庭專題另排，避免同搜尋意圖重複開頁。
5. 回報日期、兩邊分支與提交、預覽、三篇網址、測試與缺項。未獲授權不合併、不部署。由一位 AI 修改，另一位檢查。

## 首次上線與追蹤

先發布播放器支援 lang、mode 的版本，確認公開音檔，再發布主站。確認專區與三篇均 200、可索引、各自 canonical、站內連結、主站 sitemap.xml、分享圖及手機播放。Search Console 用網址檢查確認 Google 可讀內容，送出主站 sitemap；主題頁有重要改動再要求索引。每週觀察「台語故事／臺語故事、免費線上聽、睡前、阿公阿嬤」曝光、點擊、CTR，對照實際試聽與分享操作。分享操作不等於成功轉傳或收聽。禁止傳送邀請碼、個資或聊天內容至分析服務。
