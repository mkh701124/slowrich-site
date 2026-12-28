(()=>{
const cards=[...document.querySelectorAll('.shelfCard')]
const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
let active
for(const c of cards){
 const el=q=>c.querySelector(q),a=el('audio'),play=el('.shelfPlay'),bar=el('.shelfProgress'),seek=el('input'),mark=el('.shelfPic span'),key='taigi-heard-'+c.dataset.date
 const limit=()=>Number(a.src.split('#t=0,')[1])||a.duration
 try{mark.hidden=!localStorage.getItem(key)}catch{}
 function finish(){
 a.pause();a.currentTime=0;bar.hidden=true;play.textContent='▶ 再聽一次'
 mark.hidden=false;try{localStorage.setItem(key,'1')}catch{}
 }
 function update(){
 const end=limit()
 if(!Number.isFinite(end))return
 if(a.currentTime>=end-.05&&a.currentTime>0){finish();return}
 seek.value=a.currentTime/end*100
 el('output').textContent=fmt(a.currentTime)+' / '+fmt(end)
 }
 a.ontimeupdate=a.onloadedmetadata=update
 a.onended=finish
 seek.oninput=()=>{if(Number.isFinite(limit()))a.currentTime=limit()*seek.value/100}
 a.onpause=()=>{if(!bar.hidden)play.textContent='▶ 繼續聽'}
 a.onplaying=()=>{play.textContent='Ⅱ 暫停';update()}
 el('.shelfPic').onclick=play.onclick=async()=>{
 if(!a.paused){a.pause();return}
 if(active&&active!==c){active.querySelector('audio').pause();active.querySelector('.shelfProgress').hidden=true;active.querySelector('.shelfPlay').textContent='▶ 繼續聽'}
 active=c;bar.hidden=false;play.textContent='載入中…'
 try{await a.play()}catch(e){if(e.name!=='AbortError'){play.textContent='▶ 重新播放';bar.hidden=true}}
 }
}
const filters=document.querySelectorAll('.shelfFilters button')
for(const b of filters)b.onclick=()=>{
 for(const f of filters)f.setAttribute('aria-pressed',String(f===b))
 for(const c of cards.slice(1)){
 c.hidden=!!b.dataset.filter&&b.dataset.filter!==c.dataset.category
 if(c.hidden)c.querySelector('audio').pause()
 }
}
})()

;(()=>{
 const entry=document.querySelector('.tg-link')
 if(!entry||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 const seen=new Set()
 function track(kind){
  if(seen.has(kind))return
  seen.add(kind)
  const name='chat_card_'+kind,params={entry_source:'taigi_hub',transport_type:'beacon'}
  if(location.hostname==='slowrichnotes.com'){window.gtag?.('event',name,params)}
  else if(location.hostname==='127.0.0.1')console.debug(name,params.entry_source)
 }
 const observer=new IntersectionObserver(([item])=>{
  if(item.intersectionRatio>=.5&&document.visibilityState==='visible'){track('view');observer.disconnect()}
 },{threshold:.5})
 observer.observe(entry)
 document.addEventListener('visibilitychange',()=>{if(!seen.has('view')&&!document.hidden){observer.unobserve(entry);observer.observe(entry)}})
 entry.addEventListener('click',()=>{track('view');track('click')})
})()
