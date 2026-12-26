const fs = require('node:fs')
const assert = require('node:assert/strict')
const read = file=>fs.readFileSync(file,'utf8')
const map = read('sitemap.xml')
const library = JSON.parse(read('assets/library.json'))
const home = read('family/listen/index.html')
assert.ok(read('family/index.html').includes('family/listen/'))
for(const file of fs.readdirSync(__dirname).filter(f=>f.endsWith('.json'))){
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
