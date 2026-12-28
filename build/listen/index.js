const fs = require('node:fs')
const topics = {
  動物:['animals','動物小百科'], 太空:['space','太空探險'], 海洋:['ocean','海洋世界'],
  自然:['nature','自然與環境'], 科學:['science','科學與科技'], 世界:['world','世界與文化'], 生活:['life','生活與理財']
}
const base = 'family/listen/'
module.exports = function buildListen({page,out,articleLd,crumbLd,SITE_URL,esc}) {
  const stories = []
  for (const file of fs.readdirSync(__dirname).filter(f=>/^\d{4}-\d\d-\d\d\.json$/.test(f)).sort().reverse()) {
    const date = file.slice(0,10)
    const rows = JSON.parse(fs.readFileSync(__dirname+'/'+file,'utf8'))
    if (rows.length !== 3) throw Error(file)
    rows.forEach((s,i)=>{
      if (!Object.hasOwn(topics,s.topic) || !Array.isArray(s.tags) || !s.tags.length ||
          !Array.isArray(s.paragraphs) || !s.paragraphs.length || new URL(s.source_url).protocol !== 'https:') throw Error(file)
      const id = date+'-'+(i+1)
      stories.push({...s,date,index:i+1,path:base+id+'/',image:'/assets/listen/'+id+'.jpg'})
    })
  }
  const groups = Object.keys(topics).map(key=>({
    key, title:topics[key][1], path:base+topics[key][0]+'/', items:stories.filter(s=>s.topic===key)
  })).filter(g=>g.items.length)
  const home = '<a href="{R}family/listen/">兒童新聞故事</a>'
  const about = '<div class="lw-about"><h2>誰陪孩子聽世界？</h2><p>「慢慢聽世界」是<a href="{R}about/">慢慢變有錢</a>做的每日兒童聲音新聞：五分鐘，聽見全世界。每天從世界各地挑三則孩子能想像、能聊的新聞，核對原文、日期和數字，做成國語與台語雙語聲音故事。第一則免費聽，適合早餐或睡前和孩子一起聽、一起找答案。</p><p class="lw-about-links"><a class="lw-play" href="https://listen.slowrichnotes.com/">免費聽慢慢聽世界 →</a><a href="{R}family/storybooks/">去繪本圖書館挑一本 →</a></p></div>'
  function emit(options) {
    out.push(page({...options,noCta:true,extraHead:'<link rel="stylesheet" href="/assets/listen.css?v=reading1'+(options.p.endsWith('grandparents-conversation/')?'-cards5':'')+'">'.replace('/assets/', '../'.repeat(options.p.split('/').length-1)+'assets/'),
      body:'<div class="lw w">'+options.body+'</div>'}))
  }
  function cover(s,lazy=false) {
    return `<img src="{R}${s.image.slice(1)}" alt="${esc(s.image_alt)}" width="${s.width}" height="${s.height}" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`
  }
  function listing(path,title,desc,items,nav) {
    const cards = items.map((s,i)=>`<a class="lw-card" id="read-${s.date}-${s.index}" href="{R}${s.path}">${cover(s,i>0)}<div><small>${s.date}　·　${topics[s.topic][1]}</small><h2>${esc(s.seo_title)}</h2><p>${esc(s.description)}</p></div></a>`).join('')
    const redirect = path===base ? `<script>
      const requestedStory = location.hash.slice(1)
      if (/^read-[0-9]{4}-[0-9]{2}-[0-9]{2}-[123]$/.test(requestedStory)) {
        const card = document.getElementById(requestedStory)
        if (card) location.replace(card.href)
      }
    </script>` : ''
    emit({p:path,title,desc,image:items[0].image,
      jsonLd:{'@context':'https://schema.org','@type':'CollectionPage',name:title,url:SITE_URL+'/'+path,description:desc},
      body:`<small>慢慢聽世界　／　五分鐘，聽見全世界</small><h1>${title}</h1><p>${desc}</p><div class="lw-nav">${nav}</div><div class="lw-grid">${cards}</div>${redirect}${about}`})
  }
  require("./reading").build({emit,stories,SITE_URL})
  require("./guides")({emit,base,esc})
  const tw=require("./taigi")({stories,emit,cover,esc,home,base,SITE_URL})
  const nav = tw.nav+groups.map(g=>`<a href="{R}${g.items.length>=3?g.path:g.items[0].path}">${g.title}</a>`).join('')
  listing(base,'兒童新聞故事','每天三個新發現，和孩子一起讀真實世界的小故事。挑一個好奇的問題，從這裡開始聊。',stories,nav)
  for (const g of groups.filter(g=>g.items.length>=3)) {
    listing(g.path,g.title+'｜兒童新聞故事','陪孩子讀懂'+g.title+'的新聞，從真實故事認識世界。',g.items,home)
  }
  for (const s of stories) {
    const group = groups.find(g=>g.key===s.topic)
    const category = group.items.length>=3 ? `<a href="{R}${group.path}">${group.title}</a>` : group.title
    const score = other=>Number(other.topic===s.topic)*2+s.tags.filter(t=>other.tags.includes(t)).length
    const others = stories.filter(other=>other!==s)
    const matches = others.filter(score).sort((a,b)=>score(b)-score(a))
    const recommended = (matches.length?matches:others.filter(o=>o.date===s.date)).slice(0,3)
    const links = recommended.map(o=>`<li><a href="{R}${o.path}">${esc(o.seo_title)}</a></li>`).join('')
    const url = SITE_URL+'/'+s.path
    const jsonLd = articleLd({headline:s.seo_title,description:s.description,url,image:SITE_URL+s.image,
      crumbs:crumbLd('兒童新聞故事',SITE_URL+'/'+base,s.seo_title,url)})
    Object.assign(jsonLd['@graph'][0],{citation:s.source_url,articleSection:group.title,keywords:s.tags})
    const body = `<article><small>${home}　／　${category}　·　${s.date}</small>
      <h1>${esc(s.seo_title)}</h1>${cover(s)}
      ${s.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}
      <aside><h2>${esc(s.primary_keyword)}</h2>${esc(s.short_answer)}</aside>
      <h2>和孩子聊一聊</h2><p>${esc(s.question)}</p>
      ${tw.block(s,jsonLd["@graph"][0])}
      <p><small>繪本插畫示意　·　消息來源　<a href="${esc(s.source_url)}">${esc(s.source_name)} ↗</a></small></p>
      <h2>${matches.length?'你可能也好奇':'同一天的故事'}</h2><ul>${links}</ul>${about}</article>`
    emit({p:s.path,title:s.seo_title,desc:s.description,type:'article',image:s.image,jsonLd,body})
  }
}
