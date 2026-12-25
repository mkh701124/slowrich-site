const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const SITE_URL = (process.env.SITE_URL || 'https://slowrichnotes.com').replace(/\/$/, '');

function assetUrl(name) {
  const contents = fs.readFileSync(path.join(__dirname, '..', 'dividends', name));
  const version = createHash('sha256').update(contents).digest('hex').slice(0, 12);
  return `${name}?v=${version}`;
}

const fmt = (n, dp = 2) => (Number.isFinite(n) ? +n.toFixed(dp) : null);

// 機器可讀的股息站資料（JSON-LD），從 dividends/data/stocks.json 當下快照產生。
// 注意：app.js 是在瀏覽器 fetch stocks.json 渲染表格，爬蟲不跑 JS，所以這份快照
// 是給搜尋引擎／AI 讀的唯一靜態數字來源。stocks.json 每次更新（例如每日收盤價）
// 後，必須重新跑 `node build/build.js` 重新產生 dividends/index.html，
// 否則這裡的數字會停在舊的 price_as_of。快照一律標註資料日，不假裝即時。
// Dataset 層（不含個股數字、只連到資料檔）不受收盤更新影響；
// ItemList 層是註明資料日的快照，過期時以標註的日期為準。
function dividendsLd() {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dividends', 'data', 'stocks.json'), 'utf8'));
  const asOf = data.price_as_of || data.updated_at || '';
  const stocks = data.stocks || [];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        name: '跟著股息找價差 — 台股預估股利與殖利率目標價',
        description: '台股 100 檔預估股利、預估殖利率與 5%、6%、7% 殖利率目標價，附信心度與公式失真警示。' +
          '預估股利 = 預估全年 EPS × 配發率；還原價 = 預估股利 ÷ 近 5 年平均殖利率。預估不是保證，不構成投資建議。',
        url: SITE_URL + '/dividends/',
        inLanguage: 'zh-Hant-TW',
        dateModified: data.updated_at || undefined,
        temporalCoverage: '2022/' + (data.dividend_history_period ? String(data.dividend_history_period.through).slice(0, 4) : ''),
        distribution: {
          '@type': 'DataDownload',
          contentUrl: SITE_URL + '/dividends/data/stocks.json',
          encodingFormat: 'application/json'
        },
        variableMeasured: ['預估股利（元）', '預估殖利率（%）', '6% 目標價（元）', '還原價（元）', '信心度']
      },
      {
        '@type': 'ItemList',
        name: '股利預估排行（資料日：' + asOf + '）',
        numberOfItems: stocks.length,
        itemListElement: stocks.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.name + ' ' + s.code,
          description: '現價 ' + fmt(s.price) + ' 元；預估股利 ' + fmt(s.div_mid) + ' 元；' +
            '預估殖利率 ' + fmt(s.yield_mid) + '%；6% 目標價 ' + fmt(s.target_6pct, 1) + ' 元；' +
            '還原價 ' + fmt(s.implied_price, 1) + ' 元；信心度 ' + s.confidence +
            '（資料日：' + asOf + '，預估不是保證）'
        }))
      }
    ]
  };
}

module.exports = ({ page, out }) => {
  const body = fs.readFileSync(path.join(__dirname, 'dividends-body.html'), 'utf8');
  out.push(page({
    p: 'dividends/',
    title: '跟著股息找價差',
    desc: '台股預估股利與 5%、6%、7% 殖利率目標價，附信心度與公式失真警示。',
    noCta: true,
    extraHead: `<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="${assetUrl('style.css')}">`,
    jsonLd: dividendsLd(),
    body: body.replace('src="app.js"', `src="${assetUrl('app.js')}"`).replace('src="share-card.js"', `src="${assetUrl('share-card.js')}"`)
  }));
};

// 供驗證／補產生靜態頁的腳本共用（例如只重產 dividends/index.html 時）。
module.exports.dividendsLd = dividendsLd;
