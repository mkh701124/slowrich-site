const pages=[
 ['parents-dont-speak-taigi','爸媽台語不太輪轉，也能陪孩子一起聽嗎？','今晚試一次','06','從「你小時候怎麼去上學？」開始。和孩子聽一句台語，回一句國語，再把問題帶去問阿公阿嬤。'],
 ['learn-taigi-naturally','如何讓孩子自然學台語？從一家人逛市場開始','按年齡找玩法','13','同一顆鳳梨，幼兒可以聞一聞、跟著叫名字，國小孩子可以問攤販怎麼挑。從兒歌、繪本到新聞，挑一種適合你家的陪伴方式。'],
 ['free-taigi-resources','免費兒童台語學習資源，依年齡和情境挑選','挑免費資源','08','早餐、車上、睡前，各有適合的台語故事、動畫和兒歌。依年齡和情境挑選，附免費範圍、使用方式及台語家庭計畫說明。']
]
const img=id=>'assets/listen/cards/'+id+'.jpg'
const alt=id=>require('./chat-scenes')[Number(id)-1]
const root='{R}family/listen/taigi/'
const deck=root+'grandparents-conversation/'
const link=(u,t)=>`<a href="${u}">${t} ↗</a>`
const photo=(id,caption)=>`<figure><img loading="lazy" src="{R}${img(id)}" alt="${alt(id)}"><figcaption>${caption}</figcaption></figure>`
const qs=items=>'<h2>爸媽也想問</h2>'+items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
function menu(skip){
return `<section class="familyReads" id="guides"><small>慢慢聽，慢慢講　／　家長指南</small><h2>${skip?'接著，換一種方式試試':'陪孩子，慢慢親近台語'}</h2><div>${pages.filter(x=>x[0]!==skip).map(([slug,title,label,id])=>`<a href="${root}${slug}/"><img loading="lazy" src="{R}${img(id)}" alt="${alt(id)}"><span><small>${label}　→</small><strong>${title}</strong></span></a>`).join('')}</div></section>`
}
function build({emit,stories,SITE_URL}){
const s=stories[0]
const today=root+'#today'
const player='https://listen.slowrichnotes.com/?date='+s.date+'&amp;story=1&amp;lang='
const intro=`<div class="readDemo"><small>每天第一則免費　·　${s.date}</small><h3>${s.title}</h3><div>${link(player+'zh','聽國語')}${link(player+'tw','聽台語')}${s.taigi?link('{R}'+s.path+'#words','看三個詞'):''}</div></div>`
const demo=(id,question)=>`<div class="readDemo"><small>跟慢慢聽一句　／　聊天卡 ${id}</small><h3>${question}</h3><div>${['normal','slow'].map((rate,i)=>`<button type="button" data-voice="{R}assets/taigi/v3/${id}-${rate}.mp3">▶ ${i?'慢慢聽':'聽台語'}</button>`).join('')}${link(deck+'?card='+id,'看台文和拼音')}</div><span role="status"></span></div>`
const first=`
<p>可以。今晚先請孩子選一個想問的問題。你陪他按播放，聽不懂就一起看圖猜。最後，讓他用最順口的語言問出來。</p>
<blockquote>「媽媽，阿公小時候也有校車嗎？」<br>「我還真的不知道。等一下你問他好不好？」</blockquote>
<p>有時候，最方便開口的那句台語，就藏在一句「我不知道」後面。</p>
<h2>今晚留五分鐘，聊聊上學那條路</h2>
<h3>先看圖，找找跟自己不一樣的地方</h3>
<p>看看上面那張圖。慢慢和阿公身旁是稻田。你們上學的路上，經過的是早餐店、公園，還是一條要等好久的紅綠燈？讓孩子先講自己每天都看見的東西。</p>
<h3>再按播放，聽聽「細漢」在哪裡</h3>
${demo('06','你小時候怎麼去上學？')}
<p>第一遍一起聽。第二遍，聽到「細漢」就把手放低，比一比小時候有多高。孩子如果已經開始說「我小時候都坐推車！」，先聽他說完，晚點再播也可以。</p>
<h3>把問題交給阿公，留一點時間等他想</h3>
<p>假如阿公只說「行路啊」，你可以接「啊你都跟誰一起走？」這時候，原本只有兩個字的回答，可能就多了一個一起上學的鄰居、路上的雜貨店，還有一次淋得全身濕的午後。</p>
${photo('16','隔著一支電話，也能一起走一趟阿公以前上學的路。')}
<h2>不同住，怎麼一起聽？</h2>
<p>打開第 6 張卡，點「分享這張」，傳到家族群組。可以順手加一句話，讓長輩知道怎麼回。</p>
<blockquote>阿公，今天我們上學又遇到下雨。你小時候下雨，也會有人載你嗎？有空錄一小段給我們聽，晚上想聽你講。</blockquote>
<p>如果家裡很少有人講台語，就從孩子自己挑的故事開始。可以先用國語弄懂故事，再換台語重聽最喜歡的那一小段。</p>${intro}
${qs([['我怕自己念錯，還要跟著念嗎？','可以先讓音檔帶著念。碰到家裡說法不同，就把兩種說法都留下來，問問誰平常會這樣說。'],['孩子一直用國語回答怎麼辦？','接著他的內容聊。孩子說「我也要走路」，就一起找找明天哪一段可以用走的。'],['今天只聽了一句就跑掉了呢？','下次出門經過那條路，再問他記不記得阿公跟誰一起上學。這張卡隨時都能回來聽。']])}`
const natural=`
<p>想讓孩子自然學台語，可以挑一件家裡每週都會做的事，讓同一句台語有機會再出現。像是去市場買水果，這週先聽名字，下週換孩子指給你看，哪天他想多問一句，就陪他問。</p>
<blockquote>「阿嬤，妳為什麼要聞鳳梨的屁股？」</blockquote>
<p>阿嬤把鳳梨遞過來，孩子也湊過去聞。這時候說一句「王梨」，下次再聽到這個詞，孩子就有一個熟悉的味道可以想起來。</p>
<h2>同一趟市場，三種年紀可以怎麼玩？</h2>
<p>下面的年齡只是選活動的參考。哥哥喜歡聽兒歌、妹妹喜歡問價錢，都可以跟著他們的興趣走。</p>
<h3>0–3 歲　先讓聲音和動作碰在一起</h3>
<p>把水果從袋子裡一一拿出來。拿出鳳梨時說「王梨」，讓孩子摸摸葉子旁邊的提袋、聞聞香味。下次他伸手指，你就再說一次。回家洗水果時，也可以哼一段熟悉的台語兒歌。</p>
<h3>3–6 歲　讓孩子當一次水果攤老闆</h3>
<p>用家裡的玩具排出一攤水果。大人負責買，孩子負責挑。問他「哪一個最香？」他可能抱著玩具聞半天，也可能把每一個都塞給你。玩到想換角色就換。</p>
${demo('13','以前你們家，誰最會挑水果？')}
<h3>國小　從一個詞，去找兩種答案</h3>
<p>讓孩子挑一個本土語文課聽過的詞，回家考考大人。也可以請他訪問兩個人，問他們怎麼挑鳳梨。一個人先聞香味，一個人先看外皮，孩子可以畫下兩個方法，下次逛市場自己試。</p>
${photo('11','回家後還有第二回合。想一想，剛買的食材可以煮什麼？')}
<h2>繪本、動畫、Podcast 和新聞怎麼挑？</h2>
<table><thead><tr><th>孩子喜歡</th><th>可以選</th><th>大人陪著做什麼</th></tr></thead><tbody>
<tr><td>翻回同一頁</td><td>有聲繪本</td><td>讓他翻頁，你照著圖找剛聽見的東西。</td></tr>
<tr><td>猜下一步</td><td>台語動畫</td><td>在角色打開袋子前，停一下猜裡面有什麼。</td></tr>
<tr><td>邊畫邊聽</td><td>故事 Podcast</td><td>一起畫出主角，再比比看兩個人想得像不像。</td></tr>
<tr><td>問真的嗎</td><td>兒童新聞</td><td>先看插畫猜答案，聽完挑一件事說給家人聽。</td></tr></tbody></table>
<h2>讓一個詞跟著你們過一週</h2>
<p>週末在市場聽見「王梨」，平日吃點心時再問一次，下一次打電話給阿嬤，換孩子問她小時候最愛哪種冰。要是她說鳳梨冰，這一週聽到的詞就又回來了。</p>
<p>${link(deck+'?card=12','用台語問阿嬤，夏天最想吃哪種冰？')}</p>
${qs([['幼兒台語啟蒙要等到幾歲？','可以從平常照顧孩子的時刻開始。穿鞋、吃飯或收玩具時，選一句自己也喜歡的說法。'],['每天要花多久？','可以先留五分鐘，也可以只聽一段。挑一個你們明天還想繼續的做法。'],['爸媽台語不熟，怎麼示範？','從有配音的故事或聊天卡開始。爸媽可以負責問問題，發音交給音檔。'],['孩子不想開口呢？','換他當出題的人。讓他挑一個東西，你來猜台語怎麼說，再一起查辭典。']])}`
const items=[
 ['早餐','幼兒園起','慢慢聽世界',today,'每天第一則國語、台語免費，免登入。第二、三則完整收聽需體驗或會員資格。','先看插畫，猜猜今天的主角。吃完早餐前只聽一個版本也可以。'],
 ['車上','喜歡聽故事','純台語說故事','https://podcasts.apple.com/tw/podcast/id1707723969','可聽公開單集，平台功能依裝置而異。','出發前先挑好一集。抵達時問孩子，哪個角色的聲音最好認？'],
 ['車上','國小','牽囡仔 ê 手，來聽囡仔古','https://podcasts.apple.com/tw/podcast/id1524126778','可聽公開單集，另有生活話題。','可以找找談「果汁」的那集。下車買飲料時，請孩子猜猜裡面有哪些水果。'],
 ['想看','幼兒園、國小','教育部臺灣台語動畫網','https://twbangga.moe.edu.tw/','免費動畫，片單與可播放範圍以站方為準。','從年齡分類開始挑。孩子熟悉劇情時，可以試著切換字幕，找角色常說的一句話。'],
 ['想唱','幼兒親子','文化部兒童文化館 · 聽唱兒歌','https://mhi.moe.edu.tw/resource/TSMhiResource-000087/?lang=%2F005%2F','教育部整理的公開兒歌合輯，收錄多種語言。','先挑臺灣台語曲目。喜歡動物的孩子，可以從〈烏面橈杯〉開始，伸長手臂學鳥兒找食物。'],
 ['查發音','親子共查','教育部臺灣台語常用詞辭典','https://sutian.moe.edu.tw/zh-hant/','免費查詞，可聽有附音檔的詞目。','不知道台語字怎麼打？先用華語找「鳳梨」，再點進詞目聽發音。'],
 ['查發音','國小課外','教育部本土語言資源網','https://mhi.moe.edu.tw/','公開資源索引，外連教材各有使用條件。','選臺灣台語，再找孩子課堂正在談的主題。遇到教案，家長可以只拿其中一個遊戲來玩。'],
 ['和家人聊','祖孫一起','阿公阿嬤，我想問你！',deck+'?card=08','30 張免費，免登入。每張都有正常和慢速配音。','拿起孩子的書包，跟阿公比一比。以前的書包裡，也有這麼多東西嗎？'],
 ['和家人聊','想找同伴','台灣台語路協會','https://taigiloo.tw/','網站公開可瀏覽。活動可能需報名或收費。','想認識其他家庭，可以先看看活動內容、地點和孩子的適合年齡，再決定要不要參加。'],
 ['和家人聊','家長查詢','文化部培育台語家庭計畫','https://tg.moc.gov.tw/faq','常見問題公開。申請、登入和點數認列需依官方規定。','想參加活動，先看「課程／活動點數認列」的條件，再查活動主辦單位的說明。']
]
const resources=`
<p>只剩幾分鐘就要出門，選一首兒歌。想在車上聽故事，先挑好一集 Podcast。孩子剛問「這個台語怎麼說」，直接打開辭典就好。下面這些入口，爸媽都可以先用國語和孩子商量要選哪一個。</p>
<nav aria-label="依情境選資源">${[...new Set(items.map(x=>x[0]))].map(t=>`<a href="#r${items.findIndex(x=>x[0]===t)}">${t}</a>`).join('')}</nav>
<p><small>整理日期 2026 年 12 月 28 日　·　年齡為選用建議。外站的免費範圍與登入要求可能調整。</small></p>
${items.map(([tag,age,name,u,cost,idea],i)=>`${tag!==items[i-1]?.[0]?'<h2 id="r'+i+'">'+tag+'</h2>':''}<section class="pickResource"><small>${String(i+1).padStart(2,'0')}　／　${age}</small><h3>${link(u,name)}</h3><p>${idea}</p><footer>${cost}</footer></section>`).join('')}
<h2>今晚想先試一個？</h2>${demo('08','你以前的書包裡面，有什麼東西？')}
${qs([['這些資源都完全免費嗎？','可以從公開內容開始。活動、進階功能和完整訂閱可能另有條件。開車前先確認選好的那一集能播放。'],['家長不會講台語，怎麼選？','孩子喜歡看圖，就從台語動畫開始。孩子習慣聽故事，就挑能切換國語和台語的同一則故事。'],['聽完故事能累積台語家庭計畫點數嗎？','單純在家播放預錄故事不算線上直播課程。請以文化部會員平台的認列條件與活動公告為準。']])}`
pages.forEach(([slug,title,label,id,desc],i)=>{
 const path='family/listen/taigi/'+slug+'/',url=SITE_URL+'/'+path
 const crumb=[['台語三代共聽計畫',SITE_URL+'/family/listen/taigi/'],[title,url]]
 emit({p:path,title,desc,type:'article',image:'/'+img(id),jsonLd:{'@context':'https://schema.org','@graph':[{'@type':'Article',headline:title,description:desc,url,image:SITE_URL+'/'+img(id),inLanguage:'zh-Hant',author:{'@type':'Organization',name:'慢慢變有錢'}},{'@type':'BreadcrumbList',itemListElement:crumb.map(([name,item],j)=>({'@type':'ListItem',position:j+1,name,item}))}]},
 body:`<article class="readAlong"><a href="${root}">← 慢慢聽，慢慢講</a><header><small>家長指南　／　0${i+1}　${label}</small><h1>${title.replace(/([，？])(?=.)/,'$1<wbr>')}</h1></header><img src="{R}${img(id)}" alt="${alt(id)}">${[first,natural,resources][i]}<p><a class="lw-play" href="${today}">聽今天的免費台語故事 →</a></p>${menu(slug)}</article><script defer src="{R}assets/read-along.js"></script>`})
})
}
module.exports={build,menu}
