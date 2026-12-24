// Run after building. Checks the online pages and the original PDF routes.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const catalog=JSON.parse(read('assets/library.json'));
const base='family/storybooks/';
const map=read('sitemap.xml');
const site=process.env.SITE_URL?.replace(/\/$/,'')||'https://slowrichnotes.com';
const titles=['atm/','i-want-it/','snowball/'];
for(const id of ['',...titles,'three-pockets/']){
  const dir=base+id,html=read(dir+'index.html'),url=site+'/'+dir;
  assert.equal(catalog.filter(entry=>entry.path===dir).length,1);
  assert(map.includes('<loc>'+url+'</loc>'));
  assert.equal(html.match(/<h1>/g)?.length,1);
  assert(html.includes('<link rel="canonical" href="'+url+'">'));
  assert(html.includes('googletagmanager.com/gtag'));
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert.equal(graph.find(x=>x['@type']==='BreadcrumbList').itemListElement.at(-1).item,url);
  const faq=graph.find(x=>x['@type']==='FAQPage').mainEntity;
  const visible=Array.from(html.matchAll(/<details><summary>([^<]+)<\/summary><p>([^<]+)<\/p><\/details>/g),m=>m.slice(1));
  assert.deepEqual(visible,faq.map(x=>[x.name,x.acceptedAnswer.text]));
  for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const target=new URL(href,url);
    if(target.origin!==site)continue;
    const f=path.join(root,target.pathname)+(target.pathname.endsWith('/')?'index.html':'');
    assert(fs.existsSync(f),f);
    if(target.hash)assert(fs.readFileSync(f,'utf8').includes('id="'+target.hash.slice(1)+'"'),target.href);
  }
  if(!id){
    const items=graph.find(x=>x['@type']==='CollectionPage').mainEntity.itemListElement;
    const shelfOrder=['snowball/','i-want-it/','atm/','three-pockets/'].map(t=>url+t);
    const links=Array.from(html.matchAll(/class="book-choice" href="([^"]+)"/g),m=>new URL(m[1],url).href);
    assert.deepEqual(links,shelfOrder);
    assert.deepEqual(items.map(i=>i.item.url),shelfOrder);
    assert.deepEqual(items.map(i=>i.item.audience.suggestedMaxAge),[5,5,6,6]);
    assert.equal((html.match(/<h3>/g)||[]).length,4);
    assert(visible.some(([q,a])=>q==='第一次讀，該從哪本開始？'&&a.includes('《慢慢的三個口袋》')));
    assert(visible.some(([q,a])=>q.includes('過年紅包、壓歲錢')&&a.includes('紅包分配學習單')));
    assert(html.includes('class="new-story" href="../../family/storybooks/three-pockets/"'));
    const share=site+'/'+base+'snowball/pages/p-01.jpg';
    assert(html.includes('property="og:image" content="'+share+'"'));
    assert(html.includes('name="twitter:image" content="'+share+'"'));
    continue;
  }
  assert(html.includes('property="og:image" content="'+url+'pages/p-01.jpg"'));
  assert(html.includes('name="twitter:image" content="'+url+'pages/p-01.jpg"'));
  const next=html.match(/class="next-story" href="([^"]+)"/)[1];
  assert.equal(new URL(next,url).href,site+'/'+base+(id==='three-pockets/'?'atm/':titles[(titles.indexOf(id)+1)%titles.length]));
  const book=graph.find(x=>x['@type']==='Book');
  const alt=JSON.parse(html.match(/class="page-text">(.*?)<\/script>/s)[1]);
  assert.equal(alt.length,book.numberOfPages);
  assert.equal(alt.length,34);
  const guide=html.match(/<article class="family-guide"[^>]*>([\s\S]*?)<\/article>/)[1];
  const links=[...guide.matchAll(/data-leaf="(\d+)"/g)];
  assert.equal(links.length,3);
  for(const [,n] of links)assert(alt[Number(n)-1]?.trim());
  assert(guide.includes(book.name));
  if(id==='three-pockets/'){
    assert.deepEqual(links.map(m=>+m[1]),[19,24,32]);
    assert(alt[27].replace(/\s+/g,'').includes('我們還要存多久，才能買那台腳踏車啊？'));
    for(const mode of ['pages','story','print'])assert(html.includes('href="pockets-'+mode+'.pdf"'));
    assert(html.includes('3–6 歲親子共讀'));
  }
  if(id==='atm/'){
    assert.deepEqual(links.map(m=>+m[1]),[12,23,26]);
    assert(alt[19].includes('幫別人解決問題'));
    for(const mode of ['pages','story'])assert(html.includes('href="atm-'+mode+'.pdf"'));
    assert(html.includes('3–6 歲親子共讀'));
  }
  assert(html.includes('name="description" content="'+catalog.find(x=>x.path===dir).desc+'"'));
  alt.forEach((text,i)=>{
    assert(text.trim());
    assert(fs.statSync(path.join(root,dir,'pages/p-'+String(i+1).padStart(2,'0')+'.jpg')).size>0);
  });
  assert.equal([...html.matchAll(/\.pdf" download=/g)].length,id==='three-pockets/'?3:2);
}
assert(read('family/money-picture-books/index.html').includes('id="snowball"'));
console.log('Storybook catalog, sitemap, metadata, FAQ, images, links and downloads OK');
