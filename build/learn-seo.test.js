// seoTitle／seoDesc：有填、沒填、空字串。建置後再對 0050 與其他入門頁。
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { learnHeadTitle, learnHeadDesc } = require('./learn-seo.js');

const base = {
  title: '台灣第一檔 ETF：0050 從 2003 走到今天，規模約 2.56 兆',
  desc: '0050 是台灣第一檔上市 ETF，追蹤臺灣50指數。',
};

// 有填：各自覆寫，另一欄沒填就維持原欄。
{
  const a = { ...base, seoTitle: '0050 英文名稱', seoDesc: '0050 英文是 Yuanta。' };
  assert.strictEqual(learnHeadTitle(a), '0050 英文名稱');
  assert.strictEqual(learnHeadDesc(a), '0050 英文是 Yuanta。');
  assert.strictEqual(learnHeadTitle({ ...base, seoDesc: '只改描述' }), base.title);
  assert.strictEqual(learnHeadDesc({ ...base, seoTitle: '只改標題' }), base.desc);
}

// 沒填：欄位不存在時用 title／desc。
{
  assert.strictEqual(learnHeadTitle(base), base.title);
  assert.strictEqual(learnHeadDesc(base), base.desc);
  assert.strictEqual(learnHeadTitle({ ...base, seoTitle: undefined }), base.title);
  assert.strictEqual(learnHeadDesc({ ...base, seoDesc: undefined }), base.desc);
}

// 空字串與只有空白：視為沒填。
{
  assert.strictEqual(learnHeadTitle({ ...base, seoTitle: '' }), base.title);
  assert.strictEqual(learnHeadDesc({ ...base, seoDesc: '' }), base.desc);
  assert.strictEqual(learnHeadTitle({ ...base, seoTitle: ' \n\t ' }), base.title);
  assert.strictEqual(learnHeadDesc({ ...base, seoDesc: '   ' }), base.desc);
}

function must(html, needle, label) {
  if (!html.includes(needle)) throw new Error(label + ' 缺少：' + needle);
}

