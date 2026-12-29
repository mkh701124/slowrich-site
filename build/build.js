// node build/build.js  → 產生所有頁面（clean URL：每頁一個資料夾 index.html，全部相對路徑）
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
// sitemap lastmod 對照表（重建前讀取；見 build/lastmod.js）。Article 的 dateModified 只從這裡來。
const lastmod=require('./lastmod').load(ROOT);
// 正式網址：目前預計 GitHub Pages 專案路徑；接自訂網域時只改這行（並加 CNAME，見 README）
const SITE_URL=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
global.window={};require('./glossary-data.js');const G=window.GLOSSARY;
const ARTS=require('./articles.js');
const NOTES=require('./notes.js');
const {termBilingual,termMetaDescription}=require('./term-bilingual.js');
const {termLedeHtml,assertUniqueTermLinks}=require('./term-lede.js');
const {assertBuiltDividendPages}=require('./term-lede.test.js');
require('./save-to-18.test.js');
require('./goal-1m.test.js');
const noteSlugOk=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;const noteSeen=new Set();
for(const n of NOTES){if(!noteSlugOk.test(n.slug)||noteSeen.has(n.slug))throw new Error('note slug 須為 ASCII kebab-case 且不可重複：'+n.slug);noteSeen.add(n.slug);if(!fs.existsSync(path.join(ROOT,'notes',n.slug,'cover.png')))throw new Error('缺少筆記封面：notes/'+n.slug+'/cover.png');}
// 與 /learn/ 重複、已從 build/notes.js 移除的舊網址。GitHub Pages 沒有 301，只留 meta refresh 殘頁。
const NOTE_REDIRECTS=['before-you-invest-3-things','10-terms-for-financial-news','dca-vs-lump-sum','what-is-a-stock','compound-interest','5-beginner-mistakes','what-is-etf','open-brokerage-account','5-questions-before-investing','twd-fx-outflow','national-security-fund-what','berkshire-q3-buyback','0050-intro','0056-intro','etf-rebalance-1201','us-23h-trading'];
const artBySlug=Object.fromEntries(ARTS.map(a=>[a.slug,a]));
const familyApi=require('./family.js');
for(const s of NOTE_REDIRECTS){
  if(!artBySlug[s])throw new Error('轉址目標不存在：/learn/'+s+'/');
  if(NOTES.some(n=>n.slug===s))throw new Error('與 /learn/ 重複的筆記仍在 build/notes.js：'+s);
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// term slugs
const used=new Set(),slug={};
const kebab=s=>s.toLowerCase().replace(/\//g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
for(const t of G.terms){const asc=[t.name,...t.aliases].find(x=>/^[\x20-\x7e]+$/.test(x));let s=asc?kebab(asc):t.id;if(!s||used.has(s))s=t.id;used.add(s);slug[t.id]=s;}
const T=Object.fromEntries(G.terms.map(t=>[t.id,t]));const C=Object.fromEntries(G.categories.map(c=>[c.id,c]));
const cta=R=>`<section><div class="w"><div class="leadbox"><div><div class="tag l">免費下載</div><h2>《投資新手入門清單》</h2><p class="sub">開始投資前，你該知道的 10 件事，加上 12 個新手名詞小抄。留下 Email，清單寄到你的信箱。</p><a class="btn g" href="${R}lead/">免費領取 →</a></div><div class="prom"><div>✔ 開始投資前該知道的 10 件事</div><div>✔ 12 個新手名詞小抄</div><div>✔ 白話說明，零基礎也看得懂</div></div></div></div></section>`;
const ORG_NAME='慢慢變有錢';
const ORG_EMAIL='hello@slowrichnotes.com';
const ORG_LOGO=SITE_URL+'/assets/journal-zh.png';
const IG_URL='https://www.instagram.com/slow.rich.notes/';
// 文末「導回 IG」整塊是一個連結。筆記／入門可選 igUrl 或 instagramUrl（https）；沒填就用帳號首頁。
// 有單篇網址：文案「看這篇的 IG 圖文版」；沒有：連帳號首頁，文案「到 IG 看更多」。
// 位置：正文結束後，相關筆記與免費清單 CTA 之前。只在 /notes/<slug>/ 與 /learn/<slug>/ 各出現一次。
const IG_MARK='<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.35" cy="6.7" r="1.05" fill="currentColor"/></svg>';
function igReturnHref(entry){
  for(const raw of [entry&&entry.igUrl,entry&&entry.instagramUrl]){
    const href=typeof raw==='string'?raw.trim():'';
    if(/^https:\/\/[^\s"'<>]+$/i.test(href))return href;
  }
  return IG_URL;
}
function igReturnBlock(entry){
  const own=igReturnHref(entry)!==IG_URL;
  const href=esc(igReturnHref(entry));
  const aria=own?'導回 IG：看這篇的 IG 圖文版（另開視窗）':'到 IG 看更多：前往 Instagram @slow.rich.notes（另開視窗）';
  const kicker=own?'導回 IG':'到 IG 看更多';
  const title=own?'看這篇的 IG 圖文版｜@slow.rich.notes':'更多白話投資圖文｜@slow.rich.notes';
  return `<section class="ig-return-sec"><div class="w"><a class="ig-return" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${aria}"><span class="ig-return-mark" aria-hidden="true">${IG_MARK}</span><span class="ig-return-copy"><span class="ig-return-kicker">${kicker}</span><span class="ig-return-title">${title}</span></span><span class="ig-return-go" aria-hidden="true">↗</span></a></div></section>`;
}
// 文章與筆記資料沒有發布日，Article 不填 datePublished，也不做 FAQ。
// dateModified 只填 sitemap lastmod（見 build/lastmod.js）；沒有 lastmod 的頁面不填、不編造。
function articleLd({headline,description,url,image,crumbs,dateModified}){
  return {'@context':'https://schema.org','@graph':[
    {'@type':'Article',headline,description,url,mainEntityOfPage:url,image:image||ORG_LOGO,inLanguage:'zh-Hant-TW',
      ...(dateModified?{dateModified}:{}),
      author:{'@type':'Organization',name:ORG_NAME,url:SITE_URL+'/'},
      publisher:{'@type':'Organization',name:ORG_NAME,url:SITE_URL+'/',logo:{'@type':'ImageObject',url:ORG_LOGO}}},
    {'@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:c.url}))}
  ]};
}
function crumbLd(sectionName,sectionUrl,title,pageUrl){
  return [{name:'首頁',url:SITE_URL+'/'},{name:sectionName,url:sectionUrl},{name:title,url:pageUrl}];
}
function definedTermLd(t,url,bi){
  const def=t&&t.plain&&String(t.plain).trim();
  if(!def)return null;
  const ld={'@context':'https://schema.org','@type':'DefinedTerm',name:bi?bi.zh:t.name,description:def,url,
    inDefinedTermSet:{'@type':'DefinedTermSet',name:'股票新手翻譯器',url:SITE_URL+'/terms/'}};
  if(bi&&bi.alternateName.length)ld.alternateName=bi.alternateName;
  return ld;
}
function websiteLd(){
  return {'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':SITE_URL+'/#organization',name:ORG_NAME,url:SITE_URL+'/',email:ORG_EMAIL,logo:ORG_LOGO,sameAs:[IG_URL]},
    {'@type':'WebSite','@id':SITE_URL+'/#website',name:ORG_NAME,url:SITE_URL+'/',publisher:{'@id':SITE_URL+'/#organization'}}
  ]};
}
const ui=require('./interface');
const english=require('./english');
function page({p,title,desc,body,type='website',noCta=false,extraHead='',image='',canonical,ogUrl,robots,jsonLd,afterCta='',igCta='',cssVer='6'}){
  const depth=p===''?0:p.split('/').filter(Boolean).length;const R='../'.repeat(depth)||'./';
  const rel=s=>s.replace(/\{R\}/g,R).replace(/\{(t\d+)\}/g,(m,id)=>slug[id]);
  const url=SITE_URL+'/'+p;const full=title.includes('慢慢變有錢')?title:title+'｜慢慢變有錢';
  // 404 不宣告 /404/ 為正規網址：noindex、og:url 指回首頁、不輸出 JSON-LD。
  if(p==='404/'){canonical=false;ogUrl=SITE_URL+'/';robots='noindex';jsonLd=null;}
  const canonHref=canonical===false?'':(canonical||url);
  const ogHref=ogUrl===false?'':(ogUrl||url);
  const ogImage=image?(String(image).startsWith('http')?image:SITE_URL+image):SITE_URL+'/assets/journal-zh.png';
  const robotsTag=robots?`<meta name="robots" content="${esc(robots)}">`:'';
  const canonTag=canonHref?`<link rel="canonical" href="${esc(canonHref)}">`:'';
  const ogUrlTag=ogHref?`<meta property="og:url" content="${esc(ogHref)}">`:'';
  const ld=jsonLd?`<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>`:'';
  if(['','family/','family/storybooks/'].includes(p))extraHead+=`<link rel="stylesheet" href="${R}assets/family-daily.css?v=20261228">`;
  const html=`<!doctype html><html lang="zh-Hant-TW"><head>${require("./analytics")}<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title><meta name="description" content="${esc(desc)}">${robotsTag}${canonTag}${english.alternates(SITE_URL,p)}
<meta property="og:type" content="${type}"><meta property="og:site_name" content="慢慢變有錢"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}">${ogUrlTag}<meta property="og:image" content="${ogImage}"><meta property="og:locale" content="zh_TW"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${ogImage}">
<meta name="theme-color" content="#245e4d"><link rel="icon" href="${R}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&display=swap" rel="stylesheet"><link rel="stylesheet" href="${R}assets/site.css?v=${cssVer}-c3">${extraHead}${english.routes.includes(p)?'<link rel="stylesheet" href="'+R+'assets/language.css?v=1">':''}<link rel="stylesheet" href="${R}assets/interface.css?v=3"><link rel="stylesheet" href="${R}assets/journal.css?v=1"><script defer src="${R}assets/interface.js?v=2" data-path="${p}"></script>${ld}</head><body data-area="${p.split('/')[0]}">
${ui.header(R,p,english.language(R,p))}
<main id="ui-main">${extraHead.includes('http-equiv="refresh"')?rel(body):ui.decorate({R,p,title,desc,robots,body:rel(body)})}${igCta}${rel(afterCta)}${noCta?'':cta(R)}</main>
<footer><div class="w foot-grid"><div><b style="color:#fff">慢慢變有錢</b>｜IG <a href="https://www.instagram.com/slow.rich.notes/" rel="noopener">@slow.rich.notes</a>｜<a href="mailto:hello@slowrichnotes.com">hello@slowrichnotes.com</a></div><div><a href="${R}privacy/">隱私權政策</a>・<a href="${R}disclaimer/">免責聲明</a>・<a href="${R}family/">親子專區</a>・<a href="${R}calculators/">試算工具</a>・<a href="${R}tools/">慢慢推薦</a>・<a href="${R}about/">關於</a></div><div><span class="d">僅供教育參考，非投資建議</span>　© 2026 慢慢變有錢</div></div></footer></body></html>`;
  const dir=path.join(ROOT,p);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,p==='404/'?'../404.html':'index.html'),html);
  return p;
}
const out=[];const head=(h,s,crumb='')=>`<div class="pagehead"><div class="w narrow">${crumb}<h1>${h}</h1>${s?`<p>${s}</p>`:''}</div></div>`;
const artCard=a=>`<a class="card" href="{R}learn/${a.slug}/"><small>${a.cat}</small><br><b>${esc(a.title)}</b><p>${esc(a.desc)}</p><span class="more">閱讀 →</span></a>`;
const noteCard=n=>`<a class="card" href="{R}notes/${n.slug}/"><small>${esc(n.cat)}</small><br><b>${esc(n.title)}</b><p>${esc(n.desc)}</p><span class="more">閱讀 →</span></a>`;
const noteTile=n=>`<a class="card notecard" href="{R}notes/${n.slug}/"><img src="{R}notes/${n.slug}/cover.png" alt="${esc(n.coverAlt)}" width="${n.w}" height="${n.h}"><span class="pad"><small>${esc(n.cat)}</small><br><b>${esc(n.title)}</b><p>${esc(n.desc)}</p><span class="more">閱讀 →</span></span></a>`;
const termCard=t=>`<a class="card tcard" href="{R}terms/${slug[t.id]}/"><b>${esc(t.name)}</b><p>${esc(t.plain)}</p></a>`;
function yuanText(n){
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',')+' 元';
}
const {art,illustrated}=require('./home-art.js');
function homeGoalSection(){
  const a50=artBySlug['0050-intro'];
  const aEtf=artBySlug['what-is-etf'];
  if(!a50||!aEtf||!familyApi.ETF_TITLE)throw new Error('首頁試算推薦文章不存在');
  const goalApi=require('../assets/save-to-18.js');
  const demo=goalApi.reachTarget({monthly:10000,target:1000000,annualRate:0.05});
  if(!demo.ok||demo.months!==84||demo.value!==1003287||demo.contributed!==840000||demo.gap!==163287)throw new Error('首頁預設試算結果不符');
  const relItem=(href,cat,title)=>`<li><a href="{R}${href}"><span class="relcat">${esc(cat)}</span>${esc(title)}</a></li>`;
  return `<aside class="w snow-feature" aria-label="慢慢的實體繪本">
  <a class="home-print" href="{R}family/storybooks/snowball/buy/">
    <img src="{R}family/storybooks/snowball/pages/p-01.jpg" width="960" height="960" alt="">
    <span class="snow-copy"><small>實體書團購　／　3–5 歲親子共讀</small>
      <strong>小雪球，滾呀滾！</strong>
      <span>陪孩子從滾雪球學存錢，首刷隨書附存錢挑戰表。</span>
    </span>
    <span class="snow-action">看團購與試讀 <span aria-hidden="true">→</span></span>
  </a>
</aside>
<div class="journal-cover w">
<div><small>生活理財誌　 /　 Money &amp; Life</small>
<h1>慢慢來，<br>也能變有錢。</h1>
<p>從第一份薪水，到第一次投資。<br>一起把錢的事情，慢慢弄懂。</p>
<nav aria-label="首頁捷徑"><a class="btn b" href="{R}learn/before-you-invest-3-things/">從這裡開始</a><a href="#goal-calc">試算我的目標</a></nav>
<aside class="home-books" aria-label="更多親子共讀">
  <a href="{R}family/storybooks/">理財繪本館 →</a>
  <a href="{R}family/storybooks/atm/">《提款機，給我一百萬！》</a>
</aside></div>
<img src="{R}assets/manman.svg" width="600" height="411" fetchpriority="high" alt="戴圓眼鏡的慢慢在桌前記帳，旁邊的計算機顯示三千元">
</div>
${process.env.TAIGI_NEW_YEAR!=='0'?'<div class="w"><a class="seasonEntry" href="{R}family/listen/taigi/grandparents-conversation/"><img src="{R}assets/listen/taigi-entry.jpg" alt=""><span><small>慢慢聽，慢慢講　✦　過年特別企劃</small><strong>今年過年，換孩子問，阿公阿嬤說。</strong>抽一張有聲台語聊天卡，回家聊聊 →</span></a></div>':''}
${require("./listen/home")(esc)}
<section id="home-start" class="w reading-route">
<h2>新手閱讀路線 <i>Reading list</i></h2>
<div class="route-list">
<a href="{R}learn/before-you-invest-3-things/"><small><em>01</em>生活預算</small><h3>投資之前，先做好這三件事</h3><p>緊急預備金要留多少？從每月必要開銷開始算。</p></a>
<a href="{R}learn/what-is-etf/"><small><em>02</em>投資入門</small><h3>買進一張 ETF，買到了什麼？</h3><p>從持股比重看懂分散效果，也看看費用怎麼影響結果。</p></a>
<a href="{R}learn/compound-interest/"><small><em>03</em>複利練習</small><h3>利息留下來，時間有什麼影響？</h3><p>同一筆本金，分別放 10 年、20 年和 40 年，結果差多少？</p></a>
</div><a class="route-more" href="{R}learn/">查看完整學習地圖</a></section>
<section class="calc-sec" id="goal-calc"><div class="w">
<h2 class="journal-rule">存到目標，要多久？ <i>Calculator</i></h2>
<div class="calc-layout">
<div class="calc-panel" id="goal-panel">
<div class="seg" role="group" aria-label="試算模式">
<button type="button" id="goal-mode-time" class="on" aria-pressed="true">算要多久</button>
<button type="button" id="goal-mode-pay" aria-pressed="false">算每月要投多少</button>
</div>
<div class="calc-field" id="goal-field-target">
<label for="goal-target">目標金額（新台幣）</label>
<div class="stepper">
<input id="goal-target" inputmode="numeric" autocomplete="off" maxlength="12" aria-describedby="goal-hint-target" value="1000000">
<button type="button" data-step="goal-target" data-d="-100000" aria-label="目標金額減少 10 萬">−10萬</button>
<button type="button" data-step="goal-target" data-d="-10000" aria-label="目標金額減少 1 萬">−1萬</button>
<button type="button" data-step="goal-target" data-d="10000" aria-label="目標金額增加 1 萬">+1萬</button>
<button type="button" data-step="goal-target" data-d="100000" aria-label="目標金額增加 10 萬">+10萬</button>
</div>
<p class="calc-hint" id="goal-hint-target" hidden></p>
</div>
<div class="calc-field" id="goal-field-amount">
<label for="goal-amount">每月金額（新台幣）</label>
<div class="stepper">
<input id="goal-amount" inputmode="numeric" autocomplete="off" maxlength="12" aria-describedby="goal-hint-amount" value="10000">
<button type="button" data-step="goal-amount" data-d="-1000" aria-label="每月金額減少 1000">−1,000</button>
<button type="button" data-step="goal-amount" data-d="-100" aria-label="每月金額減少 100">−100</button>
<button type="button" data-step="goal-amount" data-d="100" aria-label="每月金額增加 100">+100</button>
<button type="button" data-step="goal-amount" data-d="1000" aria-label="每月金額增加 1000">+1,000</button>
</div>
<p class="calc-hint" id="goal-hint-amount" hidden></p>
</div>
<div class="calc-field" id="goal-field-years" hidden>
<label for="goal-years">目標年數</label>
<div class="stepper age">
<button type="button" id="goal-year-dec" aria-label="目標年數減少 1">−1</button>
<input id="goal-years" inputmode="numeric" autocomplete="off" maxlength="2" aria-describedby="goal-hint-years" value="10">
<button type="button" id="goal-year-inc" aria-label="目標年數增加 1">+1</button>
</div>
<p class="calc-hint" id="goal-hint-years">1–40 年。按月複利、每月月底投入。</p>
</div>
<div class="calc-field">
<span class="calc-label" id="goal-rate-label">年報酬假設</span>
<div class="rates" role="group" aria-labelledby="goal-rate-label">
<button type="button" data-rate="0" aria-pressed="false">0%</button>
<button type="button" data-rate="3" aria-pressed="false">3%</button>
<button type="button" data-rate="5" class="on" aria-pressed="true">5%</button>
<button type="button" data-rate="7" aria-pressed="false">7%</button>
</div>
<div class="rate-custom">
<label for="goal-rate">自訂</label>
<input id="goal-rate" inputmode="decimal" autocomplete="off" placeholder="例如 4.5" aria-describedby="goal-hint-rate">
<span aria-hidden="true">%</span>
</div>
<p class="calc-hint" id="goal-hint-rate">建議範圍 −10%～15%。0% 表示只累積本金、沒有報酬。</p>
<a class="back-to-goal" href="#goal-out">查看試算結果 ↑</a>
</div>
</div>
<div class="calc-results" id="goal-out" aria-live="polite">
<div id="goal-time-block">
<p class="calc-k">大約需要</p>
<p class="calc-num" id="goal-time">${esc(goalApi.formatDuration(demo.months))}</p>
</div>
<div id="goal-pay-block" hidden>
<p class="calc-k">每月需投</p>
<p class="calc-num" id="goal-monthly">—</p>
</div>
<figure id="savings-chart" hidden>
<div class="journal-legend"><span>估值</span><span>投入本金</span></div>
<div class="journal-axis"><span id="scale-top"></span><span id="scale-mid"></span><span>0</span></div>
<svg viewBox="0 0 480 144" aria-hidden="true" preserveAspectRatio="none">
<path d="M0 8H480M0 71H480M0 134H480" stroke="#d2ddcd" stroke-dasharray="5 5"/>
<path id="savings-fill" fill="#a7e9dc" opacity=".65"/>
<path id="savings-value" stroke="#087e72" stroke-width="4" fill="none"/>
<path id="savings-base" stroke="#386955" stroke-dasharray="8 5" stroke-width="3" fill="none"/>
</svg><figcaption><span>起點</span><span id="savings-mid"></span><span id="savings-end"></span></figcaption></figure>
<div class="calc-stats">
<div>
<p class="calc-k" id="goal-value-label">達標時估值</p>
<p class="calc-num" id="goal-fv">${esc(yuanText(demo.value))}</p>
</div>
<div>
<p class="calc-k">投入合計</p>
<p class="calc-num calc-num-sub" id="goal-contrib">${esc(yuanText(demo.contributed))}</p>
</div>
</div>
<p class="calc-gap fv-up" id="goal-gap">高出投入 ${esc(yuanText(demo.gap))}</p>
<p class="calc-cond" id="goal-cond">從 0 開始，每月月底投入 10,000 元，年報酬 5%、按月複利。約 ${esc(goalApi.formatDuration(demo.months))}（${demo.months} 個月）達標。</p>
<label class="real-label">假設年通膨率 <input id="goal-inflation" type="number" min="0" max="20" step="0.1" value="2"> %</label>
<p id="goal-real"></p><small class="goal-caution">報酬與通膨皆為試算假設，未計稅費及內扣費用。實際可能虧損。</small><p class="calc-hint" id="goal-round" hidden></p>
<p class="calc-hint" id="goal-result-hint" hidden></p>
<noscript><p class="calc-hint">瀏覽器沒開 JavaScript，不能改數字，下面的對照表也不會列出。畫面上這組是預設例子：目標 100 萬、每月 10,000 元、年報酬 5%。</p></noscript>
</div>
</div>
<div class="calc-visual">
<h2>每月這些金額，大約要多久</h2>
<p class="sub">目標金額一改，下面就跟著重算。年報酬 3%、5%、7%，一樣是從 0 開始、按月複利、每月月底投入。</p>
<div class="goal-tablewrap"><table class="goal-compare" id="goal-compare"><caption>依目標金額，看不同每月投入與年報酬大約要多久</caption><thead><tr><th scope="col">每月投入</th><th scope="col">3%</th><th scope="col">5%</th><th scope="col">7%</th></tr></thead><tbody id="goal-compare-body"></tbody></table></div>
</div>
<p class="manman-note" id="step-up"></p><p class="goal-disclaimer">報酬是假設，不是保證；僅供教育參考，非投資建議。</p>
<nav class="related-notes goal-reads" aria-labelledby="goal-related"><h2 id="goal-related">接著可以看</h2><ul>
${relItem('learn/dca-vs-lump-sum/','投入方式',artBySlug['dca-vs-lump-sum'].title)}
${relItem('learn/0050-intro/',a50.cat,a50.title)}
${relItem('learn/what-is-etf/',aEtf.cat,aEtf.title)}
${relItem('family/etf-types/','親子理財',familyApi.ETF_TITLE)}
</ul></nav>
</div></section>
<script src="{R}assets/save-to-18.js?v=journal1"></script>`;
}
// HOME
out.push(page({p:'',title:'慢慢變有錢｜投資新手的白話筆記',desc:'從第一份薪水到第一次投資，和慢慢一起認識 ETF、複利與台股股息，用目標試算器安排每月存款。',jsonLd:websiteLd(),cssVer:'12',extraHead:'<link rel="stylesheet" href="./assets/home.css?v=6">',body:`
${homeGoalSection()}
<section class="home-div"><div class="w"><a class="card" href="{R}dividends/"><div><small>股利預估工具</small><h2>跟著股息找價差</h2><p>比較台股 5% / 6% / 7% 殖利率目標價，查看預估股利、信心度與公式失真警示。</p><span class="more">查看股息找價差 →</span></div>
<div class="home-example"><strong>假設每股配 3 元</strong><div>5% 目標價<i></i><b>60 元</b></div><div>6% 目標價<i></i><b>50 元</b></div><div>7% 目標價<i></i><b>42.86 元</b></div></div></a></div></section>
<div id="explore-slot"></div>
<section style="padding-top:0"><div class="w"><h2>股票新手翻譯器</h2><p class="sub">看不懂財經新聞？${G.terms.length} 個術語翻成人話。</p><div class="grid g4">${['t40','t15','t8','t16'].map(id=>illustrated(termCard,T[id])).join('')}</div>
<p style="text-align:center;margin-top:18px"><a class="btn b" href="{R}terms/">查更多名詞 →</a></p></div></section>
<section style="padding-top:0"><div class="w"><h2>最新筆記</h2><p class="sub">同步 IG @slow.rich.notes 圖文。</p><div class="grid g3">${ARTS.slice().reverse().slice(0,3).map(item=>illustrated(artCard,item)).join('')}</div><p style="text-align:center;margin-top:18px"><a class="btn b" href="{R}learn/">看全部 ${ARTS.length} 篇 →</a></p></div></section>
<section style="padding-top:0"><div class="w"><h2>筆記</h2><p class="sub">同一則 IG，寫成可以慢慢讀的短文。</p><div class="grid g3">${NOTES.slice(0,3).map(item=>illustrated(noteCard,item)).join('')}</div><p style="text-align:center;margin-top:18px"><a class="btn b" href="{R}notes/">看全部 ${NOTES.length} 篇筆記 →</a></p></div></section>
<section style="padding-top:0;padding-bottom:0"><div class="w"><div class="card" style="text-align:center"><img class="portrait" src="{R}assets/portrait.svg" width="92" height="92" alt="慢慢" loading="lazy"><h2>我們的承諾</h2><p>不報明牌・不帶單・不給買賣建議。只用白話，陪你慢慢建立自己的投資習慣。</p><a class="more" href="{R}about/">關於慢慢變有錢 →</a></div></div></section>`}));
// LEARN
// 親子理財「市值型 vs 高股息」的正規頁在 /family/etf-types/。這裡只在列表加一張卡，不進 articles.js，也不做 /learn/etf-types/ 轉址頁（列表不要求每張卡都有同名頁）。
// 列表最後一張連到既有 /notes/ 筆記：不進 articles.js、不建 /learn/ 頁、不轉址。
function learnNoteCard(slug,label){
  const n=NOTES.find(x=>x.slug===slug);
  if(!n)throw new Error('新手入門列表缺筆記：'+slug);
  return `<a class="card" href="{R}notes/${n.slug}/"><small>${esc(n.cat)}</small><br><b>${esc(label)}</b><p>${esc(n.desc)}</p><span class="more">閱讀 →</span></a>`;
}
const peLearnCard=learnNoteCard('pe-english','本益比英文怎麼說、怎麼看');
function learnCover(a){
  if(!a||!a.coverAlt)return {html:'',image:''};
  const rel='learn/'+a.slug+'/cover.png';
  if(!fs.existsSync(path.join(ROOT,rel)))return {html:'',image:''};
  const w=Number(a.w),h=Number(a.h);
  if(!(w>0)||!(h>0))throw new Error('learn 封面缺寬高：'+a.slug);
  return {html:`<figure class="coverfig"><img src="{R}${rel}" alt="${esc(a.coverAlt)}" width="${w}" height="${h}"></figure>`,image:'/'+rel};
}
out.push(page({p:'learn/',title:'新手入門筆記',desc:'給投資新手的白話文章：起步準備、觀念、工具與心態。',body:head('新手入門筆記','從零開始，一篇一篇慢慢讀。')+`<section><div class="w"><div class="grid g3">${ARTS.map(artCard).join('')}${familyApi.learnCard()}${peLearnCard}</div></div></section>`}));
ARTS.forEach((a,i)=>{const rel=a.terms.length?`<h2>相關名詞</h2><div class="chips">${a.terms.map(id=>`<a href="{R}terms/${slug[id]}/">${esc(T[id].name)}</a>`).join('')}</div>`:'';
 const nav=`<p style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:24px">${i>0?`<a href="{R}learn/${ARTS[i-1].slug}/">← ${esc(ARTS[i-1].title)}</a>`:'<span></span>'}${i<ARTS.length-1?`<a href="{R}learn/${ARTS[i+1].slug}/">${esc(ARTS[i+1].title)} →</a>`:''}</p>`;
 const learnUrl=SITE_URL+'/learn/'+a.slug+'/';
 const cover=learnCover(a);
 out.push(page({p:`learn/${a.slug}/`,type:'article',title:a.title,desc:a.desc,image:cover.image,cssVer:'11',igCta:igReturnBlock(a),jsonLd:articleLd({headline:a.title,description:a.desc,url:learnUrl,image:cover.image?SITE_URL+cover.image:undefined,dateModified:lastmod.get(learnUrl),crumbs:crumbLd('新手入門',SITE_URL+'/learn/',a.title,learnUrl)}),body:head(esc(a.title),esc(a.desc),`<div class="crumb"><a href="{R}">首頁</a> › <a href="{R}learn/">新手入門</a> › ${a.cat}</div>`)+`<div class="w narrow"><article class="prose">${cover.html}${require('./etf-data').box(a.slug)}${a.body}${rel}<div class="warn">⚠️ 本內容僅供教育參考，非投資建議，投資有風險，請自行評估。</div>${nav}</article></div>`}));});
