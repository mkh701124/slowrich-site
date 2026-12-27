# 慢慢聽世界每日刊登

節目編輯確認日期、則次、三張 PNG、消息原文與數字後，沿用 episodes/YYYY-MM-DD/issue.json。每則加入 web 物件，或在同目錄 web.json 用 art 檔名作鍵。只填以下內容，主站負責 HTML、摘要預設值、內聯及搜尋資料。

```json
{
  "topic":"海洋",
  "seo_title":"海天使怎麼在海裡飛？透明小翅膀的祕密",
  "primary_keyword":"海天使是什麼？",
  "tags":["海天使","軟體動物","日本"],
  "short_answer":"海天使是生活在海裡的腹足類動物，和蝸牛是親戚。牠用腹足演變而成的兩片翅膀游動。",
  "image_alt":"透明的海天使在海水中展開兩片小翅膀"
}
```

topic 可沿用 story.topic，限動物、太空、海洋、自然、科學、世界、生活。問題與短答要獨立可讀。請核對插畫、答案與原始消息。可選 paragraphs 段落陣列與 summary 摘要，預設重用 news、knowledge 和短答。已刊故事勿調換順序。只有修正當期才重新匯入當期。

在主站根目錄使用 Python 3、Node。圖片轉檔用 Pillow（Linux、macOS 皆可；未裝 Pillow 時請 pip install Pillow，sips 無法表達裁切所以沒有備援）。轉檔時先裁成播放器看得到的橫幅範圍（寬 W 的圖取 rows 0.1484375×W 至 0.9296875×W），再縮到寬 1200、JPEG 品質 82——整張轉會把上下填充的模糊段也放進文章圖。將下列路徑及日期換成當期版本。

```sh
python3 build/listen/daily.py ../manman-listen 2026-12-26
```

第三參數可指定外部 web.json。只重建既有文章可執行 python3 build/listen/daily.py。使用隔離建站保留既有 PWA 設定。每次確認 git diff、三個來源、手機閱讀和播放日期與則次，主站開一份 PR。送出前確認節目已公開。主題滿三篇自動建立分類頁，優先推薦標籤重合及同主題故事，無相關文章時提供同日故事。節目日期只表示期別。
