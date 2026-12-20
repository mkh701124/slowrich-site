const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),config=path.join(__dirname,'languages.json');
const languages=require(config);
const site=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const draftDir=path.join(__dirname,'translations');
const approvedDir=path.join(__dirname,'approved');
const file=p=>path.join(root,p,'index.html');
const read=p=>fs.readFileSync(file(p),'utf8');
const owned='<!-- language-page -->';
function entry(lang,route){
 const prefix=languages[lang].prefix;
 return {lang,route,url:prefix+route,status:'draft',title:'',description:'',paragraphs:[],faq:[],sources:[]};
}
function safe(s){if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s))throw Error('Invalid slug '+s)}
function add(lang,name){
 if(!/^[a-z]{2,3}$/.test(lang)||!name||Object.hasOwn(languages,lang)||fs.existsSync(path.join(root,lang)))throw Error('Choose a new language code and name');
 languages[lang]={name,tag:lang,prefix:lang+'/',map:'sitemap-'+lang+'.xml',custom:true};
 fs.writeFileSync(config,JSON.stringify(languages,null,2)+'\n');
 draft(lang,'');
 for(const r of new Set(rows().filter(x=>x.route).map(x=>x.route)))draft(lang,r);
}
function draft(lang,route){
 if(!Object.hasOwn(languages,lang))throw Error('Unknown language '+lang);
 const row=entry(lang,route),dir=path.join(draftDir,lang);
 if(fs.existsSync(file(row.url)))throw Error('Page exists '+row.url);
 fs.mkdirSync(dir,{recursive:true});
 const dest=path.join(dir,route?route.split('/')[1]+'.json':'_home.json');
 fs.writeFileSync(dest,JSON.stringify(row,null,2)+'\n',{flag:'wx'});
 console.log(path.relative(root,dest));
}
function rows(){
 return [draftDir,approvedDir].flatMap(base=>Object.keys(languages).flatMap(lang=>{
  const d=path.join(base,lang);
  if(!fs.existsSync(d))return [];
  return fs.readdirSync(d).filter(f=>f.endsWith('.json')).map(f=>{
   const row=JSON.parse(fs.readFileSync(path.join(d,f),'utf8'));
   if(f!=='_home.json')safe(f.slice(0,-5));
   const route=f==='_home.json'?'':'learn/'+f.slice(0,-5)+'/';
   if(row.status!==(base===draftDir?'draft':'approved')||row.lang!==lang||row.route!==route||row.url!==languages[lang].prefix+route||!['draft','approved'].includes(row.status))throw Error('Invalid translation '+f);
   return row;
  });
 }));
}
function ready(r){
 const ok=t=>typeof t==='string'&&t.trim();
 if(!ok(r.title)||!ok(r.description)||!r.paragraphs.length||!r.paragraphs.every(ok)||
  (r.route&&(!r.faq.length||!r.sources.length))||!r.faq.every(q=>Array.isArray(q)&&q.length===2&&q.every(ok))||
  !r.sources.every(s=>ok(s)&&new URL(s).protocol==='https:'))throw Error('Incomplete translation '+r.url);
}
function page(r,live){
 const {name,tag,prefix}=languages[r.lang],url=site+'/'+r.url;
 const faq=r.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}));
 const json=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq}).replaceAll('<','\\u003c');
 const links=live.filter(x=>x.lang===r.lang&&x.route).map(x=>`<p><a href="/${x.url}">${esc(x.title)} →</a></p>`).join('');
 return `<!doctype html><html lang="${tag}"><head><meta charset="utf-8">${owned}${require('./analytics')}<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(r.title)} | Slow Rich Notes</title><meta name="description" content="${esc(r.description)}"><link rel="canonical" href="${url}">
<link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/journal.css">
${faq.length?'<script type="application/ld+json">'+json+'</script>':''}</head><body>
<header class="top"><div class="w"><a href="/${prefix}" class="logo">Slow Rich Notes<span>.</span></a> · ${esc(name)}</div></header>
<main class="w" style="max-width:760px;padding-block:36px;overflow-wrap:anywhere"><h1>${esc(r.title)}</h1>
${r.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}
${r.route?'':links}
${faq.length?'<h2>FAQ</h2>'+r.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join(''):''}
${r.sources.map(s=>'<p><a href="'+esc(s)+'">'+esc(new URL(s).hostname)+' ↗</a></p>').join('')}</main></body></html>\n`;
}
const block=(key,s)=>s?'<!-- '+key+' -->'+s+'<!-- /'+key+' -->':'';
function apply(){
 require('./indonesian').build();
 const all=rows(),live=all.filter(r=>r.status==='approved');
 const groups=new Map(),out=new Map();
 for(const r of all){
  if(fs.existsSync(file(r.url))&&(!read(r.url).includes(owned)||r.status!=='approved'))throw Error('Refusing to overwrite or silently unpublish '+r.url);
  if(r.status!=='approved')continue;
  ready(r);
  if(r.route&&languages[r.lang].custom&&!live.some(h=>h.lang===r.lang&&!h.route))throw Error('Approve homepage first: '+r.lang);
  out.set(r.url,page(r,live));
  if(!groups.has(r.route))groups.set(r.route,[]);
  groups.get(r.route).push(r);
 }
 // Link approved articles from each existing language hub.
 for(const k of ['zh','en','vi','id']){
  const articles=live.filter(x=>x.lang===k&&x.route);
  if(!articles.length)continue;
  const hub=languages[k].prefix+'learn/';
  const list=articles.map(x=>'<p><a href="/'+x.url+'">'+esc(x.title)+' →</a></p>').join('');
  const html=read(hub).replace(/<!-- locale-posts -->[\s\S]*?<!-- \/locale-posts -->/g,'');
  if(!html.includes('</main>'))throw Error('No article hub '+hub);
  out.set(hub,html.replace('</main>',()=>block('locale-posts','<section class="w">'+list+'</section>')+'</main>'));
 }
 for(const [route,items] of groups){
  if(!route)items.push(...['zh','en','vi','id'].map(l=>entry(l,'')));
  if(items.length<2)continue;
  for(const item of items){
   let html=out.get(item.url)??read(item.url);
   html=html.replace(/<!-- locale-(head|nav) -->[\s\S]*?<!-- \/locale-\1 -->/g,'');
   let head='',links='';
   for(const x of items){
    const {tag,name}=languages[x.lang];
    if(!html.includes('hreflang="'+tag+'" href="'+site+'/'+x.url+'"'))head+=`<link rel="alternate" hreflang="${tag}" href="${site}/${x.url}">`;
    if(x!==item&&(item.route||languages[item.lang].custom||languages[x.lang].custom))links+=`<a lang="${tag}" href="/${x.url}">${esc(name)}</a>`;
   }
   out.set(item.url,html.replace('</head>',block('locale-head',head)+'</head>').replace('</header>','</header>'+block('locale-nav','<nav class="w" style="display:flex;flex-wrap:wrap;gap:1rem;padding-block:8px">'+links+'</nav>')));
  }
 }
 for(const [p,s] of out){fs.mkdirSync(path.dirname(file(p)),{recursive:true});fs.writeFileSync(file(p),s)}
}
function approve(lang,slug){
 if(!Object.hasOwn(languages,lang))throw Error('Unknown language');
 if(slug!=='_home')safe(slug);
 const src=path.join(draftDir,lang,slug+'.json');
 const dest=path.join(approvedDir,lang,slug+'.json');
 const r=JSON.parse(fs.readFileSync(src,'utf8'));
 ready(r);
 if(r.lang!==lang||r.route!==(slug==='_home'?'':'learn/'+slug+'/')||r.url!==languages[lang].prefix+r.route)throw Error('Invalid route');
 if(fs.existsSync(dest)||fs.existsSync(file(r.url)))throw Error('Page exists');
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.writeFileSync(dest,JSON.stringify({...r,status:'approved'},null,2)+'\n',{flag:'wx'});
 fs.unlinkSync(src);
 console.log('已核准，尚未上線',dest);
}
function status(){
 const list=rows();
 for(const [k,l] of Object.entries(languages)){
  const own=list.filter(x=>x.lang===k);
  const drafts=own.filter(x=>x.status==='draft');
  console.log(k,l.name,fs.existsSync(file(l.prefix))?'已建首頁':'待建首頁','待翻譯或審核',drafts.length,drafts.map(x=>x.route||'/').join(' '));
 }
}
if(require.main===module){
 const [cmd,code,...rest]=process.argv.slice(2);
 if(cmd==='add')add(code,rest.join(' '));
 else if(cmd==='new'){safe(code);for(const l of rest.length?rest:Object.keys(languages)){
  if(!Object.hasOwn(languages,l))throw Error('Unknown language '+l);
  const route='learn/'+code+'/';
  if(!fs.existsSync(file(languages[l].prefix+route))&&![draftDir,approvedDir].some(base=>fs.existsSync(path.join(base,l,code+'.json'))))draft(l,route);
 }}
 else if(cmd==='approve')approve(code,rest[0]);
 else if(cmd==='build'){apply();require('./sitemaps').build()}
 else if(cmd==='status'||!cmd)status();
 else throw Error('add <lang> <name> | new <slug> [langs...] | status | build');
}
module.exports={languages,apply};
