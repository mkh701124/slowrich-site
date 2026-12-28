module.exports=({collection,cover,esc,free,url})=>{
 const [today,...older]=collection
 const topics=[...new Set(older.map(s=>s.topic))]
 function card(s,hero=false){
 const date=s.date.slice(5).split('-').map(Number)
 const src=free(s),cn=src.replace('-tw.mp3','.mp3'),night=src.replace('freeday','freenight').replace('day-tw.mp3#t=0,155.59','night-tw.mp3#t=0,157.61')
 return `<article class="shelfCard${hero?' shelfHero':''}" data-category="${esc(s.topic)}" data-date="${s.date}">
 <button class="shelfPic" aria-label="播放台語：${esc(s.title)}">${cover(s,!hero)}<span hidden>✓ 聽過</span>${hero?'<em></em>':''}</button>
 <div class="shelfInfo"><small>${esc(s.topic)}　·　${date[0]} 月 ${date[1]} 日${hero?'　·　每日首則免費':''}</small>
 <h3>${esc(s.title)}</h3><div class="shelfActions"><button class="shelfPlay">▶ 聽台語</button>${hero?'<button class="cnPlay">▶ 聽國語</button>':'<a href="{R}'+s.path+'">讀故事 ↗</a>'}</div></div>
 <audio preload="${hero?'metadata':'none'}" src="${src}" data-cn="${cn.replace('155.59','130.026')}" data-night="${night}"></audio>
 <div class="shelfProgress" hidden><input aria-label="播放進度" type="range" min="0" max="100" value="0"><output></output></div>
 ${hero?'<div class="shelfLinks"><button class="nightPlay">☾ 台語睡前版</button><a href="{R}'+s.path+'">讀故事 ↗</a></div>':''}</article>`
 }
 return {hero:'<div id="today"><h2>今天的台語故事</h2>'+card(today,true)+'</div>',
 list:`<section id="shelf"><h2>最近的台語故事</h2><p>每天第一則免費，點插畫就能聽。</p>
 <div class="shelfFilters" aria-label="挑選故事分類">${['全部',...topics].map((t,i)=>`<button aria-pressed="${!i}" data-filter="${i?t:''}">${i?cover(older.find(s=>s.topic===t),true).replace(/alt="[^"]*"/,'alt=""'):'<i>✦</i>'}${t}</button>`).join('')}</div>
 ${older.map(s=>card(s)).join('')}</section><script defer src="{R}assets/shelf.js?v=duo"></script>`}
}
