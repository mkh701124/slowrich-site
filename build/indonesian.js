const fs=require('node:fs'),path=require('node:path');
const {art}=require('./home-art');
const {analytics}=require('./vi-extras');
const {guides,sources}=require('./id-guides');
const {dictionary,calculator,data}=require('./id-tools');
const root=path.join(__dirname,'..');
const site=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
const L='/id/learn/',D='/id/kamus/',C='/id/#calculator';
const hero=`<div class="en-hero"><div class="w path-layout"><div><div class="en-caption">Slow Rich Notes · Taiwan</div><h1>Investasi di Taiwan,<br><em>selangkah demi selangkah.</em></h1><p>Kenali istilah Mandarin di aplikasi saham, bandingkan ETF 0050 dan 0056, lalu hitung target tabungan Anda dalam dolar Taiwan.</p><a class="btn g" href="#guides">Mulai belajar ↓</a> <a class="lookup" href="${D}">Kamus saham →</a></div><div class="path-scene"><img src="/assets/manman.svg" width="600" height="411" alt="Manman mencatat pengeluaran bulanan"></div></div></div>`;
const cards=`<section class="w" id="guides"><div class="en-caption">Panduan untuk WNI · 06 bacaan</div><h2>Dari membuka rekening hingga membeli ETF</h2><div class="lessons">${guides.map((g,i)=>`<a href="${L+g.slug}/">${art(g.icon)}<div><small>0${i+1}　/　${g.label}</small><h3>${g.title} <span>↗</span></h3><p>${g.desc}</p></div></a>`).join('')}</div></section>`;
function article(g,i){
 const next=guides[i+1];
 const schema={'@context':'https://schema.org','@type':'FAQPage',inLanguage:'id',mainEntity:g.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
 return `<article class="w story"><a href="${L}">← Semua panduan</a><div class="lead">${art(g.icon)}<div class="en-caption">Panduan 0${i+1} / 06 · ${g.label}</div><h1>${g.title}</h1><p>${g.desc}</p></div>
 <small>Slow Rich Notes · Diperbarui <time datetime="2026-12-20">20 Desember 2026</time></small><a href="#faq" class="jump">Pertanyaan umum ↓</a>
 ${g.sections.map(([h,p],j)=>`<h2>${h}</h2><p>${p}</p>`+(j===(g.table?1:0)?data(g):'')).join('')}
 <aside class="manman-note">${g.note}</aside><p class="fine">Sumber · ${g.refs.map(k=>`<a href="${sources[k][1]}">${sources[k][0]}</a>`).join(' · ')}</p>
 <section id="faq"><h2>Pertanyaan umum</h2>${g.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section><script type="application/ld+json">${JSON.stringify(schema)}</script>
 <p><a href="${D}">Buka kamus Mandarin–Indonesia</a></p><a class="next" href="${next?L+next.slug+'/':C}">${next?'Selanjutnya · '+next.title:'Coba kalkulator bunga majemuk'} →</a></article>`;
}
const pages=[
 ['/id/','Investasi di Taiwan untuk WNI | Saham, ETF dan tabungan','Panduan investasi di Taiwan dalam bahasa Indonesia. Pelajari cara membuka rekening, membeli ETF dan menghitung tabungan.',hero+cards+calculator],
 [L,'Panduan saham Taiwan untuk pemula','Enam panduan berbahasa Indonesia tentang rekening efek, ETF dan pesanan satuan di Taiwan.','<h1 class="w intro">Panduan saham Taiwan untuk pemula</h1>'+cards],
 [D,'Kamus saham Mandarin–Indonesia','Cari arti istilah Mandarin di aplikasi sekuritas Taiwan, termasuk 零股, 買進 dan 成交價.','<h1 class="w intro">Kamus saham Mandarin–Indonesia</h1>'+dictionary],
 ...guides.map((g,i)=>[L+g.slug+'/',g.title,g.desc,article(g,i)])
];
function build(){
 for(const [url,title,desc,body] of pages){
 const hub=url==='/id/'||url===L;
 const suffix=url===L?'learn/':'';
 const langs=hub?{'zh-Hant':'/'+suffix,en:'/en/'+suffix,vi:'/vi/'+suffix,id:url}:{};
 const canonical=site+url;
 const alt=Object.entries(langs).map(([k,v])=>`<link rel="alternate" hreflang="${k}" href="${site+v}">`).join('');
 const schema={'@context':'https://schema.org','@type':url.startsWith(L)&&url!==L?'Article':'WebPage',url:canonical,inLanguage:'id',headline:title,description:desc,author:{'@type':'Organization',name:'Slow Rich Notes',url:site}};
 const html=`<!doctype html><html lang="id"><head><meta charset="utf-8">${analytics}<meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} | Slow Rich Notes</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">${alt}
 <meta property="og:title" content="${title}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="id_ID"><meta property="og:description" content="${desc}">
 <script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="icon" href="/assets/favicon.svg">${['site','home','en','journal','vi','id'].map(x=>`<link rel="stylesheet" href="/assets/${x}.css?v=id1">`).join('')}
 ${url==='/id/'?'<script defer src="/assets/save-to-18.js?v=id1"></script>':''}<script defer src="/assets/id.js"></script></head>
 <body><header class="top"><div class="w en-nav"><a href="/id/" class="logo">Slow Rich Notes<span>.</span></a><nav aria-label="Menu utama"><a href="${L}">Panduan</a><a href="${D}">Kamus</a><a href="${C}">Kalkulator</a></nav><div class="langs" aria-label="Bahasa"><a lang="zh-Hant" href="/${suffix}" aria-label="中文${hub?'':'首頁'}">中文</a><a lang="en" href="/en/${suffix}" aria-label="English${hub?'':' home'}">EN</a><a lang="vi" href="/vi/${suffix}" aria-label="Tiếng Việt">VI</a><b>ID</b></div></div></header>
 <main>${body}</main><footer><div class="w"><strong>Slow Rich Notes · Bahasa Indonesia</strong><p>Konten ini untuk edukasi dan tidak memberikan saran investasi pribadi. Nilai investasi dapat turun dan Anda bisa kehilangan modal.</p><a href="mailto:slowrichnotes@gmail.com">Hubungi kami</a> · <a href="/id/">Beranda</a></div></footer></body></html>`;
 const dir=path.join(root,url);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
 if(hub)for(const key of ['zh-Hant','en','vi']){
  const file=path.join(root,langs[key],'index.html');
  let s=fs.readFileSync(file,'utf8');
  if(s.includes('hreflang="id"'))continue;
  const anchor=key==='vi'?'<b>VI</b>':/<a class="lang-link" lang="vi"[^>]*>VI<\/a>/;
  const link=`<a class="lang-link" lang="id" href="${url}" aria-label="Bahasa Indonesia">ID</a>`;
  s=s.replace('</head>',`<link rel="alternate" hreflang="id" href="${canonical}"><link rel="stylesheet" href="/assets/id.css?v=id1"></head>`).replace(anchor,m=>m+link);
  if(!s.includes(link))throw Error('No language switch in '+file);
  fs.writeFileSync(file,s);
 }
 }
}
if(require.main===module){build();require('./sitemaps').build()}
module.exports={pages,build};
