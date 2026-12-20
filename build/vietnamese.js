const {analytics,faqMarkup,etf}=require('./vi-extras');
const fs=require('node:fs'),path=require('node:path');
const {art}=require('./home-art');
const {guides,sources}=require('./vi-guides');
const site=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
const root=path.resolve(__dirname,'..');
const V='/vi/',L=V+'learn/',D=V+'tu-dien/',C=V+'#calculator';
const terms=[
 ['開戶','Mở tài khoản','Hỏi về giấy tờ cần mang.'],
 ['居留證','Thẻ cư trú','ARC · Giấy tờ dùng để xác minh tình trạng cư trú.'],
 ['證券戶','Tài khoản chứng khoán','Dùng để giao dịch chứng khoán.'],
 ['交割戶','Tài khoản thanh toán','Tài khoản ngân hàng dùng để thanh toán giao dịch.'],
 ['股票','Cổ phiếu','Một phần quyền sở hữu công ty.'],
 ['指數股票型基金','Quỹ hoán đổi danh mục','ETF · Ví dụ 0050 và 0056.'],
 ['元大台灣50','ETF 0050','Quỹ Yuanta theo dõi chỉ số Taiwan 50.'],
 ['元大高股息','ETF 0056','Quỹ Yuanta tập trung vào cổ phiếu có tỷ suất cổ tức dự báo cao.'],
 ['代號','Mã chứng khoán','Giữ cả số 0 ở đầu mã.'],
 ['買進','Mua','Kiểm tra số lượng và giá trước khi xác nhận.'],
 ['賣出','Bán','Kiểm tra số đơn vị đang có.'],
 ['股','Cổ phiếu hoặc đơn vị quỹ','Đơn vị đếm khi nhập số lượng.'],
 ['張','Lô tiêu chuẩn','Với 0050, một lô gồm 1.000 đơn vị.'],
 ['盤中零股','Lô lẻ trong phiên','Ví dụ mua 30 đơn vị 0050.'],
 ['數量','Số lượng','Kiểm tra đơn vị 股 hay 張.'],
 ['限價','Giá giới hạn','Giá mua tối đa hoặc giá bán tối thiểu.'],
 ['委託','Lệnh giao dịch','Lệnh đã gửi có thể chưa khớp.'],
 ['成交價','Giá khớp lệnh','Giá của giao dịch đã thực hiện.'],
 ['未成交','Chưa khớp','Kiểm tra trạng thái trước khi đặt lại.'],
 ['手續費','Phí giao dịch','Hỏi công ty chứng khoán về mức phí tối thiểu.'],
 ['股息','Cổ tức bằng tiền','Khoản tiền công ty trả cho cổ đông.'],
 ['配息','Phân phối tiền','Số tiền quỹ chi trả có thể thay đổi.'],
 ['殖利率','Tỷ suất cổ tức','Cổ tức mỗi cổ phiếu chia cho giá cổ phiếu.'],
 ['定期定額','Đầu tư định kỳ','Đầu tư một số tiền cố định theo lịch.']
];
const dictionary=`<section class="w dict" id="dictionary"><div class="en-caption">繁體中文 · Tiếng Việt</div><h2><label for="lookup">Tra từ trên ứng dụng chứng khoán</label></h2>
<input type="search" id="lookup" placeholder="Thử 零股, lo le, 0050…" autocomplete="off">
<div class="chips">${['買進','成交','零股','0056'].map(t=>`<button data-term="${t}">${t}</button>`).join('')}</div>
<p id="count" role="status"></p><dl>${terms.map(([zh,vi,d])=>`<div><dt lang="zh-Hant">${zh}</dt><dd><b>${vi}</b> · ${d}</dd></div>`).join('')}</dl><a href="${L}cach-mua-0050-o-dai-loan/">Xem ví dụ đặt lệnh mua 0050 →</a></section>`;
const calculator=`<section class="w" id="calculator"><div class="en-caption">Máy tính lãi kép · NT$</div><h2>Bao lâu để tích lũy 1 triệu Đài tệ?</h2>
<div class="en-columns"><div class="en-pane" id="en-fields"><div class="modes"><button data-mode="time" aria-pressed="true">Bao lâu?</button><button data-mode="pay" aria-pressed="false">Góp bao nhiêu?</button></div>
<label>Mục tiêu (NT$)<input id="goal" inputmode="numeric" value="1.000.000"></label>
<label>Góp mỗi tháng (NT$)<input id="amount" inputmode="numeric" value="3.000"></label>
<label hidden>Số năm (1–40)<input id="years" type="number" min="1" max="40" value="10"></label>
<label>Lợi suất giả định mỗi năm (%)<input type="number" id="rate" step="0.01" min="-10" max="15" value="5"></label>
<div class="presets">${[0,3,5,7].map(r=>`<button data-rate="${r}">${r}%</button>`).join('')}</div></div>
<div class="en-pane output" aria-live="polite"><div id="summary"></div>
<svg id="growth" viewBox="0 0 310 140" role="img" aria-label="Giá trị tích lũy và vốn góp theo thời gian"></svg>
<div class="key" hidden><span>Giá trị dự tính</span><span>Vốn góp</span></div></div></div>
<p class="fine">Bắt đầu từ 0 NT$, góp cuối tháng và tái đầu tư toàn bộ. Lãi suất tháng bằng lãi suất năm chia 12. Chưa tính thuế, phí và lạm phát. Lợi suất chỉ là giả định, bạn có thể lỗ vốn.</p></section>`;
const cards=`<section class="w" id="guides"><div class="en-caption">Cẩm nang · 06 bài</div><h2>Từ mở tài khoản đến đọc lệnh mua</h2><div class="lessons">${guides.map((g,i)=>`<a href="${L+g.slug}/">${art(g.icon)}<div><small>0${i+1}　/　${g.label}</small><h3>${g.title} <span>↗</span></h3><p>${g.desc}</p></div></a>`).join('')}</div></section>`;
function article(g,i){
 const next=guides[i+1];
 return `<article class="w story"><a href="${L}">← Tất cả bài viết</a><div class="lead">${art(g.icon)}<div class="en-caption">Bài 0${i+1} / 06 · ${g.label}</div><h1>${g.title}</h1><p>${g.desc}</p></div>
 <small>Slow Rich Notes · Cập nhật <time datetime="2026-12-20">20/12/2026</time></small><a class="jump" href="#faq">Câu hỏi thường gặp ↓</a>
 ${g.sections.map(([h,p],j)=>`<h2>${h}</h2><p>${p}</p>`+(g.table&&j===(i===4?0:1)?`<table>${g.table.map((row,k)=>'<tr>'+row.map(x=>k?`<td>${x}</td>`:`<th>${x}</th>`).join('')+'</tr>').join('')}</table>`:'')).join('')}
 ${etf(g.slug)}<aside class="manman-note">${g.note}</aside>${g.en?`<a class="related-en" href="/en/learn/${g.en}/">Bài cùng chủ đề bằng tiếng Anh ↗</a>`:""}<p class="fine">Nguồn tham khảo · ${g.refs.map(key=>`<a href="${sources[key][1]}">${sources[key][0]}</a>`).join(' · ')}</p>
 ${faqMarkup(g.slug)}<p><a href="${D}">Tra từ Trung – Việt</a></p><a class="next" href="${next?L+next.slug+'/':C}">${next?'Bài tiếp theo · '+next.title:'Thử máy tính lãi kép'} →</a></article>`;
}
const hero=`<div class="en-hero"><div class="w path-layout"><div><div class="en-caption">Slow Rich Notes · Đài Loan</div><h1>Đầu tư ở Đài Loan,<br><em>từng bước một.</em></h1><p>Từ dòng chữ 零股 trên ứng dụng đến cách mua ETF 0050, cùng Manman tìm hiểu bằng tiếng Việt.</p><a class="btn g" href="#guides">Bắt đầu với 6 bài học ↓</a> <a class="lookup" href="${D}">Tra từ Trung – Việt →</a></div><div class="path-scene"><img src="/assets/manman.svg" width="600" height="411" alt="Manman đang ghi chép chi tiêu"></div></div></div>`;
const pages=[
 [V,'Đầu tư chứng khoán Đài Loan cho người Việt | ETF và lãi kép','Hướng dẫn đầu tư chứng khoán Đài Loan bằng tiếng Việt, từ mở tài khoản đến so sánh ETF 0050 và 0056.',hero+cards+calculator,'/en/','/'],
 [L,'Cẩm nang đầu tư tại Đài Loan','Sáu bài học về chứng khoán và ETF Đài Loan cho người Việt.', '<h1 class="w intro">Cẩm nang đầu tư tại Đài Loan</h1>'+cards,'/en/learn/','/learn/'],
 [D,'Từ điển chứng khoán Trung – Việt','Tra thuật ngữ tiếng Trung trên ứng dụng chứng khoán Đài Loan bằng tiếng Việt.','<h1 class="w intro">Từ điển chứng khoán Trung – Việt</h1>'+dictionary,null],
 ...guides.map((g,i)=>[L+g.slug+'/',g.title,g.desc,article(g,i),null,null])
];
function build(){
 for(const [url,title,desc,body,en,zh] of pages){
 const canonical=site+url;
 const langs=zh?{'zh-Hant':zh,en,vi:url}:{};
 const alternates=Object.entries(langs).filter(([,v])=>v).map(([k,v])=>`<link rel="alternate" hreflang="${k}" href="${site+v}">`).join('');
 const html=`<!doctype html><html lang="vi"><head><meta charset="utf-8">${analytics}<meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} | Chậm mà giàu</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">${alternates}
 <meta property="og:title" content="${title}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="vi_VN"><meta property="og:description" content="${desc}">
 <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':url.startsWith(L)&&url!==L?'Article':'WebPage',headline:title,url:canonical,inLanguage:'vi',description:desc,author:{'@type':'Organization',name:'Slow Rich Notes',url:site}})}</script>
 <link rel="icon" href="/assets/favicon.svg">${['site','home','en','journal','vi'].map(x=>`<link rel="stylesheet" href="/assets/${x}.css?v=vi1">`).join('')}
 ${url===V?'<script defer src="/assets/save-to-18.js?v=vi1"></script>':''}<script defer src="/assets/vi.js"></script></head>
 <body><header class="top"><div class="w en-nav"><a href="/vi/" class="logo">Chậm mà giàu<span>.</span></a><nav aria-label="Điều hướng"><a href="${L}">Bài học</a><a href="${D}">Từ điển</a><a href="${C}">Lãi kép</a></nav><div class="langs"><a lang="zh-Hant" href="${zh||'/'}">${zh?'中文':'中文首頁'}</a><a lang="en" href="${en||'/en/'}">${en?'EN':'EN home'}</a><b>VI</b></div></div></header>
 <main>${body}</main><footer><div class="w"><strong>Chậm mà giàu · Slow Rich Notes</strong><p>Nội dung chỉ phục vụ mục đích học tập, không phải tư vấn đầu tư cá nhân. Đầu tư có rủi ro mất vốn.</p><a href="mailto:slowrichnotes@gmail.com">Liên hệ</a> · <a href="/vi/">Trang chủ</a></div></footer></body></html>`;
 const dir=path.join(root,url);
 fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
 for(const p of [en,zh].filter(Boolean)){
 const file=path.join(root,p,'index.html');
 let s=fs.readFileSync(file,'utf8');
 if(s.includes('hreflang="vi"'))continue;
 s=s.replace('</head>',`<link rel="alternate" hreflang="vi" href="${canonical}"></head>`)
 .replace(/(<a class="lang-link"[^>]*>[^<]*<\/a>)/,`$1<a class="lang-link" lang="vi" href="${url}" aria-label="Tiếng Việt">VI</a>`);
 fs.writeFileSync(file,s);
 }
 }
 fs.writeFileSync(path.join(root,'sitemap-vi.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([url])=>'<url><loc>'+site+url+'</loc></url>').join('\n')}\n</urlset>\n`);
 const robots=path.join(root,'robots.txt');
 if(!fs.readFileSync(robots,'utf8').includes('sitemap-vi.xml'))fs.appendFileSync(robots,'Sitemap: '+site+'/sitemap-vi.xml\n');
}
if(require.main===module)build();
module.exports={build,pages};