// NOTES（IG 短文；/learn/ 課程文保持不變）
// 筆記列表只交叉連結既有 /learn/ 文章（NOTE_REDIRECTS），不寫回 build/notes.js、也不當權威筆記頁。
// etf-rebalance-1201、us-23h-trading 是新寫的入門文，只留 /notes/ 轉址，不進「新手入門也有這些」。
const LEARN_CROSS_SLUGS=NOTE_REDIRECTS.filter(s=>s!=='etf-rebalance-1201'&&s!=='us-23h-trading');
const learnCrossLinks=LEARN_CROSS_SLUGS.map(s=>artCard(artBySlug[s])).join('');
out.push(page({p:'notes/',title:'投資新手筆記｜ETF、存錢與財經新聞白話',desc:'把 IG 圖文寫成可以慢慢讀的短文。數字若出現，都是假設例子，僅供教育參考，非投資建議。',body:head('投資新手筆記','把 IG 圖文寫成可以慢慢讀的短文。觀念為主，不報明牌。')+`<section><div class="w"><div class="grid g3">${NOTES.map(noteTile).join('')}</div></div></section>`+`<section style="padding-top:0"><div class="w"><h2>新手入門也有這些</h2><p class="sub">這幾篇完整版在新手入門，點進去讀——避免與筆記重複。</p><div class="grid g3">${learnCrossLinks}</div><p style="text-align:center;margin-top:18px"><a class="btn b" href="{R}learn/">看全部新手入門 →</a></p></div></section>`}));
// 相關筆記只加在 /notes/<slug>/ 正文頁。候選＝build/notes.js（陣列前面＝較新）。
// 先同 cat（維持陣列順序），不足 3 篇再依陣列順序補其他分類。排除自己與 NOTE_REDIRECTS。不讀手動 related 欄位。
const redirectSlug=new Set(NOTE_REDIRECTS);
function relatedNotes(n){
  const pool=NOTES.filter(x=>x&&x.slug!==n.slug&&!redirectSlug.has(x.slug));
  const picked=[...pool.filter(x=>x.cat===n.cat),...pool.filter(x=>x.cat!==n.cat)].slice(0,3);
  const slugs=picked.map(x=>x.slug);
  if(picked.length>3||slugs.includes(n.slug)||slugs.some(s=>redirectSlug.has(s))||new Set(slugs).size!==slugs.length||slugs.some(s=>!noteSlugOk.test(s)))throw new Error('相關筆記選取不合法：'+n.slug);
  return picked;
}
function relatedNotesHtml(n){
  const picked=relatedNotes(n);
  if(!picked.length)return '';
  const items=picked.map(x=>`<li><a href="{R}notes/${x.slug}/"><span class="relcat">${esc(x.cat)}</span>${esc(x.title)}</a></li>`).join('');
  return `<section class="related-sec"><div class="w"><nav class="related-notes" aria-labelledby="related-notes-heading"><h2 id="related-notes-heading">相關筆記</h2><ul>${items}</ul></nav></div></section>`;
}
NOTES.forEach(n=>{const noteUrl=SITE_URL+'/notes/'+n.slug+'/';const noteImage=SITE_URL+'/notes/'+n.slug+'/cover.png';const related=relatedNotesHtml(n);out.push(page({p:`notes/${n.slug}/`,type:'article',title:noteHeadTitle(n),desc:noteHeadDesc(n),image:`/notes/${n.slug}/cover.png`,cssVer:'9',afterCta:related,igCta:igReturnBlock(n),jsonLd:articleLd({headline:n.title,description:n.desc,url:noteUrl,image:noteImage,dateModified:lastmod.get(noteUrl),crumbs:crumbLd('筆記',SITE_URL+'/notes/',n.title,noteUrl)}),body:head(esc(n.title),esc(n.desc),`<div class="crumb"><a href="{R}">首頁</a> › <a href="{R}notes/">筆記</a> › ${esc(n.cat)}</div>`)+`<div class="w narrow"><article class="prose"><figure class="coverfig"><img src="{R}notes/${n.slug}/cover.png" alt="${esc(n.coverAlt)}" width="${n.w}" height="${n.h}"></figure>${n.body}<div class="warn">⚠️ 僅供教育參考，非投資建議。文中若有數字，皆為假設例子，請依自己的狀況調整。投資有風險，請自行評估。</div><p style="margin-top:18px"><a href="{R}notes/">← 回筆記</a></p></article></div>`}));});
// 舊 /notes/<slug>/：canonical 與 meta refresh 指向 /learn/<slug>/。不 push 進 out，因此不進 sitemap、也不出現在列表。
for(const slug of NOTE_REDIRECTS){const a=artBySlug[slug];const target=SITE_URL+'/learn/'+slug+'/';
 page({p:`notes/${slug}/`,title:a.title,desc:'這篇已整理到新手入門。',canonical:target,ogUrl:target,noCta:true,extraHead:`<meta http-equiv="refresh" content="0;url=${target}">`,body:`<div class="w narrow"><article class="prose"><p>這篇已整理到新手入門：<a href="{R}learn/${slug}/">${esc(a.title)}</a>。</p></article></div>`});}
