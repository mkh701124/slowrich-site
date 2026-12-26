const {art}=require('./home-art');
const readingFigure=require('./reading-figures');
const pages=[];
const icons={
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 calc:'M5 2h14q1 0 1 2v16q0 2-2 2H6q-2 0-2-2V4Q4 2 5 2ZM8 7h8M8 12h1m3 0h1m3 0h1M8 17h1m3 0h1m3 0h1',
 chart:'M3 20V4m0 16h18M7 15l5-6 3 3 6-8m-5 0h5v5',
 more:'M3 6h18M3 12h18M3 18h18',
 search:'M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 save:'M5 3h14v18l-7-5-7 5Z',
 share:'M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2',
 top:'M5 14l7-7 7 7M12 7v14M5 3h14'
};
const icon=k=>`<svg class="ui-ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const steps=[
 ['before-you-invest-3-things','準備第一筆錢','safe','投資前，哪些錢要先留起來？','先預留日常開銷與緊急預備金，再評估可以長期投入的金額。'],
 ['10-terms-for-financial-news','看懂財經名詞','book','本益比在比什麼？','股價除以每股盈餘，表示股價是每股盈餘的幾倍。'],
 ['what-is-etf','認識 ETF','pie','一檔 ETF 就能分散所有風險嗎？','仍要看持股是否集中在少數公司或同一產業。'],
 ['dca-vs-lump-sum','選擇投入方式','calendar','定期定額能保證獲利嗎？','它能分散買進時間，投資標的仍可能下跌。'],
 ['5-beginner-mistakes','避開常見錯誤','search','看到熱門消息就該跟進嗎？','先核對消息來源，再看看是否符合自己的目標和風險承受度。']
].map(([slug,label,key,q,a])=>({path:'learn/'+slug+'/',label,key,q,a}));
const sections={learn:'新手入門',notes:'筆記',terms:'股票名詞',family:'親子專區',calculators:'試算工具',tools:'慢慢推薦',dividends:'股息找價差','ai-tools':'學習加速工具區',about:'關於慢慢'};
function header(R,p,lang=''){
 const link=(path,name,cls='')=>`<a href="${R}${path}"${p===path?' aria-current="page"':''}${cls?' class="'+cls+'"':''}>${name}</a>`;
 const group=(name,items)=>`<details><summary>${name}</summary><div>${items.map(([path,label])=>link(path,label)).join('')}</div></details>`;
 const quick=[['','home','首頁'],['learn/','book','學習'],['calculators/','calc','試算'],['dividends/','chart','找價差']];
 return `<a class="skip-main" href="#ui-main">跳到內容</a><header class="top"><div class="w nav">
 <a class="logo" href="${R}">慢慢變有錢<span>。</span><small lang="en">Slow Rich Notes</small></a>
 <div class="ui-actions">${lang}<button data-open="search" aria-label="全站搜尋">${icon('search')}</button><button data-open="saved" aria-label="我的收藏">${icon('save')}</button></div>
 <input type="checkbox" id="navtoggle" class="navtoggle" aria-label="選單"><label class="navbtn" for="navtoggle" aria-hidden="true"><span></span></label>
 <nav aria-label="主選單">${group('學投資',[['learn/','新手入門'],['notes/','投資筆記'],['terms/','股票新手翻譯器']])}
 ${group('理財工具',[['calculators/','試算工具'],['#goal-calc','百萬目標試算'],['family/save-to-18/','教育金試算']])}
 ${link('dividends/','股息找價差')}${link('family/','親子專區')}
 ${group('慢慢推薦',[['tools/','推薦課程'],['ai-tools/','學習加速工具區']])}
 ${link('about/','關於慢慢')}${link('lead/','免費清單','cta')}</nav></div>
 <div id="read-progress"></div></header>
 <nav class="ui-dock" aria-label="手機快捷列">${quick.map(([path,k,label])=>link(path,icon(k)+label)).join('')}<button id="ui-more" aria-expanded="false">${icon('more')}更多</button></nav>
 <dialog id="library" aria-label="搜尋與個人書架"><div class="library-head"><button data-open="search">搜尋</button><button data-open="saved">收藏</button><button data-open="recent">最近看過</button><button id="lib-close" aria-label="關閉">×</button></div>
 <input id="lib-input" type="search" placeholder="找文章、名詞或工具，例如 ETF" aria-label="搜尋全站內容">
 <div id="lib-info" role="status"></div><div id="lib-list"></div><button id="clear-recent" hidden>清除閱讀紀錄</button></dialog>
 <button id="ui-top" aria-label="回到頂部" hidden>${icon('top')}</button>`;
}
function trail(R){
 return `<div class="w"><section class="trail"><div class="trail-head"><h2>新手學習地圖</h2><b id="trail-count">0 / 5</b></div><progress max="5" value="0" aria-label="學習進度"></progress>
 <div class="stations">${steps.map((s,i)=>`<div><a href="${R}${s.path}">${art(s.key)}<span>第 ${i+1} 站</span><b>${s.label}</b></a><label><input type="checkbox" data-done="${s.path}"> 已讀完</label></div>`).join('')}</div>
 <small>讀完一站就打勾。進度只存在這個瀏覽器。</small></section></div>`;
}
const categoryIcon={profit:'chart',value:'search',dividend:'yield',buyers:'swap',chips:'safe',price:'chart',etf:'pie',news:'book',reports:'calendar'};
function decorate({R,p,title,desc,body,robots}){
 if(robots?.includes('noindex')||p==='404/')return body;
 const section=p.split('/')[0],reading=['learn','notes','family','terms'].includes(section)&&body.includes('<article class="prose">');
 pages.push({path:p,title,desc,group:sections[section]||'慢慢變有錢'});
 if(p==='learn/')body=body.replace('<section>',trail(R)+'<section><div class="w"><h2>全部入門文章</h2></div>');
 if(p==='calculators/')body=body.replace('<div class="grid g2">',`<div class="grid g2"><a class="card" href="${R}#goal-calc"><small>試算</small><br><b>第一個 100 萬</b><p>輸入每月金額，看看本金和複利如何累積。</p><span class="more">開始試算 →</span></a>`);
 if(!p)body=body.replace('<div id="explore-slot"></div>',`<div class="w explore"><a href="${R}learn/">${art('book')}<span>從哪裡開始？<b>走進五站學習地圖 →</b></span></a><a id="daily-term" href="${R}terms/">${art('yield')}<span>每日一詞<b>股票新手翻譯器 →</b></span></a><button data-open="recent">${art('clock')}<span>接著上次讀<b>最近看過 →</b></span></button></div>`);
 if(p==='family/')body=body.replace('<section>',`<div class="w"><div class="family-path">${[['open-child-account','準備開戶','safe'],['etf-types','認識投資工具','pie'],['save-to-18','試算教育金','calendar']].map(([path,label,k])=>`<a href="${R}family/${path}/">${art(k)}${label}</a>`).join('')}</div></div><section>`);
 const coverKey={learn:'book',notes:'calendar',family:'safe',terms:'search',calculators:'chart',about:'book'}[section];
 if(coverKey && p===section+'/') body=body.replace('<div class="w narrow">','<div class="w narrow intro-drawing">'+art(coverKey));
 if(['learn/','notes/','calculators/'].includes(p)){
   body=body.replace(/<a class="card" href="([^"]+)">/g,(tag,href)=>{
     if(["family/etf-types/","notes/pe-english/"].some(s=>href.endsWith(s)))return tag; const topic=steps.find(s=>href.endsWith(s.path));
     const key=topic?.key||(/dividends|yield|dividend/.test(href)?'yield':/etf|005/.test(href)?'pie':/save-to-18|time/.test(href)?'calendar':/pe-|mistake|signal/.test(href)?'search':/stock|compound|goal|rate/.test(href)?'chart':'book');
     return tag+art(key);
   });
 }
 if(p==='family/')body=body.replace('</div></div><section>',`</div><div class="age-guide"><b>到 18 歲還有多久？</b><p>選一個起始年齡，帶入教育金試算。</p><div>${[[0,'出生'],[3,'幼兒園'],[6,'國小'],[12,'國中'],[15,'高中']].map(([age,name])=>`<a href="${R}family/save-to-18/?age=${age}"><strong>${age} 歲</strong>${name}</a>`).join('')}</div></div></div><section>`);
 if(p==='tools/')body=body.replaceAll('<div class="card tl">','<div class="card tl">'+art('book'));
 if(!reading)return body;
 const step=steps.findIndex(s=>s.path===p), lesson=steps[step];
 const minutes=Math.max(1,Math.ceil(body.replace(/<[^>]+>|\s/g,'').length/420));
 const tools=`<div class="read-tools"><span>約 ${minutes} 分鐘</span><button id="ui-size" aria-pressed="false">大字</button><button id="ui-save" aria-pressed="false">${icon('save')}收藏</button><button id="ui-share">${icon('share')}分享</button><a href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent('https://slowrichnotes.com/'+p)}" target="_blank" rel="noopener">LINE</a></div>`;
 const recap=lesson?`<div class="recap"><details><summary>想一想　${lesson.q}</summary><p>${lesson.a}</p></details><label><input type="checkbox" data-done="${p}"> 第 ${step+1} 站讀完了</label><a href="${R}${steps[step+1]?.path||'learn/'}">${step===4?'回到學習地圖':'下一站 · '+steps[step+1].label} →</a></div>`:'';
 return body.replace('<article class="prose">',tools+readingFigure(p)+'<article class="prose">').replace('</article>',recap+'</article>');
}
module.exports={header,decorate,pages,categoryIcon};
