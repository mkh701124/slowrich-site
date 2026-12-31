const fs = require('node:fs')
const assert = require('node:assert/strict')
const read = file=>fs.readFileSync(file,'utf8')
const map = read('sitemap.xml')
const library = JSON.parse(read('assets/library.json'))
const home = read('family/listen/index.html')
assert.ok(read('family/index.html').includes('family/listen/'))
for(const file of fs.readdirSync(__dirname).filter(f=>/^\d{4}-\d\d-\d\d\.json$/.test(f))){
  const date = file.slice(0,10)
  const stories = JSON.parse(read(__dirname+'/'+file))
  assert.equal(stories.length,3)
  stories.forEach((s,i)=>{
    const path = 'family/listen/'+date+'-'+(i+1)+'/'
    const url = 'https://slowrichnotes.com/'+path
    const html = read(path+'index.html')
    assert.ok(map.includes('<loc>'+url+'</loc>') && library.some(row=>row.path===path))
    assert.ok(home.includes(path) && html.includes('rel="canonical" href="'+url+'"'))
    assert.equal(html.match(/<h1[ >]/g).length,1)
    assert.ok(html.includes('serviceWorker.register') && html.includes('date='+date+'&amp;story='+(i+1)))
    const graph = JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
    assert.equal(graph[0].citation,s.source_url)
    assert.equal(graph[1]['@type'],'BreadcrumbList')
    assert.ok(fs.existsSync(new URL(graph[0].image).pathname.slice(1)))
    assert.ok(html.includes('<aside>') && html.includes('og:description'))
  })
  console.log(date,'OK 3 stories')
}
const front = read('index.html')
assert.equal((front.match(/href="\.\/family\/listen\/\d{4}-\d\d-\d\d-[123]\//g)||[]).length,3)
assert.ok(front.includes('親子專區') && front.includes('今天，和孩子聊什麼？'))
assert.ok(read('family/storybooks/index.html').includes('和慢慢一起聽世界'))
assert.ok(home.includes('location.replace(card.href)'))

// 「誰陪孩子聽世界？」要介紹慢慢聽世界，並引導到免費收聽。
for (const file of ['family/listen/index.html',...fs.readdirSync('family/listen').filter(d=>/^\d{4}-\d\d-\d\d-[123]$/.test(d)).map(d=>'family/listen/'+d+'/index.html')]) {
  const html = read(file)
  assert.ok(html.includes('「慢慢聽世界」是') && html.includes('href="https://listen.slowrichnotes.com/">免費聽慢慢聽世界 →</a>'), '介紹慢慢聽世界的區塊不符：'+file)
}
const nav = read('assets/interface.js')
assert.ok(nav.includes("summary.textContent='親子專區'") && nav.includes("family.textContent='親子專區首頁'") && nav.includes("['listen/','兒童新聞故事']"), '導覽列親子專區選單不符')
assert.ok(!nav.includes('親子理財'), '導覽列仍有親子理財')
const taigi=read('family/listen/taigi/index.html')
assert.ok(map.includes('/family/listen/taigi/')&&home.includes('family/listen/taigi/'))
assert.ok(taigi.includes('也聽懂阿公阿嬤的話')&&taigi.includes('data-ask='))
for(const file of fs.readdirSync(__dirname).filter(f=>/^\d{4}-.*\.json$/.test(f))){
 const date=file.slice(0,10)
 JSON.parse(read(__dirname+'/'+file)).forEach((s,i)=>{
  const page=read('family/listen/'+date+'-'+(i+1)+'/index.html')
  assert.ok(page.includes('&amp;lang=tw')&&page.includes('&amp;lang=zh'))
  assert.equal(page.includes('AudioObject'),i===0&&date!=='2026-12-24')
  assert.equal(page.includes('<audio '),i===0&&date!=='2026-12-24')
  if(i)assert.ok(!page.includes('.mp3'))
  if(s.taigi)assert.ok(s.taigi.length===3&&s.ask&&s.taigi.every(w=>page.includes('/su/'+w[3]+'/')))
 })
}
assert.ok(taigi.includes('台語三代共聽計畫')&&taigi.includes('慢慢聽，慢慢講'))
assert.ok(taigi.includes('data-tell=')&&taigi.includes('three-generations.jpg'))
assert.ok(fs.existsSync('assets/listen/three-generations.jpg'))
const faq=taigi.split('id="faq"')[1].split('</section>')[0]
assert.equal((faq.match(/<summary>/g)||[]).length,7)
assert.ok(faq.includes('href="#today"')&&faq.includes('href="#talk"')&&faq.includes('lang=tw&amp;mode=night'))
assert.ok(!taigi.includes('FAQPage'))
const newest=fs.readdirSync(__dirname).filter(n=>/^\d{4}-\d\d-\d\d\.json$/.test(n)).sort().at(-1).slice(0,10)
assert.ok(faq.includes(newest+'-1/#words')&&faq.includes('date='+newest+'&amp;story=1&amp;lang=tw'))
assert.ok(taigi.includes(newest.replaceAll('-','')+'-freeday-tw.mp3'))
assert.ok(taigi.includes('rel="canonical" href="https://slowrichnotes.com/family/listen/taigi/"'))
for(const slug of ['parents-dont-speak-taigi','learn-taigi-naturally','free-taigi-resources','grandparents-conversation']){
 const route='family/listen/taigi/'+slug+'/'
 const html=read(route+'index.html')
 assert.ok(taigi.includes(route)&&map.includes(route)&&html.includes('taigi/#today'))
 if(slug.startsWith('grand'))assert.equal(new Set(html.match(/data-id="[0-9]{2}"/g)).size,30)
 else{
  assert.ok(html.includes('G-THWY4LWZ07')&&html.includes('BreadcrumbList')&&!html.includes('FAQPage')&&!html.includes('{#'))
  assert.ok(html.includes('"dateModified":"2026-12-31"')&&map.includes('<loc>https://slowrichnotes.com/'+route+'</loc><lastmod>2026-12-31</lastmod>'))
  assert.equal(html.match(/<h1[ >]/g).length,1)
  for(const tag of html.match(/<a\b[^>]*href="https?:[^"]+"[^>]*>/g)||[])assert.ok(tag.includes('rel="noopener"'),tag)
 }
}
assert.ok(fs.existsSync('assets/listen/covers/learn-taigi-naturally-cover.webp')&&fs.existsSync('assets/listen/covers/free-taigi-resources-cover.webp'))
assert.ok(fs.existsSync('assets/listen/cards/06.jpg')&&fs.existsSync('assets/listen/cards/13.jpg')&&fs.existsSync('assets/listen/cards/08.jpg'))
assert.ok(read('family/listen/taigi/parents-dont-speak-taigi/index.html').includes('assets/listen/cards/06.jpg')&&read('family/listen/taigi/parents-dont-speak-taigi/index.html').includes('聊天卡 06')&&read('family/listen/taigi/parents-dont-speak-taigi/index.html').includes('每天第一則免費'))
assert.ok(read('family/listen/taigi/learn-taigi-naturally/index.html').includes('assets/listen/covers/learn-taigi-naturally-cover.webp')&&read('family/listen/taigi/learn-taigi-naturally/index.html').includes('聊天卡 13'))
assert.ok(read('family/listen/taigi/free-taigi-resources/index.html').includes('assets/listen/covers/free-taigi-resources-cover.webp')&&read('family/listen/taigi/free-taigi-resources/index.html').includes('id="r0"')&&read('family/listen/taigi/free-taigi-resources/index.html').includes('id="r8"')&&read('family/listen/taigi/free-taigi-resources/index.html').includes('聊天卡 08')&&read('family/listen/taigi/free-taigi-resources/index.html').includes('保護級')&&!read('family/listen/taigi/free-taigi-resources/index.html').includes('睡前版的片頭比較輕柔'))
assert.ok(taigi.includes('covers/learn-taigi-naturally-cover.webp')&&taigi.includes('covers/free-taigi-resources-cover.webp')&&taigi.includes('cards/06.jpg'))

const chatPath='family/listen/taigi/grandparents-conversation/'
const deckHtml=read(chatPath+'index.html')
const chatCards=[...deckHtml.matchAll(/<a href="\?card=(\d\d)" data-id="\1"[^>]+>/g)]
assert.equal(chatCards.length,30)
assert.equal(new Set(chatCards.map(([tag])=>tag.match(/data-scene="([^"]+)"/)[1])).size,30)
assert.equal((deckHtml.match(/class="next-q"/g)||[]).length,30)
assert.ok(read('assets/listen.css').includes('nan-Latn-TW'))
for(const [tag,id] of chatCards){
 const attr=k=>tag.match(new RegExp('data-'+k+'="([^"]*)"'))[1]
 assert.ok(attr('alt')&&attr('ask'),id)
 assert.ok(fs.existsSync(chatPath+attr('scene')),id)
 {
  assert.ok(attr('tw')&&attr('roman'),id)
  for(const rate of ['normal','slow']){
   assert.ok(attr(rate).endsWith('/v3/'+id+'-'+rate+'.mp3'))
   assert.ok(fs.existsSync(chatPath+attr(rate)))
  }
 }
}