function assertBuiltLearnSeo(root, arts) {
  const brand = '｜慢慢變有錢';
  const site = 'https://slowrichnotes.com';
  for (const a of arts) {
    const html = fs.readFileSync(path.join(root, 'learn', a.slug, 'index.html'), 'utf8');
    const title = learnHeadTitle(a);
    const desc = learnHeadDesc(a);
    const full = title + brand;
    if ((full.match(/慢慢變有錢/g) || []).length !== 1) throw new Error(a.slug + ' 品牌名應只出現一次');
    must(html, '<title>' + full + '</title>', a.slug);
    must(html, '<meta name="description" content="' + desc + '">', a.slug);
    must(html, '<meta property="og:title" content="' + full + '">', a.slug);
    must(html, '<meta property="og:description" content="' + desc + '">', a.slug);
    must(html, '<h1>' + a.title + '</h1>', a.slug + ' H1');
    must(html, '<p>' + a.desc + '</p>', a.slug + ' 頁首描述');
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const article = ld['@graph'].find(n => n['@type'] === 'Article');
    if (!article || article.headline !== a.title || article.description !== a.desc) {
      throw new Error(a.slug + ' JSON-LD headline／description 應維持 title／desc');
    }
    if (a.coverAlt && html.includes('class="coverfig"')) must(html, 'alt="' + a.coverAlt + '"', a.slug + ' 封面');
  }

  const a50 = arts.find(a => a.slug === '0050-intro');
  if (!a50 || !a50.seoTitle || !a50.seoDesc) throw new Error('0050-intro 應有 seoTitle／seoDesc');
  if (a50.title !== base.title) throw new Error('0050-intro 的 title 不該改');
  const html = fs.readFileSync(path.join(root, 'learn', '0050-intro', 'index.html'), 'utf8');
  must(html, '<link rel="canonical" href="' + site + '/learn/0050-intro/">', '0050');
  const answer = '0050 英文是 Yuanta/P-shares Taiwan Top 50 ETF（中文簡稱元大台灣50，基金全名元大台灣卓越50證券投資信託基金），追蹤的指數是 FTSE TWSE Taiwan 50 Index（臺灣50指數）。';
  const answerAt = html.indexOf(answer);
  const factsAt = html.indexOf('aria-label="追蹤臺灣50指數');
  const h2At = html.indexOf('>規模第一，先搞懂它買了什麼<');
  if (answerAt < 0 || !(answerAt < factsAt && factsAt < h2At)) throw new Error('直答段應在既有 facts 圖之前、規模小節之前');
  for (const word of ['0050 英文是', 'Yuanta/P-shares Taiwan Top 50 ETF', 'FTSE TWSE Taiwan 50 Index']) {
    if (!html.slice(answerAt, answerAt + answer.length).includes(word)) throw new Error('直答段缺少 ' + word);
  }
  must(html, '1 拆 4 之後，持有單位變成 4 倍、每單位成本變成 1/4，總成本與總價值不變。', '0050 分割直答');
  must(html, '188.65÷4＝47.16', '0050 既有分割數字');
  for (const href of ['../../terms/constituents/', '../../terms/nav/', '../../terms/internal-fees/', '../../terms/tracking-error/']) {
    const n = html.split(href).length - 1;
    if (n !== 1) throw new Error('0050 內連應只出現一次：' + href + ' ×' + n);
    const rel = href.replace(/^\.\.\/\.\.\//, '');
    if (!fs.existsSync(path.join(root, rel, 'index.html'))) throw new Error('0050 連到不存在的頁：' + href);
  }
  const article = html.split('<article class="prose">')[1].split('</article>')[0];
  for (const banned of ['適合買', '買進']) {
    if (article.includes(banned)) throw new Error('0050 正文不該出現 ' + banned);
  }
  must(html, '本內容僅供教育參考，非投資建議', '0050 免責');

  const list = fs.readFileSync(path.join(root, 'learn', 'index.html'), 'utf8');
  const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  must(list, a50.title, '列表卡');
  must(home, a50.title, '首頁卡');
  if (list.includes(a50.seoTitle) || home.includes(a50.seoTitle)) throw new Error('seoTitle 不該出現在列表或首頁');
  if (list.includes(a50.seoDesc) || home.includes(a50.seoDesc)) throw new Error('seoDesc 不該出現在列表或首頁');

  const fees = fs.readFileSync(path.join(root, 'terms', 'internal-fees', 'index.html'), 'utf8');
  const feeTitle = '0050 內扣費用多少？經理費、保管費、總費用率差在哪' + brand;
  const feeDesc = '0050 內扣費用有三個數字別搞混：契約經理費、保管費，和全年實際費用率。這頁用元大投信公開資料（資料日 2026/12/07）白話拆開，並附算法。';
  must(fees, '<title>' + feeTitle + '</title>', 'internal-fees');
  must(fees, '<meta name="description" content="' + feeDesc + '">', 'internal-fees');
  must(fees, '<meta property="og:title" content="' + feeTitle + '">', 'internal-fees');
  must(fees, '<meta property="og:description" content="' + feeDesc + '">', 'internal-fees');
  must(fees, '<link rel="canonical" href="' + site + '/terms/internal-fees/">', 'internal-fees');
  must(fees, '<h1>內扣費用 <span style="font-size:.55em;opacity:.8">Internal Fees</span></h1>', 'internal-fees H1');
  must(fees, 'href="../../learn/0050-intro/">0050 介紹</a>', 'internal-fees 導語');
  if (fees.split('../../learn/0050-intro/').length !== 2) throw new Error('internal-fees 連到 0050 介紹應只有一次');
  for (const bit of ['2026/12/07', '0.0685%', '0.0956%', '0.22%', '2025 全年', '假設例子', '956', '2,200', '2025 全年實際費用率約 0.22%（公開說明書）', '1 兆元以內 0.03%', '逾 1 兆元 0.025%', '24,285.54']) {
    must(fees, bit, 'internal-fees');
  }
  if (html.includes('0.0676%')) throw new Error('0050 介紹不該再寫 0.0676%');
  must(html, '約 0.0685%（資料日 2026/12/07）', '0050 經理費');
  if ((html.match(/約 0\.0685%（資料日 2026\/12\/07）/g) || []).length < 2) {
    throw new Error('0050 正文與圖說都應寫上新的經理費');
  }
  const feeLd = JSON.parse(fees.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  if (feeLd.description !== 'ETF／基金每年從資產中扣除的管理成本。你不會收到帳單，但它會直接反映在淨值上。') {
    throw new Error('internal-fees JSON-LD description 應維持 plain');
  }
  must(fees, '名詞解釋為簡化說明，僅供教育參考，非投資建議。', 'internal-fees 免責');
  const head = fees.split('<div class="pagehead">')[1].split('</div></div>')[0];
  if (!head.includes('依官網級距與同日規模計算的估算值')) throw new Error('導語應說明保管費是估算');
  if (head.includes('1 兆元以內')) throw new Error('級距括號不該留在導語');
  if (!fees.includes('保管費級距是 1 兆元以內 0.03%、逾 1 兆元 0.025%，同日基金規模約 24,285.54 億元')) {
    throw new Error('級距與規模應寫在例子裡');
  }
  const feeArticle = fees.split('<article class="prose">')[1].split('</article>')[0];
  const hrefs = [];
  for (const chunk of [head, feeArticle]) {
    const re = /<a href="(\.\.\/\.\.\/[^"]+)"/g;
    let m;
    while ((m = re.exec(chunk))) hrefs.push(m[1]);
  }
  // 麵包屑和「回股票新手翻譯器」都會連 /terms/，那是既有導覽，不算內容重複。
  const seen = new Set();
  for (const h of hrefs) {
    if (h === '../../' || h === '../../terms/') continue;
    if (seen.has(h)) throw new Error('internal-fees 頁內重複網址 ' + h);
    seen.add(h);
  }
}

module.exports = { assertBuiltLearnSeo };
