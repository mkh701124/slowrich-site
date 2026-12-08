// lede：有填、沒填、未知 id、自連、重複 token，以及同一頁重複網址。
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { renderTermLede, termLedeHtml, assertUniqueTermLinks } = require('./term-lede.js');

const slugFor = id => ({ t13: 'dividend', t14: 'cash-dividend', t16: 'ex-dividend', t46: 'distribution' }[id] || '');

// 有 lede：token 換成連結，其餘文字跳脫，不開任意 HTML。
{
  const raw = '股息是 <b>現金</b> & "股利"。[[t13|股利]]（Dividend），ETF 則是[[t46|配<息>]]。';
  const got = renderTermLede(raw, { selfId: 't14', slugFor });
  assert.strictEqual(
    got.html,
    '股息是 &lt;b&gt;現金&lt;/b&gt; &amp; &quot;股利&quot;。<a href="{R}terms/dividend/">股利</a>（Dividend），ETF 則是<a href="{R}terms/distribution/">配&lt;息&gt;</a>。'
  );
  assert.deepStrictEqual(got.paths, ['/terms/dividend/', '/terms/distribution/']);
}

// 不成對的 [[tID]] 不是 token，原樣跳脫後留在文字裡。
{
  const got = renderTermLede('看 [[t14]] 這裡', { selfId: 't13', slugFor });
  assert.strictEqual(got.html, '看 [[t14]] 這裡');
  assert.deepStrictEqual(got.paths, []);
}

// 沒填 lede（缺欄位、空字串、空白）維持雙語前綴＋plain。
{
  const bi = { line: '股息 英文：Cash Dividend' };
  for (const term of [
    { id: 't14', plain: '通常指公司用現金發給股東的股利。' },
    { id: 't14', plain: '通常指公司用現金發給股東的股利。', lede: '' },
    { id: 't14', plain: '通常指公司用現金發給股東的股利。', lede: '  \n  ' },
  ]) {
    const got = termLedeHtml(term, bi, slugFor);
    assert.strictEqual(got.custom, false);
    assert.deepStrictEqual(got.paths, []);
    assert.strictEqual(got.html, '股息 英文：Cash Dividend。通常指公司用現金發給股東的股利。');
  }
  const plainOnly = termLedeHtml({ id: 'x', plain: '甲<乙' }, null, slugFor);
  assert.strictEqual(plainOnly.html, '甲&lt;乙');
  assert.strictEqual(plainOnly.custom, false);
}

// 未知 id、自連、重複 token、空錨字：建置失敗。
assert.throws(
  () => renderTermLede('連到[[t999|不存在]]。', { selfId: 't14', slugFor }),
  /不存在的詞條：t14 → t999/
);
assert.throws(
  () => renderTermLede('連到[[t14|自己]]。', { selfId: 't14', slugFor }),
  /不可連到自己：t14/
);
assert.throws(
  () => renderTermLede('[[t13|股利]]又[[t13|現金股利]]', { selfId: 't14', slugFor }),
  /只能連一次：t14 → t13/
);
assert.throws(
  () => renderTermLede('[[t13| ]]', { selfId: 't14', slugFor }),
  /缺少錨字：t14 → t13/
);

// [[L:slug|錨字]]：成功、未知 slug、重複、空錨字、自連。
const learnExists = slug => slug === '0050-intro';
{
  const got = renderTermLede('完整對照見[[L:0050-intro|0050 介紹]]。', { selfId: 't61', slugFor, learnExists });
  assert.strictEqual(got.html, '完整對照見<a href="{R}learn/0050-intro/">0050 介紹</a>。');
  assert.deepStrictEqual(got.paths, ['/learn/0050-intro/']);
}
{
  const got = renderTermLede('[[t13|股利]]與[[L:0050-intro|0050 介紹]]', { selfId: 't61', slugFor, learnExists });
  assert.deepStrictEqual(got.paths, ['/terms/dividend/', '/learn/0050-intro/']);
}
assert.throws(
  () => renderTermLede('連到[[L:no-such-intro|沒有]]。', { selfId: 't61', slugFor, learnExists }),
  /不存在的入門文章：t61 → no-such-intro/
);
assert.throws(
  () => renderTermLede('[[L:0050-intro|甲]]又[[L:0050-intro|乙]]', { selfId: 't61', slugFor, learnExists }),
  /只能連一次：t61 → 0050-intro/
);
assert.throws(
  () => renderTermLede('[[L:0050-intro| ]]', { selfId: 't61', slugFor, learnExists }),
  /缺少錨字：t61 → L:0050-intro/
);
assert.throws(
  () => renderTermLede('[[L:0050-intro|自己]]', { selfId: 't61', slugFor, learnExists, selfLearnSlug: '0050-intro' }),
  /不可連到自己：0050-intro/
);
assert.throws(
  () => renderTermLede('[[L:0050-intro|甲]]', { selfId: 't61', slugFor }),
  /無法檢查入門文章：t61 → 0050-intro/
);

