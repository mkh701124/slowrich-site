const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pages}=require('./indonesian');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p,p.endsWith('/')?'index.html':''),'utf8');
const site=(process.env.SITE_URL||'https://slowrichnotes.com').replace(/\/$/,'');
const map=read('sitemap-id.xml');
assert(read('sitemap-index.xml').includes(site+'/sitemap-id.xml'));
assert.equal((map.match(/<loc>/g)||[]).length,9);
assert.equal(pages.length,9);
let total=0;
for(const [p] of pages){
 const html=read(p);
 assert(html.includes('<html lang="id">'));
 assert(html.includes('rel="canonical" href="'+site+p+'"'));
 assert(html.includes('G-THWY4LWZ07'));
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
 assert(map.includes('<loc>'+site+p+'</loc>'));
 for(const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(!ref.startsWith('/')&&!ref.startsWith('#'))continue;
  const u=new URL(ref,site+p);
  const target=read(u.pathname);
  if(u.hash)assert(target.includes('id="'+u.hash.slice(1)+'"'),ref);
 }
 const alts=[...html.matchAll(/rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)];
 if(p==='/id/'||p==='/id/learn/'){
  assert.equal(alts.length,4);
  for(const [,url] of alts)assert(read(new URL(url).pathname).includes('hreflang="id" href="'+site+p+'"'));
 }else assert.equal(alts.length,0);
 if(p==='/id/kamus/')assert.equal((html.match(/<dt /g)||[]).length,28);
 if(!p.startsWith('/id/learn/')||p==='/id/learn/')continue;
 const schema=[...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(m=>JSON.parse(m[1])).find(x=>x['@type']==='FAQPage');
 const visible=[...html.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(m=>m.slice(1,3));
 assert.deepEqual(visible,schema.mainEntity.map(q=>[q.name,q.acceptedAnswer.text]));
 total+=visible.length;
}
assert.equal(total,31);
console.log('ID: 9 pages, 31 FAQ, 28 terms and four-way hub links verified');
