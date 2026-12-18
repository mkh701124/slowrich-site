const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {routes}=require('./english');
const root=path.join(__dirname,'..');
const site=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const map=read('sitemap-en.xml');
assert.equal((map.match(/<loc>/g)||[]).length,routes.length);
assert(read('robots.txt').includes('Sitemap: '+site+'/sitemap-en.xml'));
for(const p of routes){
 const zh=site+'/'+p,en=site+'/en/'+p;
 assert(map.includes('<loc>'+en+'</loc>'));
 for(const lang of ['','en/']){
   const html=read(lang+p+'index.html');
   const current=lang?en:zh;
   assert(html.includes('<link rel="canonical" href="'+current+'">'),current);
   assert(html.includes('hreflang="zh-Hant" href="'+zh+'"'),current);
   assert(html.includes('hreflang="en" href="'+en+'"'),current);
   const toggle=html.match(/<a class="lang-link"[^>]*href="([^"]+)"/);
   assert(toggle,current);
   assert.equal(new URL(toggle[1],current).href,lang?zh:en);
   if(!lang)continue;
   assert(html.includes('<html lang="en">'));
   assert(!html.includes('noindex'));
   assert.equal(JSON.parse(html.match(/application\/ld\+json">([^<]+)/)[1]).url,current);
   for(const [,ref] of html.matchAll(/(?:href|src|content)="([^"]+)"/g)){
     if(!/^(?:https?:|[.]+\/|#)/.test(ref))continue;
     const url=new URL(ref,current);
     if(url.origin!==new URL(site).origin)continue;
     const file=url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'');
     assert(fs.existsSync(path.join(root,file)),file);
     if(url.hash)assert(read(file).includes('id="'+url.hash.slice(1)+'"'),ref);
   }
 }
}
console.log(routes.length+' bilingual pairs verified');
