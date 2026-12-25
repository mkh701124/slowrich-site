// sitemap 的 lastmod 是本站唯一逐頁的修改日來源（英／越／印尼文 sitemap 目前沒有 lastmod）。
// 讀取「重建前」的 sitemap，因為 build.js 後面會呼叫 sitemaps.build() 重寫它們，
// 而 sitemaps.js 本身就是沿用舊檔的日期與順序。沒有 lastmod 的頁面回傳 undefined，
// 呼叫端不得自行編造日期。
const fs = require('node:fs');
const path = require('node:path');

function load(root) {
  const map = new Map();
  for (const f of ['sitemap.xml', 'sitemap-en.xml', 'sitemap-vi.xml', 'sitemap-id.xml']) {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) continue;
    const xml = fs.readFileSync(p, 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>(\d{4}-\d\d-\d\d)<\/lastmod>)?/g)) {
      if (m[2]) map.set(m[1], m[2]);
    }
  }
  return map;
}

module.exports = { load };
