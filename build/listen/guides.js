module.exports=({emit,base,esc})=>{
 const hub='{R}'+base+'taigi/'
 function guide(slug,title,desc,content){
  const deck=slug==='grandparents-conversation'
  emit({p:base+'taigi/'+slug+'/',title:deck?'30 張台語聊天卡｜過年和阿公阿嬤聊什麼？':title,desc:deck?'過年返鄉，孩子跟阿公阿嬤聊什麼？從年菜、上學到童年遊戲，30 個祖孫聊天問題，每題都有一句追問。先聽 3 題台語正常版和慢速版，對照台文與台羅拼音。':desc,image:deck?'/assets/listen/cards/01.jpg':'/assets/listen/three-generations.jpg',body:`<article class="tg-guide"><a href="${hub}">慢慢聽，慢慢講　／　台語三代共聽計畫</a><h1>${esc(title)}</h1><p>${esc(desc)}</p>${content}<p><a class="lw-play" href="${hub}#today">聽今天的台語故事 →</a></p><small>每天第一則，台語和國語都能免費聽。</small></article>`})
 }
 guide('parents-dont-speak-taigi','爸媽不會講台語，怎麼教孩子？每天 5 分鐘，在家就能開始的親子共學方法','今晚，把「這個台語怎麼說？」留給阿嬤。你和孩子只要先找出一個，兩個人都想知道的詞。',`
 <aside class="tw-talk"><small>今晚就試試　·　早餐也可以</small><h2>你小時候，怎麼去上學？</h2><p>先和孩子看看那輛沒有方向盤的車。問他「如果明天它來接你，你想坐哪裡？」讓他先說自己的答案。</p><a href="{R}family/listen/2026-12-28-1/">看圖，聽聽這輛車的故事 →</a></aside>
 <h2>第 1 分鐘，先讓孩子看懂</h2><p>指著圖找找誰在開車。如果孩子一臉疑惑，先播一小段國語，聽到他能接著說下去就好。</p>
 <h2>接下來 2 分鐘，換台語找聲音</h2><p>換成台語，請孩子當小偵探。聽到像「車」的聲音就握住想像中的方向盤。大人也可以猜錯，再一起倒回去聽。</p>
 <h2>最後 2 分鐘，讓阿公接著說</h2><p>孩子可以用國語問「阿公，你小時候怎麼去上學？」如果阿公說用走的，接著問「那下雨天呢？」這時候故事就換阿公講了。</p>
 <h2>如果孩子一句台語也沒說呢？</h2><p>他願意指圖、做動作，或追問阿公一句，就有下一次聊天的起點。明天讓他選要重聽這台車，還是換一則新故事。</p>
 <h2>阿公阿嬤不在身邊呢？</h2><p>用手機錄一句提問傳給家人，等收到回音再一起聽。也可以點開<a href="{R}family/listen/2026-12-28-1/#words">故事裡的台語詞</a>，聽辭典怎麼念。</p>
 <a href="${hub}grandparents-conversation/">換孩子抽一張聊天題 →</a>`)
 const groups=[
 ['過年回家','小時候過年，你最期待哪一道菜？','那時候的紅包，你都收到哪裡？','你穿過最喜歡的新衣是什麼顏色？','除夕夜誰最晚睡？','以前你都跟誰去拜年？'],
 ['上學路上','你小時候怎麼去上學？','下雨的時候，誰陪你走？','以前的書包裡有什麼？','下課最愛跑去哪裡？','你記得同桌的綽號嗎？'],
 ['灶腳的味道','你第一個學會煮的是什麼？','夏天最想吃哪種冰？','以前家裡誰最會挑水果？','哪一種味道讓你想到家？','你最拿手的菜，台語怎麼說？'],
 ['放學以後','以前沒有手機，你們怎麼約朋友？','你做過什麼玩具？','最常跟誰玩躲貓貓？','哪一個遊戲你可以教我？','天黑了，家人怎麼叫你回家？'],
 ['家門口的世界','以前家附近有什麼動物？','你爬過最高的是哪一棵樹？','你第一次看到海在哪裡？','晚上窗外聽得到什麼？','你家門口那條路，現在變了多少？'],
 ['換我聽你說','誰幫你取名字？','你小時候最想做什麼工作？','你第一次坐火車去了哪裡？','我哪個動作最像你？','下次見面，你想帶我去哪裡？']]
 const samples={
 ...require("./chat-voices.json"),
 '01':['你細漢的時陣，過年上期待食佗一項菜？','Lí sè-hàn ê sî-tsūn, kuè-nî siōng kî-thāi tsia̍h tó tsi̍t-hāng tshài?'],
 '06':['你細漢的時陣，攏按怎去上學？','Lí sè-hàn ê sî-tsūn, lóng án-tsuánn khì tsiūnn-o̍h?'],
 '12':['熱天的時陣，你上想欲食佗一種冰？','Jua̍h-thinn ê sî-tsūn, lí siōng siūnn-beh tsia̍h tó tsi̍t-tsióng ping?']}
 const scenes=require('./chat-scenes.js')
 const originals={2:'chat-0.jpg',7:'chat-1.jpg',12:'chat-2.jpg',17:'chat-3.jpg',21:'chat-4.jpg',26:'chat-album.png'}
 const marks=['🏮','🎒','🍧','🪁','🌳','💌']
 const follow=['那是誰煮的呀？','後來有拿去買東西嗎？','還記得誰幫你挑的嗎？','他在忙什麼呢？','他們家有什麼好吃的？','路上會遇到誰？','鞋子濕了怎麼辦？','現在還留著嗎？','誰跑得最快？','他為什麼叫這個名字？','誰教你的？','一碗要多少錢？','你也教我挑好不好？','上次聞到是在哪裡？','下次一起煮好嗎？','你們都在哪裡碰面？','用了什麼材料？','哪裡最好躲？','誰先開始？','你會馬上回家嗎？','牠會怕人嗎？','從上面看得到什麼？','有沒有碰到海水？','那聲音像什麼？','最想留下哪個地方？','名字有什麼意思？','為什麼想做這個？','窗外有什麼？','你做一次給我看好嗎？','我們要帶什麼去？']
 let n=0
 const list=groups.map(([name,...qs],g)=>`<details><summary>${marks[g]}　${name}</summary><ol>${qs.map(q=>{
 const id=String(++n).padStart(2,'0'),[tw='',roman='']=samples[id]||[]
 const audio=['normal','slow'].map(rate=>'assets/taigi/v3/'+id+'-'+rate+'.mp3').map(file=>require('fs').existsSync(file)?'{R}'+file:'')
 return `<li><a href="?card=${id}" data-id="${id}" data-topic="${name}" data-scene="{R}assets/listen/${originals[n]||"cards/"+id+".jpg"}" data-alt="${esc(scenes[n-1])}" data-icon="${marks[g]}" data-ask="${follow[n-1]}" data-tw="${tw}" data-roman="${roman}" data-normal="${audio[0]}" data-slow="${audio[1]}">${esc(q)}</a><small class="next-q">接著問　${esc(follow[n-1])}</small>${tw?`<span lang="nan-TW">${esc(tw)}</span><small lang="nan-Latn-TW">${esc(roman)}</small>`:""}</li>`
 }).join('')}</ol></details>`).join('')
 guide('grandparents-conversation','阿公阿嬤，我想問你！','30 張台語聊天卡，換孩子問，阿公阿嬤說。',`
 <section id="deck" class="tg-deck">
 <img id="scene" alt="">
 <div aria-live="polite"><small id="topic"></small><h2 id="question">從下面挑一題</h2><p id="follow"></p></div>
 <div class="tg-controls"><button id="normal">▶ 聽台語</button><button id="slow">慢慢聽</button></div>
 <small id="notice" role="status"></small>
 <details id="reading"><summary>看台文與台羅拼音</summary><strong lang="nan-TW"></strong><p lang="nan-Latn-TW"></p><small>台語試配版</small></details>
 <button class="tw-share" id="pick">再抽一張 ↻</button>
 <div class="tg-controls"><button id="prev">← 上一張</button><button id="share">分享這張 ↗</button></div><small id="msg" role="status"></small></section>
 <p>過年回家，孩子不知道跟阿公阿嬤聊什麼？先挑一張，一起看圖。阿嬤說「走路去上學」時，孩子可以接著問「下雨的時候，誰陪你走？」</p>
 <section class="tw-faq card-list"><h2>自己挑一題</h2><p>想先跟著念？試聽 <a href="?card=01">過年吃什麼</a>、<a href="?card=06">怎麼去上學</a>、<a href="?card=12">夏天吃什麼冰</a>。</p>${list}</section>
 <p><a href="${hub}parents-dont-speak-taigi/">爸媽不會台語？試試五分鐘共聽 →</a></p><script defer src="{R}assets/taigi-pick.js?v=cards6"></script>`)
}
