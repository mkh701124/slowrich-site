const fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..');
const site=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
const languages=require('./languages.json');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
function inventory(dir='',pages=[]){
 for(const e of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
  if(e.name.startsWith('.')||['node_modules','build','assets'].includes(e.name))continue;
  if(e.isDirectory())inventory(dir+e.name+'/',pages);
  else if(e.name==='index.html'){
   const html=read(dir+e.name);
   if(/<meta\b[^>]*(?:noindex|http-equiv=["']refresh)/i.test(html))continue;
   const canon=[...html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi)];
   const url=canon[0]?.[0].match(/href=["']([^"']+)/i)?.[1];
   if(canon.length!==1||url!==site+'/'+dir)throw Error('Check canonical '+dir+' '+url);
   pages.push(dir);
  }
 }
 return pages;
}
function xml(tag,rows){
 return '<?xml version="1.0" encoding="UTF-8"?>\n<'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+rows.join('\n')+'\n</'+tag+'>\n';
}
function build(check=false){
 const pages=inventory(), output={};
 const files=Object.fromEntries(Object.entries(languages).filter(([,l])=>!l.custom||pages.includes(l.prefix)).map(([k,l])=>[k,l.map]));
 const language=p=>Object.keys(languages).find(k=>languages[k].prefix&&p.startsWith(languages[k].prefix))||'zh';
 for(const p of pages)if(!files[language(p)])throw Error('Missing language homepage '+p);
 for(const [lang,file] of Object.entries(files)){
  // Keep existing order and published dates. A rebuild alone is not a content edit.
  const prev=fs.existsSync(path.join(root,file))?read(file):'';
  const old=new Map([...prev.matchAll(/<loc>([^<]+)<\/loc>(<lastmod>\d{4}-\d\d-\d\d<\/lastmod>)?/g)].map(([_,url,date],i)=>[url,{i,date}]));
  const list=pages.filter(p=>language(p)===lang).map(p=>site+'/'+p);
  if(!list.length)throw Error('Empty sitemap '+lang);
  list.sort((a,b)=>(old.get(a)?.i??Infinity)-(old.get(b)?.i??Infinity)||a.localeCompare(b));
  output[file]=xml('urlset',list.map(url=>'<url><loc>'+url.replaceAll('&','&amp;')+'</loc>'+(old.get(url)?.date||'')+'</url>'));
  console.log(file,list.length);
 }
 output['sitemap-index.xml']=xml('sitemapindex',Object.values(files).map(f=>'<sitemap><loc>'+site+'/'+f+'</loc></sitemap>'));
 const rules=read('robots.txt').replace(/^Sitemap: .*\/sitemap(?:-[a-z]+)?\.xml\s*$/gmi,'').trimEnd();
 output['robots.txt']=rules+'\n'+['sitemap-index.xml',...Object.values(files)].map(f=>'Sitemap: '+site+'/'+f+'\n').join('');
 for(const [f,data] of Object.entries(output)){
  if(check){if(read(f)!==data)throw Error('Out of date: '+f);}
  else fs.writeFileSync(path.join(root,f),data);
 }
}
if(require.main===module)build(process.argv.includes('--check'));
module.exports={build,inventory};