// 筆記可選 seoTitle／seoDesc：只進 <title>、meta description、og:title、og:description。
// H1、頁首說明、JSON-LD、列表卡仍用 title／desc。沒填就與原本相同。
function noteHeadTitle(n){const v=n&&n.seoTitle!=null?String(n.seoTitle).trim():'';return v||n.title;}
function noteHeadDesc(n){const v=n&&n.seoDesc!=null?String(n.seoDesc).trim():'';return v||n.desc;}
// 詞條可選 seoTitle／seoDesc：覆寫這一則的文件標題與 meta（雙語慣例仍是預設）。不改 H1、導言、JSON-LD。
function termSeoTitle(t,bi){const v=t&&t.seoTitle!=null?String(t.seoTitle).trim():'';if(v)return v;return bi?bi.title:`${t.name} 是什麼？白話解釋`;}
function termSeoDesc(t,bi){const v=t&&t.seoDesc!=null?String(t.seoDesc).trim():'';if(v)return v;return bi?termMetaDescription(bi.line,t.plain):`${t.name}：${t.plain}`;}
// 詞條可選 note（筆記 slug）＋ noteAnchor。有填才在定義區塊後輸出一則延伸閱讀；沒填則不輸出任何字元。
function termFurtherReading(t){
  if(!t||t.note==null||String(t.note).trim()==='')return '';
  const noteSlug=String(t.note).trim();
  const anchor=t.noteAnchor==null?'':String(t.noteAnchor).trim();
  if(!noteSlugOk.test(noteSlug)||!noteSeen.has(noteSlug))throw new Error('詞條延伸閱讀的筆記不存在：'+(t.id||'')+' → '+noteSlug);
  if(!anchor)throw new Error('詞條延伸閱讀缺少 noteAnchor：'+(t.id||noteSlug));
  return `<h2>延伸閱讀</h2><div class="chips"><a href="{R}notes/${noteSlug}/">${esc(anchor)}</a></div>\n`;
}
// TERMS index
const cats=G.categories.map(c=>`<button data-c="${c.id}">${esc(c.name)}</button>`).join('');
const list=G.terms.map(t=>`<a class="card tcard" data-c="${t.category}" data-k="${esc([t.name,...t.aliases,t.plain].join(' ').toLowerCase())}" href="{R}terms/${slug[t.id]}/">${art(ui.categoryIcon[t.category])}<b>${esc(t.name)}</b> <span class="alias">${esc(t.aliases.join('・'))}</span><p>${esc(t.plain)}</p></a>`).join('');
out.push(page({p:'terms/',title:'股票新手翻譯器｜投資名詞白話查詢',desc:`${G.terms.length} 個股票、ETF、財經新聞常見名詞，用一句白話解釋，附例子與常見誤解。`,body:head('股票新手翻譯器',`把 ${G.terms.length} 個投資術語翻成人話。輸入名詞、英文或白話都能找。`)+`<section><div class="w"><input class="search" id="q" type="search" placeholder="搜尋：例如 本益比、ETF、除息…" aria-label="搜尋名詞"><div class="cats" id="cats"><button class="on" data-c="">全部</button>${cats}</div><div class="grid g3 tlist" id="list">${list}</div><p class="empty" id="empty" hidden>找不到這個名詞，換個說法試試看。</p></div></section>
<script>(function(){var q=document.getElementById('q'),cs=document.getElementById('cats'),cards=[].slice.call(document.querySelectorAll('#list .card')),cur='';function run(){var v=q.value.trim().toLowerCase(),n=0;cards.forEach(function(c){var ok=(!cur||c.dataset.c===cur)&&(!v||c.dataset.k.indexOf(v)>-1);c.hidden=!ok;if(ok)n++});document.getElementById('empty').hidden=n>0}q.addEventListener('input',run);cs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.c;[].forEach.call(cs.children,function(x){x.classList.toggle('on',x===b)});run()});var p=new URLSearchParams(location.search).get('q');if(p){q.value=p;run()}})();</script>`}));
for(const t of G.terms){const c=C[t.category];const rel=(t.related||[]).filter(id=>T[id]);
 const termUrl=SITE_URL+'/terms/'+slug[t.id]+'/';
 const bi=termBilingual(t);
 const title=termSeoTitle(t,bi);
 const desc=termSeoDesc(t,bi);
 // 有 lede 才改導語；沒填仍是「中文 英文：English。plain」。H1、一句話白話、JSON-LD 仍用 plain。
 const lede=termLedeHtml(t,bi,id=>slug[id]||'');
 const noteHtml=termFurtherReading(t);
 const linkPaths=lede.paths.slice();
 if(noteHtml)linkPaths.push('/notes/'+String(t.note).trim()+'/');
 for(const id of rel)linkPaths.push('/terms/'+slug[id]+'/');
 assertUniqueTermLinks(t.id,linkPaths);
 out.push(page({p:`terms/${slug[t.id]}/`,type:'article',title,desc,cssVer:lede.custom?'7':'6',jsonLd:definedTermLd(t,termUrl,bi),body:head(`${esc(t.name)} <span style="font-size:.55em;opacity:.8">${esc(t.aliases.join('・'))}</span>`,lede.html,`<div class="crumb"><a href="{R}">首頁</a> › <a href="{R}terms/">股票新手翻譯器</a> › ${esc(c.name)}</div>`)+`<div class="w narrow"><article class="prose"><dl class="term">
<dt>一句話白話</dt><dd>${esc(t.plain)}</dd><dt>舉個例子</dt><dd><div class="ex" style="margin:4px 0">${esc(t.example)}</div></dd><dt>怎麼算</dt><dd>${esc(t.formula)}</dd><dt>代表什麼</dt><dd>${esc(t.meaning)}</dd><dt>常見誤解</dt><dd>${esc(t.myth)}</dd><dt>怎麼判斷</dt><dd>${esc(t.judgement)}</dd></dl>
${noteHtml}${rel.length?`<h2>相關名詞</h2><div class="chips">${rel.map(id=>`<a href="{R}terms/${slug[id]}/">${esc(T[id].name)}</a>`).join('')}</div>`:''}<div class="warn">⚠️ 名詞解釋為簡化說明，僅供教育參考，非投資建議。</div><p style="margin-top:18px"><a href="{R}terms/">← 回股票新手翻譯器</a></p></article></div>`}));}
assertBuiltDividendPages(ROOT);
// ABOUT / PRIVACY / DISCLAIMER
const prose=(h,s,b)=>head(h,s)+`<div class="w narrow"><article class="prose">${b}</article></div>`;
out.push(page({p:'about/',title:'關於慢慢變有錢',desc:'慢慢變有錢是給投資新手的白話筆記，不報明牌、不帶單、不給買賣建議。',body:prose('關於慢慢變有錢','投資不用急，慢慢變有錢就好。',`
<div class="hello"><img class="portrait" src="{R}assets/portrait.svg" width="96" height="96" alt="慢慢"><p class="bubble">嗨，我是慢慢，這裡的陪讀角色。一起從第一筆開銷開始，學會看懂自己的錢。</p></div>
<h2>我們在做什麼</h2><p>「慢慢變有錢」是給投資新手的白話筆記，同步經營 IG <a href="https://www.instagram.com/slow.rich.notes/">@slow.rich.notes</a>。我們把常見的投資名詞和觀念翻成人話，幫你在花第一塊錢之前，先把基礎打好。</p>
<h2>我們的原則</h2><ul><li>不報明牌、不帶單、不推薦特定個股、ETF 或券商。</li><li>只講觀念，用白話說明；文章裡的數字都會標明是「假設例子」。</li><li>提醒風險與成本：投資會漲也會跌，過去績效不代表未來。</li></ul>
<h2>你可以從這裡開始</h2><ul><li><a href="{R}learn/">新手入門筆記</a>：從起步準備讀起。</li><li><a href="{R}notes/">筆記</a>：IG 圖文寫成短文。</li><li><a href="{R}terms/">股票新手翻譯器</a>：看不懂的名詞，查一下。</li><li><a href="{R}lead/">《投資新手入門清單》</a>：免費領取，跟著勾選。</li></ul>
<h2>聯絡我們</h2><p>Email：<a href="mailto:hello@slowrichnotes.com">hello@slowrichnotes.com</a><br>IG：<a href="https://www.instagram.com/slow.rich.notes/">@slow.rich.notes</a></p>`)}));
out.push(page({p:'privacy/',title:'隱私權政策',desc:'慢慢變有錢如何蒐集、使用與保存你的個人資料，以及如何查詢或刪除。',body:prose('隱私權政策','依《個人資料保護法》說明我們如何處理你的資料。',`
<p>慢慢變有錢（以下稱「本單位」）重視你的個人資料。本政策說明你在本網站領取《投資新手入門清單》或《一人公司：下載員工清單》時，我們如何蒐集、處理與利用你的資料。</p>
<h2>蒐集哪些資料</h2><ul><li>Email（必填）</li><li>稱呼（選填，不填不影響領取）</li><li>同意紀錄：同意時間、同意文字版本、來源頁面</li></ul>
<h2>蒐集目的</h2><p>寄送《投資新手入門清單》或《一人公司：下載員工清單》、教育內容電子報與相關活動通知（行銷、消費者及客戶管理與服務）。我們不會出售你的資料，也不會提供給其他第三人。</p>
<h2>如何儲存</h2><p>你送出的資料會儲存在本單位的 Google 試算表（Google Sheet），並透過 Google 服務寄送 Email。利用地區包含中華民國境內，以及 Google 雲端服務主機所在地區。利用對象為本單位及受託處理寄信、資料儲存之服務提供者。</p>
<h2>利用期間</h2><p>自你同意起，至你退訂或要求刪除為止。</p>
<h2>你的權利：查詢、更正、刪除</h2><p>依個資法第 3 條，你可以請求查詢、閱覽、製給複本、補充或更正、停止蒐集處理利用或刪除你的資料。請用你登記的 Email 寄信到 <a href="mailto:hello@slowrichnotes.com">hello@slowrichnotes.com</a>，說明你要查詢或刪除，我們收到後會處理並回覆你。每封信件也都附有退訂方式。</p>
<h2>不提供的影響</h2><p>Email 與同意為必要；若不提供，將無法寄送清單。</p>
<h2>慢慢的新書信箱</h2><p>家長可自願填寫 Email，確認後只接收新繪本上架通知。免費閱讀、下載與團購許願都不需要訂閱。慢慢變有錢透過 Google 試算表與 Apps Script 保存信箱、來源頁、同意時間與版本、確認與退訂狀態及寄送紀錄，資料可能在境外處理。確認連結一天後失效，過期待確認資料會定期清除。每封通知可退訂，退訂後停止寄送並保留必要的停寄紀錄。如需查詢、更正或刪除資料，請聯絡 hello@slowrichnotes.com。</p>
<h2>網站其他技術</h2><p>本網站使用 Google Fonts 載入字型。本網站使用 Google Analytics 4（GA4）與 Cookie 記錄匿名瀏覽與點擊事件，以改善網站內容，不收集個人姓名或信箱等識別資料。</p>
<h2>聯絡方式</h2><p>慢慢變有錢｜<a href="mailto:hello@slowrichnotes.com">hello@slowrichnotes.com</a></p>
<p class="note">最後更新：2026 年 12 月</p>`)}));
out.push(page({p:'disclaimer/',title:'免責聲明',desc:'慢慢變有錢的所有內容僅供教育參考，非投資建議。',body:prose('免責聲明','僅供教育參考，非投資建議。',`
<ul><li>本網站、IG @slow.rich.notes 及《投資新手入門清單》的內容，僅供投資理財教育參考，不構成任何投資建議、要約或推薦。</li>
<li>我們不推薦特定個股、ETF、基金或券商，也不提供買賣時機建議。</li>
<li>文章中的數字與例子皆為「假設例子」，用來說明觀念，不代表實際或未來報酬；計算通常未計稅費與內扣費用。</li>
<li>投資有風險，價格會漲也會跌，可能損失本金。過去績效不代表未來。</li>
<li>名詞解釋為簡化說明，實際定義與規則請以主管機關、交易所、發行機構或券商的官方資料為準。</li>
<li>做任何投資決定前，請依自己的財務狀況、目標與風險承受度自行評估，必要時諮詢合格專業人士。</li></ul>
<p>如有內容錯誤，歡迎來信 <a href="mailto:hello@slowrichnotes.com">hello@slowrichnotes.com</a> 告訴我們。</p>`)}));
// TOOLS：新手理財課程推薦頁。網址維持 /tools/。試算工具在 /calculators/。
{const card=(n,r,b)=>`<div class="card tl"><span class="ex-badge">範例</span><b>${n}</b><p>${r}</p><a class="btn g tbtn" href="#" aria-disabled="true" rel="sponsored nofollow" onclick="return false">${b}</a></div>`;
const rc=(n,by,r,pr,st,u)=>`<div class="card tl"><b>${n}</b><small class="meta">${by}</small><p>${r}</p><div class="price"><b>${pr}</b> <small>價格以平台為準</small></div><small class="meta">${st}（資料以平台為準）</small><a class="btn g tlive" href="${u}" target="_blank" rel="sponsored nofollow noopener">看課程介紹 ↗</a></div>`;
const cat=(i,h,s,cs)=>`<section class="tsec"><div class="w"><h2>${i} ${h}</h2><p class="sub">${s}</p><div class="grid g3">${cs.join('')}</div></div></section>`;
const css=`<style>.disc{background:#FEF3C7;border-bottom:2px solid #F59E0B;color:#245e4d;font-size:12px;line-height:1.5;padding:5px 12px;text-align:center}.tl{position:relative;display:flex;flex-direction:column;gap:6px}.tl p{flex:1}.ex-badge{position:absolute;top:12px;right:12px;background:#FEF3C7;color:#B45309;border:1px solid #F59E0B;border-radius:99px;font-size:12px;padding:1px 10px;font-weight:700}.meta{color:#386955;font-size:12.5px}.price b{color:#245e4d;font-size:18px}.price small{color:#386955;font-size:12px}.tlive{align-self:flex-start;margin-top:6px}.ex-badge.free{background:#DCFCE7;color:#166534;border-color:#22C55E}.g4c{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}.tbtn{align-self:flex-start;opacity:.75;cursor:not-allowed}.tsec{padding-top:8px;padding-bottom:8px}.thead{display:flex;align-items:center;gap:18px}.thead img{width:90px;height:auto}.tcta{display:flex;align-items:center;gap:18px;background:#245e4d;color:#fff;border-radius:18px;padding:22px}.tcta h2{color:#fff;margin:0 0 6px}.tcta p{color:#e1ebdb;margin:0 0 12px}.tcta img{width:80px;height:auto;flex:none}@media(max-width:600px){.tcta{flex-direction:column;text-align:center}.tcta img{width:56px}.thead img{width:60px}}</style>`;
out.push(page({p:'tools/',title:'慢慢推薦',desc:'慢慢整理給投資新手的理財入門線上課程，含免費的證交所投資通識課。',extraHead:css,body:`
<div class="disc">📢 本頁含推薦連結，購買我們可能獲佣金，不影響你的價格</div>
<div class="pagehead"><div class="w narrow thead"><img class="portrait" src="{R}assets/portrait.svg" width="96" height="96" alt="慢慢"><div><h1>慢慢推薦</h1><p>想有系統地學理財，可以從這幾堂入門課開始。慢慢會持續整理更新。</p></div></div></div>
${cat('🎓','線上課程','想要有系統地學，可以從課程開始。價格、評分與人數以平台為準。',[
rc('Adam 個人理財術：從培養財務認知開始！','莫彩曦 Hailey｜Hahow','從建立財務認知開始，適合想先整理自己金錢觀的人。','NT$2,250','4.9★・5,009 人','https://shopsquare.co/3URV4'),
rc('小資族理財的第一堂入門課','李柏鋒｜Hahow','以小資族為對象的理財入門課，適合剛開始規劃的人。','NT$1,688','4.9★・3,479 人','https://joymall.co/3URV8'),
rc('動盪時代的資產配置：王伯達人生財務規劃學','王伯達｜Hahow','談資產配置與人生財務規劃，適合想看整體規劃的人。','NT$3,500','5.0★・3,025 人','https://joymall.co/3URVE'),
`<div class="card tl"><span class="ex-badge free">免費</span><b>全民投資通識課</b><small class="meta">臺灣證券交易所｜PressPlay</small><p>由證交所推出的投資通識課，免費、適合打基礎。</p><small class="meta">此為免費資源，非推薦連結</small><a class="btn b tlive" href="https://www.pressplay.cc/project/04410BD69246CB371A74D26B9778E20D/about" target="_blank" rel="noopener">免費觀看 ↗</a></div>`])}
<section class="tsec"><div class="w"><div class="tcta"><img class="portrait" src="{R}assets/portrait.svg" width="96" height="96" alt="慢慢"><div><h2>還不知道從哪開始？</h2><p>先領取免費的《投資新手入門清單》，跟著勾選，一次做一件事。</p><a class="btn g" href="{R}lead/">領取《投資新手入門清單》→</a><p style="margin:10px 0 0;font-size:14px"><a href="{R}lead/oneperson/" style="color:#F59E0B;font-weight:700">你要的是一人公司做事系統？</a></p></div></div></div></section>
<section class="tsec"><div class="w narrow"><div class="warn">⚠️ 本頁為教育性質整理，不推薦任何個股、ETF 或特定投資標的；推薦連結內容請自行評估。僅供教育參考，非投資建議。</div></div></section>`,noCta:true}));}
// 試算工具。內容在 build/tools.js，頁殼仍由 page() 產生。要先寫出 /calculators/，存到 18 歲的「更多試算工具」才有得連。
require('./dividends.js')({page,out});
out.push(page({
  p:'ai-tools/',
  title:'學習加速工具區',
  desc:'用雙語隨看將英文字幕翻成繁體中文或中英雙語，包含 Codex、Claude、Gemini 等平台的使用方式。',
  noCta:true,
  extraHead:'<link rel="stylesheet" href="guide.css?v='+require('crypto').createHash('sha256').update(fs.readFileSync(path.join(ROOT,'ai-tools','guide.css'))).digest('hex').slice(0,12)+'">',
  body:fs.readFileSync(path.join(__dirname,'ai-tools-body.html'),'utf8')
}));
require('./tools.js')({page,head,out,SITE_URL});
// FAMILY：親子理財。內容在 build/family.js，頁殼仍由 page() 產生。
require('./storybooks')({page,out,SITE_URL});
require('./listen')({page,out,articleLd,crumbLd,SITE_URL,esc});
familyApi({page,head,out,articleLd,crumbLd,SITE_URL,lastmod});
// 404 分支：不輸出指向 /404/ 的 canonical；noindex；og:url 為首頁；無 JSON-LD。檔案仍是根目錄 404.html。
page({p:'404/',title:'找不到這一頁',desc:'找不到這一頁。',canonical:false,ogUrl:SITE_URL+'/',robots:'noindex',body:prose('找不到這一頁','網址可能打錯了，或這一頁已經搬家。',`<p>你可以：</p><ul><li><a href="/">回首頁</a></li><li><a href="/">到股票新手翻譯器查名詞</a></li></ul>`),noCta:true});
fs.rmSync(path.join(ROOT,'404'),{recursive:true,force:true});
// sitemap / robots
// sitemap 不含 /404/，也不含與 /learn/ 重複的 /notes/ 轉址殘頁。
ui.pages.find(x=>x.path==='').aliases=['百萬目標試算','100萬','複利試算'];
ui.pages.find(x=>x.path==='family/save-to-18/').aliases=['教育金試算','存到18歲'];
for(const term of G.terms){
  const entry=ui.pages.find(x=>x.path==='terms/'+slug[term.id]+'/');
  Object.assign(entry,{name:term.name,plain:term.plain,aliases:term.aliases});
}
fs.writeFileSync(path.join(ROOT,'assets/library.json'),JSON.stringify([...ui.pages,{path:'lead/oneperson/',title:'一人公司：下載員工清單',desc:'免費下載',group:'免費下載'},{path:'lead/',title:'免費領取投資新手入門清單',desc:'新手名詞小抄',group:'免費下載'}]));
const all=[...out.filter(p=>p!=='404/'),'lead/','lead/oneperson/'];
for(const must of ['family/','family/open-child-account/','family/etf-types/','family/save-to-18/','tools/','calculators/']){if(!all.includes(must))throw new Error('sitemap 缺少 '+must);}
if(all.includes('learn/etf-types/'))throw new Error('sitemap 不該有 learn/etf-types/');
if(all.includes('recommend/'))throw new Error('sitemap 不該有 recommend/');
english.build({ROOT,SITE_URL,esc});
require('./vietnamese').build();
require('./languages').apply();
require('./sitemaps').build();
{
  const home=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  const a50=artBySlug['0050-intro'];
  const aEtf=artBySlug['what-is-etf'];
  for(const needle of [
    '慢慢來，<br>也能變有錢。',
    '存到目標，要多久？',
    '報酬是假設，不是保證；僅供教育參考，非投資建議。',
    'href="./learn/0050-intro/"',
    'href="./learn/what-is-etf/"',
    'href="./family/etf-types/"',
    a50.title,
    aEtf.title,
    familyApi.ETF_TITLE,
    '新手閱讀路線',
    '我們的承諾',
    'src="./assets/save-to-18.js?v=journal1"',
    'id="goal-compare-body"></tbody>'
  ]){
    if(!home.includes(needle))throw new Error('首頁試算缺：'+needle);
  }
  if(home.includes('投資不用急')||home.includes('一人公司')||home.includes('資產要翻到'))throw new Error('舊的首頁開頭還在');
  const latest=home.slice(home.indexOf('<h2>最新筆記</h2>'),home.indexOf('<h2>筆記</h2>'));
  const a56=artBySlug['0056-intro'];
  if(!a56||!latest.includes('href="./learn/0056-intro/"')||!latest.includes(a56.title))throw new Error('首頁最新筆記應保留 0056');
  if(latest.includes('etf-types'))throw new Error('這篇不該出現在首頁最新筆記');
  const tableBody=home.split('id="goal-compare-body">')[1].split('</tbody>')[0];
  if(tableBody.trim())throw new Error('對照表不該寫死數字');
  const learn=fs.readFileSync(path.join(ROOT,'learn/index.html'),'utf8');
  const peCard='href="../notes/pe-english/"';
  if(!learn.includes(peCard)||!learn.includes('本益比英文怎麼說、怎麼看'))throw new Error('新手入門列表缺本益比筆記卡');
  if((learn.match(/notes\/pe-english\//g)||[]).length!==1)throw new Error('本益比筆記卡應只出現一次');
  if(learn.includes('learn/pe-english'))throw new Error('不該有 /learn/pe-english/');
  const grid=learn.split('<div class="grid g3">')[1].split('</div></div></section>')[0];
  if(!grid.endsWith(peLearnCard.replaceAll('{R}','../')))throw new Error('本益比筆記卡應在列表最後');
  const notePage=fs.readFileSync(path.join(ROOT,'notes/pe-english/index.html'),'utf8');
  if(!notePage.includes('<link rel="canonical" href="'+SITE_URL+'/notes/pe-english/">'))throw new Error('筆記 canonical 被改掉');
  if(notePage.includes('http-equiv="refresh"'))throw new Error('筆記不該是轉址頁');
  const term=fs.readFileSync(path.join(ROOT,'terms/pe/index.html'),'utf8');
  if(!term.includes('href="../../notes/pe-english/"'))throw new Error('/terms/pe/ 應連到筆記');
  if(term.includes('learn/pe-english'))throw new Error('/terms/pe/ 不該連到 /learn/pe-english/');
  if(!all.includes('notes/pe-english/')||all.includes('learn/pe-english/'))throw new Error('sitemap 的本益比網址不對');
  const notesIdx=fs.readFileSync(path.join(ROOT,'notes/index.html'),'utf8');
  const cross=notesIdx.split('新手入門也有這些')[1]||'';
  if(cross.includes('pe-english'))throw new Error('新手入門也有這些不該出現 pe-english');
  if(cross.includes('etf-rebalance-1201'))throw new Error('新手入門也有這些不該出現 etf-rebalance-1201');
  if(cross.includes('us-23h-trading'))throw new Error('新手入門也有這些不該出現 us-23h-trading');
  const rebal=fs.readFileSync(path.join(ROOT,'learn/etf-rebalance-1201/index.html'),'utf8');
  if(!rebal.includes('learn/etf-rebalance-1201/cover.png')||!rebal.includes('僅供教育參考，非投資建議'))throw new Error('換股文缺封面或免責');
  if(!fs.existsSync(path.join(ROOT,'learn/etf-rebalance-1201/cover.png')))throw new Error('換股文缺封面檔');
  const redir=fs.readFileSync(path.join(ROOT,'notes/etf-rebalance-1201/index.html'),'utf8');
  if(!redir.includes('http-equiv="refresh"')||!redir.includes('/learn/etf-rebalance-1201/'))throw new Error('notes 轉址頁應導向 learn');
  const night=fs.readFileSync(path.join(ROOT,'learn/us-23h-trading/index.html'),'utf8');
  if(!night.includes('learn/us-23h-trading/cover.png')||!night.includes('僅供教育參考，非投資建議'))throw new Error('23 小時文缺封面或免責');
  if(!night.includes('資料日 2026/12/07')||!night.includes('10:00–17:00')||!night.includes('17:00–22:30')||!night.includes('22:30–隔日 05:00')||!night.includes('隔日 05:00–09:00')||!night.includes('09:00–10:00'))throw new Error('23 小時文缺時段或資料日');
  if(!night.includes('夏令')||!night.includes('提早 1 小時'))throw new Error('23 小時文缺夏令說明');
  for(const href of ['../../terms/trading-volume/','../../learn/what-is-etf/','../../learn/what-is-a-stock/','../../learn/open-brokerage-account/','../../notes/us-stocks-1109/']){
    if(!night.includes('href="'+href+'"'))throw new Error('23 小時文缺內鏈：'+href);
  }
  for(const banned of ['中信','康和','兆豐','群益','富邦','元大','國泰','輝達','台積電']){
    if(night.includes(banned))throw new Error('23 小時文不該點名：'+banned);
  }
  if(!fs.existsSync(path.join(ROOT,'learn/us-23h-trading/cover.png')))throw new Error('23 小時文缺封面檔');
  const nightRedir=fs.readFileSync(path.join(ROOT,'notes/us-23h-trading/index.html'),'utf8');
  if(!nightRedir.includes('http-equiv="refresh"')||!nightRedir.includes('/learn/us-23h-trading/'))throw new Error('notes 轉址頁應導向 23 小時文');
  if(!all.includes('learn/us-23h-trading/')||all.includes('notes/us-23h-trading/'))throw new Error('sitemap 的 23 小時網址不對');
  if(fs.readFileSync(path.join(ROOT,'build/notes.js'),'utf8').includes('us-23h-trading'))throw new Error('23 小時文不該寫進 notes.js');
}
const skippedBi=G.terms.filter(t=>!termBilingual(t));
console.log('pages',all.length,'terms',G.terms.length,'articles',ARTS.length,'notes',NOTES.length);
console.log('bilingual',G.terms.length-skippedBi.length,'skipped',skippedBi.map(t=>t.id+':'+t.name).join('、')||'none');
// 404 可能在任何深度被顯示 → 改用絕對網址
{const f=path.join(ROOT,'404.html');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/(href|src)="\.\.\/([^"]*)"/g,(m,a,b)=>`${a}="${SITE_URL}/${b}"`).replace(/href="\/"/g,`href="${SITE_URL}/"`).replace(`href="${SITE_URL}/">到股票`,`href="${SITE_URL}/terms/">到股票`));}
