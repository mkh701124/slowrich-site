const fs=require('node:fs'),path=require('node:path');
const guides=require('./en-guides');
const {draw}=require('./reading-figures');
const route=g=>'learn/'+g.slug+'/';
const taiwan=require('./en-taiwan');
const field=require('./en-field');
const articles=[...guides,...taiwan,...field];
const originals=[...field,...taiwan].map(route);
const routes=['','learn/',...articles.map(route)];
function alternates(site,p){
 if(!routes.includes(p)||originals.includes(p))return '';
 return `<link rel="alternate" hreflang="zh-Hant" href="${site}/${p}"><link rel="alternate" hreflang="en" href="${site}/en/${p}">`;
}
function language(R,p){
 return routes.includes(p)&&!originals.includes(p)?`<a class="lang-link" lang="en" hreflang="en" href="${R}en/${p}" aria-label="English">EN</a>`:'';
}
const calculator=`<section id="calculator" class="w">
 <div class="en-caption">Savings calculator · Taiwan dollars</div><h2>Plan your first NT$1 million</h2>
 <div class="en-columns">
 <div id="en-fields" class="en-pane">
 <div class="modes"><button data-mode="time" aria-pressed="true">How long?</button><button data-mode="pay" aria-pressed="false">How much a month?</button></div>
 <label>Target (NT$)<input inputmode="numeric" id="target" value="1000000"></label>
 <label id="amount-field">Monthly contribution (NT$)<input inputmode="numeric" id="amount" value="10000"></label>
 <label id="years-field" hidden>Years to invest (1–40)<input inputmode="numeric" id="years" value="10"></label>
 <label>Annual return assumption (%)<input id="rate" type="number" min="-10" max="15" step="0.01" value="5"></label>
 <div class="presets">${[0,3,5,7].map(n=>`<button data-rate="${n}" aria-pressed="${n===5}">${n}%</button>`).join('')}</div>
 </div>
 <div class="en-pane output" aria-live="polite">
 <p id="error" role="alert" hidden></p>
 <div id="answer">
 <span id="question">Estimated time to goal</span><strong id="result">7 years</strong>
 <figure id="curve" hidden><svg viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true"><path id="area" fill="#c7efe6"/><path id="balance" fill="none" stroke="#087467" stroke-width="4"/><path id="principal" fill="none" stroke="#386955" stroke-dasharray="7 5" stroke-width="3"/></svg><figcaption>Start <span id="end"></span></figcaption></figure>
 <div class="totals"><div>Estimated value<b id="value">NT$1,003,287</b></div><div>Contributions<b id="paid">NT$840,000</b></div></div>
 <p id="gap">NT$163,287 above contributions</p><small id="explain">NT$10,000 a month at 5% for 84 months.</small>
 </div></div></div>
 <small>Assumes a zero starting balance, deposits at the end of each month and a constant annual rate divided by 12. Excludes fees, taxes and inflation. Returns can be negative. These are illustrations, not forecasts.</small>
 <noscript>Enable JavaScript to change the default example.</noscript>
 <details id="comparison" hidden><summary>Compare monthly deposits at 3%, 5% and 7%</summary><table><thead><tr><th>Monthly</th><th>3%</th><th>5%</th><th>7%</th></tr></thead><tbody></tbody></table></details>
 </section>`;
