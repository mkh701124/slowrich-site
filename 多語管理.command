#!/bin/bash
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null; then echo "找不到 Node.js，請先安裝 Node.js 22 或更新版本。"; read -r; exit 1; fi
while true; do
  printf '\n慢慢變有錢 · 多語管理（僅本機，不會上線）\n1 新增語言\n2 新文章建立各語草稿\n3 查看待翻譯清單\n4 開啟翻譯資料夾\n5 核准一篇翻譯\n6 建置已審核頁面和 Sitemap\n7 開啟本機預覽\n0 結束\n'
  read -r -p "選擇項目 " choice || exit
  case "$choice" in
   1) read -r -p "語言代碼（例如 id 或 th） " code
      read -r -p "當地語言名稱（例如 Bahasa Indonesia） " name
      node build/languages.js add "$code" "$name" ;;
   2) read -r -p "文章網址最後一段（英文小寫與連字號） " slug
      node build/languages.js new "$slug" ;;
   3) node build/languages.js status ;;
   4) mkdir -p build/translations && open build/translations ;;
   5) read -r -p "語言代碼 " code
      read -r -p "已校稿的文章代稱（首頁輸入 _home） " slug
      node build/languages.js approve "$code" "$slug" ;;
   6) node build/languages.js build && node build/sitemaps.js --check ;;
   7) echo "按 Control+C 停止預覽。"
      node build/language-preview.js ;;
   0) break ;;
  esac
done
