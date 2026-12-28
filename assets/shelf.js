(()=>{
const cards=[...document.querySelectorAll('.shelfCard')]
const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
let active
for(const c of cards){
 const el=q=>c.querySelector(q),a=el('audio'),play=el('.shelfPlay'),bar=el('.shelfProgress'),seek=el('input'),mark=el('.shelfPic span'),key='taigi-heard-'+c.dataset.date
 const limit=()=>Number(a.src.split('#t=0,')[1])||a.duration
 try{mark.hidden=!localStorage.getItem(key)}catch{}
 const buttons=[play,el('.cnPlay'),el('.nightPlay')].filter(Boolean)
 const sources=[a.src,a.dataset.cn,a.dataset.night]
 const titles=['聽台語','聽國語','台語睡前版']
 let choice=0,version=0
 function labels(prefix){
  buttons.forEach((button,i)=>{
   const on=i===choice
   button.textContent=(on&&prefix?prefix:i===2?'☾ ':'▶ ')+titles[i]
   button.setAttribute('aria-pressed',String(on&&!a.paused))
  })
 }
 function finish(){
  a.pause();a.currentTime=0;bar.hidden=true;labels()
  mark.hidden=false;try{localStorage.setItem(key,'1')}catch{}
 }
 function update(){
  const end=limit()
  if(!Number.isFinite(end))return
  if(el('em'))el('em').textContent=fmt(end)
  if(a.currentTime>=end-.05&&a.currentTime>0){finish();return}
  seek.value=a.currentTime/end*100
  el('output').textContent=fmt(a.currentTime)+' / '+fmt(end)
 }
 a.ontimeupdate=a.onloadedmetadata=update
 a.onended=finish
 seek.oninput=()=>{if(Number.isFinite(limit()))a.currentTime=limit()*seek.value/100}
 a.onpause=()=>{if(a.paused)labels()}
 a.onplaying=()=>{labels('Ⅱ ');update()}
 buttons.forEach((button,i)=>button.onclick=async()=>{
  const request=++version
  if(i===choice&&!a.paused){a.pause();return}
  if(active&&active!==c){active.querySelector('audio').pause();active.querySelector('.shelfProgress').hidden=true}
  if(i!==choice){a.pause();choice=i;a.src=sources[i];seek.value=0;el('output').textContent='';el('em').textContent=''}
  active=c;bar.hidden=false;labels('… ')
  try{await a.play()}catch(e){if(request===version&&e.name!=='AbortError'){labels();button.textContent='重試'+titles[i];bar.hidden=true}}
 })
 el('.shelfPic').onclick=()=>play.click()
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