function faqBlock(g){
 if(!g?.faq)return '';
 return `<h2>Frequently asked questions</h2><dl class="tw-labels">${g.faq.map(({q,a})=>`<dt>${q}</dt><dd>${a}</dd>`).join('')}</dl><p><small>For educational purposes only; not investment advice.</small></p>`;
}
function faqLd(g){
 if(!g?.faq)return '';
 return `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:g.faq.map(({q,a})=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})}</script>`;
}
function build({ROOT,SITE_URL:site,esc}){
 const brand='Slow Rich Notes';
 for(const p of routes){
  const R='../'.repeat(p.split('/').filter(Boolean).length+1),E=R+'en/';
  const g=articles.find(x=>route(x)===p);
  const local=taiwan.includes(g), series=local?taiwan:field.includes(g)?field:guides, i=series.indexOf(g), next=series[i+1];
  const title=g?.title||(p?'Investing for beginners in Taiwan':'Investing in Taiwan | Stocks, ETFs & savings calculator');
  const desc=g?.desc||(p?'Explore Taiwan stock market hours, brokerage accounts, dividends, 0050 and 0056, plus five illustrated lessons for beginners.':'Learn how Taiwan stocks and ETFs such as 0050 and 0056 work, read the Chinese labels in your brokerage app, and use the savings calculator to plan your first NT$1 million.');
  const url=site+'/en/'+p, image=site+'/assets/journal-en.png';
  const schema={'@context':'https://schema.org','@type':g?'Article':p?'CollectionPage':'WebSite',url,inLanguage:'en',name:p?title:brand,description:desc,image,...(g?{headline:title,author:{'@type':'Organization',name:brand,url:site+'/en/'},mainEntityOfPage:url}:{})};
  const cards=`<section class="w lessons" id="guides"><div class="en-caption">Five illustrated lessons</div><h2>${p?'Choose a starting point':'New to investing? Start here.'}</h2><div class="en-cards">${guides.map((a,j)=>`<a href="${E}${route(a)}">${draw(a.diagram[1][0])}<small>LESSON 0${j+1}</small><h3>${a.short}</h3><p>${a.desc}</p><b>Read guide →</b></a>`).join('')}</div></section>`;
  const collection=`<section id="taiwan" class="w"><div class="en-caption">Taiwan investing · 台股入門</div><h2>What do those four digits mean?</h2>
  <div class="tw-books">${taiwan.map((item,j)=>`<a href="${E}${route(item)}">${draw(j?'yield':'pie')}<div><small lang="zh-Hant">${j?'元大高股息':'元大台灣50'}</small><h3>${item.short}</h3><p>${item.desc}</p></div></a>`).join('')}</div></section>`;
  const hub=`<section class="w" id="field"><div class="en-caption">Taiwan field guides</div><h2>From your first quote to your first trade</h2>
  <div class="tw-books">${field.map(item=>`<a href="${E}${route(item)}">${draw(item.diagram[0][0])}<div><small>${item.label}</small><h3>${item.short}</h3><p>${item.desc}</p></div></a>`).join('')}</div></section>`;
  const hero=`<div class="en-hero"><div class="w path-layout"><div><div class="en-caption">Slow Rich Notes · Taiwan</div>
  <h1>${p?'Investing for <em>beginners</em>':'Investing in Taiwan, <em>in plain English.</em>'}</h1>
  <p>${p?'Learn how Taiwan’s stock market works, compare two ETFs and explore five investing basics.':'Decode the Chinese labels in your brokerage app, compare Taiwan ETFs and plan your first NT$1 million.'}</p>
  <a class="btn g" href="${p?E+route(guides[0]):'#taiwan'}">${p?'Start lesson 1 →':'Explore Taiwan ETFs'}</a></div>
  <div class="path-scene"><img src="${R}assets/manman.svg" width="600" height="411" alt="Manman working on a monthly budget"></div></div></div>`;
  const article=g?`<div class="en-hero"><div class="w narrow"><a href="${E}learn/">← All guides</a><div class="en-caption">${local?'Taiwan ETFs':field.includes(g)?'Taiwan field guide':'Lesson'} 0${i+1} of 0${series.length}</div><h1>${g.title}</h1><p>${g.desc}</p></div></div>
  <div class="w narrow"><figure class="en-figure">${g.diagram.map(([key,label,v])=>`<div>${draw(key)}<span>${label}</span><b>${v}</b></div>`).join('')}</figure>
  <article class="en-pane">${g.body}${faqBlock(g)}<p class="reading-source">Further reading · <a href="${g.source[1]}">${g.source[0]}</a></p>
  <a class="next" href="${next?E+route(next):E+'#calculator'}">${next?'Next · '+next.short:'Try the savings calculator'} →</a></article></div>`:'';
  const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)} | ${brand}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">${alternates(site,p)}
  <meta property="og:type" content="${g?'article':'website'}"><meta property="og:site_name" content="${brand}"><meta property="og:title" content="${esc(title)}"><meta property="og:url" content="${url}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${image}"><meta property="og:locale" content="en_US"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>${faqLd(g)}<link rel="icon" href="${R}assets/favicon.svg"><link rel="stylesheet" href="${R}assets/site.css?v=12-c3"><link rel="stylesheet" href="${R}assets/home.css?v=2"><link rel="stylesheet" href="${R}assets/en.css?v=4"><link rel="stylesheet" href="${R}assets/journal.css?v=1">
  ${p?'':`<script defer src="${R}assets/save-to-18.js?v=en1"></script><script defer src="${R}assets/en-calculator.js?v=2"></script>`}</head>
  <body><header class="top"><div class="w en-nav"><a class="logo" href="${E}">${brand}<span>.</span></a><nav aria-label="Main"><a href="${E}learn/">Guides</a><a href="${E}#calculator">Calculator</a><a class="lang-link" href="${R}${originals.includes(p)?'':p}" hreflang="zh-Hant" lang="zh-Hant">${originals.includes(p)?'中文首頁':'中文'}</a></nav></div></header>
  <main>${article||hero+collection+hub+(p?'':calculator)+cards}</main>
  <footer><div class="w"><strong>Slow Rich Notes.</strong> Build wealth, one step at a time.<p>For educational purposes only. Investing involves risk, including loss of principal. This site does not provide personal investment advice.</p><a href="mailto:slowrichnotes@gmail.com">Contact</a> · <a href="${R}">Taiwan site (Traditional Chinese)</a></div></footer></body></html>`;
  const dir=path.join(ROOT,'en',p);
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
 }
 fs.writeFileSync(path.join(ROOT,'sitemap-en.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(p=>`<url><loc>${site}/en/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
}
module.exports={build,alternates,language,routes,originals};
