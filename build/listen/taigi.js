module.exports=function taigi({stories,emit,cover,esc,home,base,SITE_URL}){
 const player='https://listen.slowrichnotes.com/'
 const url=s=>player+'?date='+s.date+'&amp;story='+s.index+'&amp;lang='
 const free=s=>s.date==='2026-12-24'?player+'day-tw.mp3#t=0,155.59':player+(s.date==='2026-12-25'?'25':s.date.replaceAll('-','')+'-')+'freeday-tw.mp3'
 const path=base+'taigi/'
 const nav='<a href="{R}'+path+'">台語故事線上聽</a>'
 const promo='讓孩子聽懂世界，也聽懂阿公阿嬤的話。'
 const audio=(s,preload="none")=>'<audio aria-label="台語試聽" controls preload="'+preload+'" src="'+free(s)+'"></audio>'
 const share=s=>`<button type="button" class="tw-share" data-link="${url(s)}tw" data-tell="${esc(s.tell||s.title)}" data-ask="${esc(s.ask||s.question)}">分享給阿公阿嬤 ↗</button><span role="status"></span>`
 const words=s=>!s.taigi?'':`<section class="tw-words"><h2>跟著故事學三個台語詞</h2><p>聽聽看，慢慢說到哪個詞？點台語字，就能到教育部辭典聽發音。</p>${s.taigi.map(([word,roman,zh,id])=>`<div><a lang="nan-TW" href="https://sutian.moe.edu.tw/zh-hant/su/${id}/">${esc(word)} ↗</a><span lang="nan-Latn-TW">${esc(roman)}</span><span>${esc(zh)}</span></div>`).join('')}</section>`
 const script='<script src="/assets/listen-share.js" defer></script>'
 const latest=stories[0]
 const qa=[
  ['哪裡可以免費聽兒童台語故事？', '在這裡按播放鍵就能聽，不用登入。每天三則世界新聞小故事，第一則的台語版和國語版都免費，第二、三則完整音檔需有體驗或會員資格。','#today','免費聽最新一則'],
  ['有適合睡前聽的台語故事嗎？','有，同一則故事可以選早餐或睡前模式。睡前版的片頭比較輕柔。今晚可以先聽一則，再讓孩子挑一個明天想問阿嬤的問題。',url(latest)+'tw&amp;mode=night','聽台語睡前版'],
  ['爸媽不會講台語，怎麼陪孩子學？','先聽國語，讓孩子猜猜接下來會發生什麼。再換台語聽同一段，一起找一個聽得懂的詞。爸爸媽媽也可以說「這個我也不會，我們一起聽聽看」。',url(latest)+'zh','先聽同一則的國語版'],
  ['台語故事有台羅拼音和發音可以查嗎？','有。從下方連結打開最新故事的詞彙卡，就能看到三個台語詞、台羅拼音和華語意思。點選台語字，可以到教育部辭典查讀音。','{R}'+latest.path+'#words','看看今天的三個詞'],
  ['孩子聽得懂台語，卻不想說怎麼辦？','先讓孩子用自己習慣的語言回應。聽到故事裡有車子，可以請他在圖上找找車在哪裡。下一次換他挑一個詞，考考大人聽不聽得懂。'],
  ['過年回阿嬤家，孩子能聊什麼？','從兩代人都經歷過的小事開始。孩子說說今天怎麼來阿嬤家，再問「你小時候過年，最期待吃到什麼？」聽到一道菜名，還可以追問「那是誰煮的？」','#talk','帶一個故事回家'],
  ['阿公阿嬤住得遠，怎麼共聽？','按「分享給阿公阿嬤」，把免費台語故事和一個問題傳到家族群組。大家有空時各自聽，晚上再打電話，換孩子說新發現、長輩說小時候的事。','#talk','看看要傳給阿公阿嬤的話']
 ]
 const faq=`<section class="tw-faq" id="faq" aria-labelledby="faq-title"><small>慢慢聽，慢慢講　✦　親子共聽</small><h2 id="faq-title">爸媽常問的台語故事問題</h2>
 ${qa.map(([q,a,href,label],i)=>`<details${i===0?' open':''}><summary>${esc(q)}</summary><div><p>${esc(a)}</p>${href?'<a href="'+href+'">'+esc(label)+' →</a>':''}</div></details>`).join('')}</section>`
 const title='台語故事線上聽｜慢慢聽，慢慢講・台語三代共聽計畫'
 const desc='每天三則兒童新聞故事，第一則國語、台語都免費。從早餐聊到睡前，聽一段台語，再問阿公阿嬤一個小時候的故事。'
 const schema=s=>({'@type':'AudioObject',name:s.title+'（台語版）',inLanguage:'nan-TW',contentUrl:free(s),encodingFormat:'audio/mpeg'})
 const collection=stories.filter(s=>s.index===1)
 const shelf=require('./shelf')({collection,cover,esc,free,url})
 const vocab=new Map()
 for(const s of stories)for(const [w,r,z,id] of s.taigi||[])if(!vocab.has(id))vocab.set(id,`<a href="{R}${s.path}#words">${esc(w)} · ${esc(z)}</a>`)
 emit({p:path,title,desc,image:'/assets/listen/three-generations.jpg',jsonLd:{'@context':'https://schema.org','@type':'CollectionPage',name:title,url:SITE_URL+'/'+path,description:desc,hasPart:[schema(latest)]},
 body:`<div class="tw-hero">
 <div class="tw-intro"><small>✦　台語三代共聽計畫　✦</small>
 <h1>慢慢聽，慢慢講</h1>
 <p>讓孩子聽懂世界，也聽懂阿公阿嬤的話。</p></div>
 <img class="tw-family" src="{R}assets/listen/three-generations.jpg" alt="慢慢和阿公阿嬤圍在收音機旁，分享剛聽到的故事" fetchpriority="high">
 <link rel="stylesheet" href="{R}assets/shelf.css?v=duo">
 <a class="tg-link" href="{R}${path}grandparents-conversation/"><span class="fan" aria-hidden="true"><img src="{R}assets/listen/chat-1.jpg" alt=""><img src="{R}assets/listen/taigi-entry.jpg" alt=""><img src="{R}assets/listen/chat-0.jpg" alt=""></span><span class="fanCopy"><small>✦　過年回家 · 30 張有聲台語卡　✦</small><strong>阿公阿嬤，我想問你！</strong><span>聽一句台語，聊一段小時候。</span><b>抽一張聊天卡　→</b></span></a>
 </div>
 <div class="dailyPair">${shelf.hero}
 <aside class="tw-talk" id="talk"><h2>聽完了，換我們聊聊</h2>
 <div class="say"><i aria-hidden="true"></i><div><small>慢慢想告訴阿公阿嬤</small><p>${esc(latest.tell||latest.title)}</p></div></div>
 <div class="say ask"><i aria-hidden="true"></i><div><small>換我問問阿公阿嬤</small><p>${esc(latest.ask||latest.question)}</p></div></div>
 ${share(latest)}<a href="{R}${latest.path}#words">跟著故事學三個台語詞 →</a></aside></div>
 ${shelf.list}
 ${require("./reading").menu()}
 ${vocab.size?'<h2>我們家的台語小詞庫</h2><p>挑一個詞，回到故事裡聽聽看。</p><div class="lw-nav">'+[...vocab.values()].slice(0,18).join('')+'</div>':''}
 <h2>讀讀這一期的三則故事</h2>
 <ul>${stories.slice(0,3).map(s=>`<li><a href="{R}${s.path}">${esc(s.seo_title)}</a></li>`).join('')}</ul>${faq}${script}`})
 function block(s,graph){
  const embedded=s.index===1&&s.date!=='2026-12-24'
  if(embedded)graph.audio=schema(s)
  return `<h2>陪孩子聽故事</h2><small>${s.index===1?'第一則雙語免費 · 台語早餐版':'完整收聽需有體驗或會員資格'}</small>
  ${embedded?audio(s):''}<p><a class="lw-play" href="${url(s)}tw">聽台語版</a><a href="${url(s)}zh">聽國語版</a></p>
  <div id="words">${words(s)}</div>
${s.ask?'<aside class="tw-talk"><details open><summary>換我說給你聽</summary><p>'+esc(s.tell||s.title)+'</p><b>換你問阿公阿嬤</b><p>'+esc(s.ask)+'</p></details>'+(s.index===1?share(s)+script:'')+'</aside>':''}
  <aside><b>${promo}</b><p>${nav}　·　<a href="{R}${path}grandparents-conversation/">抽一張祖孫聊天卡 →</a></p></aside>`
 }
 return {nav,block}
}
