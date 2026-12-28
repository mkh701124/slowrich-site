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

## 家長指南模板

沿用 build/listen/guides.js 的 guide(slug,title,desc,content)，一頁回答一個問題，先給爸媽今晚能做的第一步，再以真實故事示範，最後回到專區 #today。發布前在 taigi.js 加入口並在 test.js 檢查連結與 sitemap。請 Grok 接續 learn-taigi-naturally（依年齡與作息比較共聽方式）和 free-taigi-resources（逐一實測，列來源、登入條件、免費範圍、查核日期）。避免重寫五分鐘流程。

## 祖孫聊天卡試作

聊天卡位於 family/listen/taigi/grandparents-conversation/。共用一個 canonical，?card=NN 用來分享指定題目。主問題、追問及已核定的台文和台羅由 guides.js 寫入靜態清單。保留 nan-Latn-TW 字型規則，驗看 o̍、a̍、i̍ 以及手機換行。每張圖對應 chat-scenes.js 的題號順序，需檢查人物手指、物品朝向及構圖。第 01、06、12 題使用 v3。待收 27 題另存並驗聽，確認後一併調整 samples、音檔路徑、試聽說明和測試。聊天卡的台羅輸入決定僅適用本企劃，不改每日新聞。未核定不發布。
