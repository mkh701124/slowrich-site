const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {pages}=require('./vietnamese');
const site=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p,p.endsWith('/')?'index.html':''),'utf8');
const sitemap=read('sitemap-vi.xml');
assert.equal(pages.length,9);
assert.equal((sitemap.match(/<loc>/g)||[]).length,9);
assert(read('robots.txt').includes(site+'/sitemap-vi.xml'));
for(const [p,,,,en,zh] of pages){
 const doc=read(p);
 assert(doc.includes('<html lang="vi">'));
 assert(doc.includes('rel="canonical" href="'+site+p+'"'));
 assert(sitemap.includes('<loc>'+site+p+'</loc>'));
 assert.equal((doc.match(/<h1[ >]/g)||[]).length,1);
 for(const other of [en,zh].filter(Boolean)){
  const dest=read(other);
  assert(dest.includes('hreflang="vi" href="'+site+p+'"'),other);
  assert(dest.includes('lang="vi" href="'+p+'"'),other);
 }
 for(const [,ref] of doc.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(!ref.startsWith('/')&&!ref.startsWith('#'))continue;
  const u=new URL(ref,site+p);
  const target=read(u.pathname);
  if(u.hash)assert(target.includes('id="'+u.hash.slice(1)+'"'),ref);
 }
}
console.log('Verified 9 Vietnamese pages, links, language switches and sitemap');
let total=0;
for(const [p] of pages){
 const doc=read(p);
 assert.equal(doc.split("gtag('config', 'G-THWY4LWZ07')").length,2);
 assert.equal(doc.split('src="/assets/ga-events.js"').length,2);
 assert(doc.indexOf("gtag('set', { page_lang: page_lang, content_group: content_group })") < doc.indexOf("gtag('config', 'G-THWY4LWZ07')"));
 if(!p.startsWith('/vi/learn/')||p==='/vi/learn/')continue;
 assert(!doc.includes('hreflang='));
 const schema=[...doc.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(m=>JSON.parse(m[1])).find(x=>x['@type']==='FAQPage');
 const visible=[...doc.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(m=>m.slice(1,3));
 assert.deepEqual(visible,schema.mainEntity.map(q=>[q.name,q.acceptedAnswer.text]));
 assert(visible.length>=5);
 total+=visible.length;
}
assert.equal(total,31);
console.log(total+' FAQ pairs verified');
