const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

function assetUrl(name) {
  const contents = fs.readFileSync(path.join(__dirname, '..', 'dividends', name));
  const version = createHash('sha256').update(contents).digest('hex').slice(0, 12);
  return `${name}?v=${version}`;
}

module.exports = ({ page, out }) => {
  const body = fs.readFileSync(path.join(__dirname, 'dividends-body.html'), 'utf8');
  out.push(page({
    p: 'dividends/',
    title: '跟著股息找價差',
    desc: '台股預估股利與 5%、6%、7% 殖利率目標價，附信心度與公式失真警示。',
    noCta: true,
    extraHead: `<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="${assetUrl('style.css')}">`,
    body: body.replace('src="app.js"', `src="${assetUrl('app.js')}"`).replace('src="share-card.js"', `src="${assetUrl('share-card.js')}"`)
  }));
};