// 導語已經連過的路徑，不可再出現在延伸閱讀或相關名詞。
assert.throws(
  () => assertUniqueTermLinks('t14', ['/terms/dividend/', '/terms/ex-dividend/', '/terms/dividend/']),
  /重複網址：t14 → \/terms\/dividend\//
);
assert.throws(
  () => assertUniqueTermLinks('t15', ['/terms/cash-dividend/', '/notes/dividend-yield-english/', '/notes/dividend-yield-english/']),
  /重複網址：t15 → \/notes\/dividend-yield-english\//
);
assert.doesNotThrow(() => assertUniqueTermLinks('t15', [
  '/terms/cash-dividend/',
  '/notes/dividend-yield-english/',
  '/terms/dividend/',
  '/terms/ex-dividend/',
  '/terms/dividend-recovery/',
  '/terms/payout-ratio/',
]));

function emWidth(s) {
  let n = 0;
  for (const ch of s) n += ch.codePointAt(0) <= 0x7f ? 0.5 : 1;
  return n;
}

function must(html, needle, label) {
  if (!html.includes(needle)) throw new Error(label + ' 缺少：' + needle);
}

// 建置後對照規格第 5、6、8 節。只在 node build/build.js 寫完詞條頁之後呼叫。
function assertBuiltDividendPages(root) {
  const site = 'https://slowrichnotes.com';
  const brand = '｜慢慢變有錢';
  const pages = [
    {
      slug: 'cash-dividend',
      title: '股息是什麼？Cash Dividend（現金股利）',
      desc: '股息是什麼？股息英文是 Cash Dividend，也常叫現金股利，指公司用現金發給股東的股利。股利是總稱，可以是現金或股票；配息在股票和 ETF 的用法不一樣。',
      h1: '股息 <span style="font-size:.55em;opacity:.8">現金股利・Cash Dividend</span>',
      crumb: '可以領多少？',
      lede: '股息（Cash Dividend，也常叫現金股利）是公司用現金發給股東的股利。<a href="../../terms/dividend/">股利</a>（Dividend）是總稱，可以是現金或股票；大家說的「配息」，在股票多半指發放股息，在 ETF 則是<a href="../../terms/distribution/">配息</a>（Distribution）。',
      first: ['股息', 'Cash Dividend'],
      plain: '公司用現金發給股東的股利，也叫現金股利。',
      related: ['../../terms/dividend-yield/">殖利率', '../../terms/ex-dividend/">除息', '../../terms/dividend-recovery/">填息', '../../terms/payout-ratio/">配息率'],
      note: false,
    },
    {
      slug: 'dividend',
      title: '股利是什麼？Dividend 和股息的差別',
      desc: '股利是什麼？股利英文是 Dividend，指公司把盈餘分給股東的現金或股票。現金這一種叫股息（Cash Dividend）；配股票則走除權。這一頁先講差別，再連到相關名詞。',
      h1: '股利 <span style="font-size:.55em;opacity:.8">Dividend</span>',
      crumb: '可以領多少？',
      lede: '股利（Dividend）是公司把盈餘等依法可分配的資源，分給股東的現金或股票。現金這一種叫<a href="../../terms/cash-dividend/">股息</a>（Cash Dividend，現金股利）；如果是配股票，會走<a href="../../terms/ex-rights/">除權</a>，不是<a href="../../terms/ex-dividend/">除息</a>。',
      first: ['股利', 'Dividend'],
      plain: '公司把盈餘等依法可分配的資源，分給股東的現金或股票。',
      related: ['../../terms/dividend-yield/">殖利率', '../../terms/dividend-recovery/">填息', '../../terms/payout-ratio/">配息率', '../../terms/distribution/">配息'],
      note: false,
    },
    {
      slug: 'distribution',
      title: '配息英文：Distribution 是什麼？白話解釋',
      desc: '配息英文是 Distribution，指基金或 ETF 把可分配收益發給持有人。股票情境裡，口中的「配息」多半是發放股利或股息，和 ETF 配息的來源不一定相同。',
      h1: '配息 <span style="font-size:.55em;opacity:.8">Distribution</span>',
      crumb: 'ETF 怎麼看？',
      lede: '配息（Distribution）是基金或 ETF 把可分配收益，依規則發給持有人。股票情境裡，大家口中的「配息」通常是指發放<a href="../../terms/dividend/">股利</a>或<a href="../../terms/cash-dividend/">股息</a>（Cash Dividend），和 ETF 配息的來源不一定相同。',
      first: ['配息', 'Distribution'],
      plain: '基金或 ETF 把可分配收益等來源，依規則發給持有人。',
      related: ['../../terms/etf/">ETF', '../../terms/nav/">淨值', '../../terms/premium/">折溢價', '../../terms/tracking-error/">追蹤誤差', '../../terms/payout-ratio/">配息率'],
      note: false,
    },
    {
      slug: 'payout-ratio',
      title: '配息率是什麼？Payout Ratio 白話解釋',
      desc: '配息率是什麼？配息率英文是 Payout Ratio（盈餘分配率），看公司賺的錢有多少比例用現金分給股東。它不是配息本身，實際領到的現金是股息（Cash Dividend）。',
      h1: '配息率 <span style="font-size:.55em;opacity:.8">盈餘分配率・Payout Ratio</span>',
      crumb: '可以領多少？',
      lede: '配息率（Payout Ratio，也叫盈餘分配率）是公司賺的錢裡，有多少比例用現金分給股東。它不是<a href="../../terms/distribution/">配息</a>（Distribution）本身，而是在看分配比例高不高；實際領到的現金是<a href="../../terms/cash-dividend/">股息</a>（Cash Dividend）。',
      first: ['配息率', 'Payout Ratio'],
      plain: '公司賺的錢，有多少比例用現金分給股東。',
      related: ['../../terms/dividend/">股利', '../../terms/dividend-yield/">殖利率', '../../terms/ex-dividend/">除息', '../../terms/dividend-recovery/">填息'],
      note: false,
    },
    {
      slug: 'dividend-yield',
      title: '殖利率是什麼？Dividend Yield 白話解釋',
      desc: '殖利率是什麼？殖利率英文是 Dividend Yield，也叫股息殖利率，大致是現金股利除以股價。高不一定比較好，也可能是股價已經大跌。想看算法和注意事項，看延伸長文。',
      h1: '殖利率 <span style="font-size:.55em;opacity:.8">股息殖利率・Dividend Yield</span>',
      crumb: '可以領多少？',
      lede: '殖利率（Dividend Yield，中文也叫股息殖利率）是用股價衡量，每年<a href="../../terms/cash-dividend/">現金股利</a>大約占多少比例。這一頁先看短定義；怎麼算、為什麼高殖利率有時是股價已經大跌，看下方延伸閱讀。',
      first: ['殖利率', 'Dividend Yield'],
      plain: '用股價衡量，每年現金股利大約占多少比例。',
      related: ['../../terms/dividend/">股利', '../../terms/ex-dividend/">除息', '../../terms/dividend-recovery/">填息', '../../terms/payout-ratio/">配息率'],
      note: true,
    },
    {
      slug: 'ex-dividend',
      title: '除息是什麼？Ex-Dividend 白話解釋',
      desc: '除息是什麼？除息英文是 Ex-Dividend，指從除息日開始買進的人，不參與這次現金股利（股息）分配。參考價通常會先扣掉股息；之後漲回除息前價格叫做填息。',
      h1: '除息 <span style="font-size:.55em;opacity:.8">Ex-Dividend</span>',
      crumb: '可以領多少？',
      lede: '除息（Ex-Dividend）是指從除息日開始買進的人，不參與這次現金股利（Cash Dividend，也就是<a href="../../terms/cash-dividend/">股息</a>）分配。股價參考價通常會先扣掉股息金額；之後漲回除息前價格，叫做<a href="../../terms/dividend-recovery/">填息</a>。',
      first: ['除息', 'Ex-Dividend'],
      plain: '從除息日開始買進的人，不參與這次現金股利分配。',
      related: ['../../terms/dividend/">股利', '../../terms/dividend-yield/">殖利率', '../../terms/ex-rights/">除權', '../../terms/payout-ratio/">配息率'],
      note: false,
    },
    {
      slug: 'dividend-recovery',
      title: '填息是什麼？Dividend Recovery',
      desc: '填息是什麼？填息英文是 Dividend Recovery，指除息後股價回到除息前的價格。填息不是保證，要把股息和股價變動一起算，才知道總報酬。',
      h1: '填息 <span style="font-size:.55em;opacity:.8">Dividend Recovery</span>',
      crumb: '可以領多少？',
      lede: '填息（Dividend Recovery）是<a href="../../terms/ex-dividend/">除息</a>後，股價回到除息前的價格。填息不是保證，要把<a href="../../terms/cash-dividend/">股息</a>和股價變動一起算，才知道總報酬。',
      first: ['填息', 'Dividend Recovery'],
      plain: '除息後，股價回到除息前的價格。',
      related: ['../../terms/dividend/">股利', '../../terms/dividend-yield/">殖利率', '../../terms/ex-rights/">除權', '../../terms/payout-ratio/">配息率'],
      note: false,
    },
    {
      slug: 'ex-rights',
      title: '除權是什麼？Ex-Rights 白話解釋',
      desc: '除權是什麼？除權英文是 Ex-Rights，指從除權日開始買進的人，不參與這次股票股利等權利分配。發的是股票而不是現金股息，參考價也會調整；發現金則是走除息。',
      h1: '除權 <span style="font-size:.55em;opacity:.8">Ex-Rights</span>',
      crumb: '可以領多少？',
      lede: '除權（Ex-Rights）是指從除權日買進的人，不參與這次股票股利等權利分配。發的是股票、不是<a href="../../terms/cash-dividend/">現金股息</a>；發現金則是走<a href="../../terms/ex-dividend/">除息</a>。',
      first: ['除權', 'Ex-Rights'],
      plain: '從除權日買進的人，不參與這次股票股利等權利分配。',
      related: ['../../terms/dividend/">股利', '../../terms/dividend-yield/">殖利率', '../../terms/dividend-recovery/">填息'],
      note: false,
    },
  ];

  for (const p of pages) {
    const file = path.join(root, 'terms', p.slug, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    const full = p.title + brand;
    if (emWidth(full) > 32) throw new Error(p.slug + ' 標題全形寬度超過 32：' + emWidth(full));
    if ([...p.desc].length > 120) throw new Error(p.slug + ' seoDesc 超過 120');
    must(html, '<title>' + full + '</title>', p.slug);
    must(html, '<meta name="description" content="' + p.desc + '">', p.slug);
    must(html, '<meta property="og:title" content="' + full + '">', p.slug);
    must(html, '<meta property="og:description" content="' + p.desc + '">', p.slug);
    must(html, '<link rel="canonical" href="' + site + '/terms/' + p.slug + '/">', p.slug);
    must(html, '<h1>' + p.h1 + '</h1>', p.slug);
    must(html, '› ' + p.crumb + '</div><h1>', p.slug);
    must(html, '<p>' + p.lede + '</p>', p.slug);
    const first = p.lede.split('。')[0];
    for (const word of p.first) {
      if (!first.includes(word)) throw new Error(p.slug + ' 導語第一句缺少 ' + word);
    }
    must(html, '<dt>一句話白話</dt><dd>' + p.plain + '</dd>', p.slug);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    if (ld['@type'] !== 'DefinedTerm' || ld.description !== p.plain) {
      throw new Error(p.slug + ' JSON-LD description 應等於 plain');
    }
    if (ld.url !== site + '/terms/' + p.slug + '/') throw new Error(p.slug + ' JSON-LD url 不對');
    const relStart = html.indexOf('<h2>相關名詞</h2><div class="chips">');
    if (relStart < 0) throw new Error(p.slug + ' 缺少相關名詞');
    const relHtml = html.slice(relStart, html.indexOf('</div>', relStart));
    let cursor = 0;
    for (const chip of p.related) {
      const at = relHtml.indexOf(chip, cursor);
      if (at < 0) throw new Error(p.slug + ' 相關名詞順序不對，缺少 ' + chip);
      cursor = at + chip.length;
    }
    if ((relHtml.match(/<a /g) || []).length !== p.related.length) {
      throw new Error(p.slug + ' 相關名詞數量不對');
    }
    const noteAt = html.indexOf('<h2>延伸閱讀</h2>');
    if (p.note) {
      const note = '<h2>延伸閱讀</h2><div class="chips"><a href="../../notes/dividend-yield-english/">殖利率怎麼算、高殖利率要注意什麼</a></div>';
      must(html, note, p.slug);
      const dlAt = html.indexOf('</dl>');
      if (!(dlAt < noteAt && noteAt < relStart)) throw new Error('t15 延伸閱讀應在定義區塊後、相關名詞前');
      if ((html.match(/dividend-yield-english/g) || []).length !== 1) {
        throw new Error('t15 不該再連一次殖利率長文');
      }
    } else if (noteAt >= 0) {
      throw new Error(p.slug + ' 不該有延伸閱讀');
    }
    const head = html.split('<div class="pagehead">')[1].split('</div></div>')[0];
    const article = html.split('<article class="prose">')[1].split('</article>')[0];
    const hrefs = [];
    for (const chunk of [head, article]) {
      const re = /<a href="(\.\.\/\.\.\/[^"]+)"/g;
      let m;
      while ((m = re.exec(chunk))) hrefs.push('/' + m[1].replace(/^\.\.\/\.\.\//, ''));
    }
    // 導語在 pagehead；延伸閱讀與相關名詞在 article。麵包屑、回列表、免費清單不在這兩段的詞條／筆記連結裡。
    const cluster = hrefs.filter(h => (h.startsWith('/terms/') && h !== '/terms/') || h.startsWith('/notes/'));
    const seen = new Set();
    for (const h of cluster) {
      if (seen.has(h)) throw new Error(p.slug + ' 頁內重複網址 ' + h);
      seen.add(h);
      const rel = h.replace(/^\//, '');
      if (!fs.existsSync(path.join(root, rel, 'index.html'))) throw new Error(p.slug + ' 連到不存在的頁面 ' + h);
    }
    for (const banned of ['台積電', '0050', '0056', '2330', 'TSMC', 'NVDA', '輝達', '聯發科', '元大']) {
      if (html.includes(banned)) throw new Error(p.slug + ' 不該出現特定名稱 ' + banned);
    }
  }

  const list = fs.readFileSync(path.join(root, 'terms', 'index.html'), 'utf8');
  must(list, '現金股利・Cash Dividend</span><p>公司用現金發給股東的股利，也叫現金股利。</p>', '列表');
  must(list, '>配息</b> <span class="alias">Distribution</span><p>基金或 ETF 把可分配收益等來源，依規則發給持有人。</p>', '列表');
  must(list, '>負債比</b> <span class="alias">Debt Ratio</span><p>公司資產裡，有多少比例是靠負債支撐。</p>', '列表');
  for (const q of ['股息', '現金股利', 'cash dividend', '配息', '負債比']) {
    if (!list.toLowerCase().includes(q)) throw new Error('列表搜尋索引缺少 ' + q);
  }

  const unchanged = [
    ['investor-conference', '法說會英文：Investor Conference 是什麼？白話解釋｜慢慢變有錢', '法說會 英文：Investor Conference。公司向投資人說明營運、財務與未來展望的場合。', '法說會英文怎麼說、怎麼聽'],
    ['margin-balance', '融資餘額 英文：Margin Balance｜白話解釋｜慢慢變有錢', '融資餘額 英文：Margin Balance。已用融資買入、尚未償還的融資部位總量或金額。', '融資餘額是什麼？白話一次懂'],
    ['constituents', '成分股 英文：Constituents｜白話解釋｜慢慢變有錢', '成分股 英文：Constituents。組成某個股票指數或 ETF 投資組合的股票。', '成分股英文與權重怎麼看'],
  ];
  for (const [slug, title, lede, anchor] of unchanged) {
    const html = fs.readFileSync(path.join(root, 'terms', slug, 'index.html'), 'utf8');
    must(html, '<title>' + title + '</title>', slug);
    must(html, '<p>' + lede + '</p>', slug);
    must(html, '>' + anchor + '</a>', slug);
  }

  const debt = fs.readFileSync(path.join(root, 'terms', 'debt-ratio', 'index.html'), 'utf8');
  must(debt, '<title>負債比 英文：Debt Ratio｜白話解釋｜慢慢變有錢</title>', 'debt-ratio');
  must(debt, '<p>負債比 英文：Debt Ratio。公司資產裡，有多少比例是靠負債支撐。</p>', 'debt-ratio');
  must(debt, '<dd>公司資產裡，有多少比例是靠負債支撐。</dd>', 'debt-ratio');
  if (debt.includes('<h2>延伸閱讀</h2>')) throw new Error('負債比不該有延伸閱讀');
  if (debt.includes('股利') || debt.includes('股息')) throw new Error('負債比不該連進股利叢集');

  const note = fs.readFileSync(path.join(root, 'notes', 'dividend-yield-english', 'index.html'), 'utf8');
  must(note, '<title>殖利率英文是什麼？Dividend Yield 白話一次懂｜慢慢變有錢</title>', 'dividend-yield note');
  must(note, '<link rel="canonical" href="' + site + '/notes/dividend-yield-english/">', 'dividend-yield note');
}

module.exports = { assertBuiltDividendPages };
