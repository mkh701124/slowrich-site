(()=>{
 const $=id=>document.getElementById(id), cards=[...document.querySelectorAll('a[data-id][data-topic]')]
 const audio=new Audio(), historyCards=[]
 let bag=[],current
 function stop(){audio.pause();audio.removeAttribute('src');audio.load()}
 function show(card,previous=false){
 stop()
 if(current&&!previous)historyCards.push(current)
 current=card
 bag=bag.filter(c=>c!==card)
 const d=card.dataset
 $('scene').src=d.scene
 $('scene').alt=d.alt
 $('topic').textContent=d.icon+'　'+d.topic+'　·　'+d.id+' / 30'
 $('question').textContent=card.textContent
 $('follow').textContent='接著問　'+d.ask
 $('msg').textContent=''
 $('prev').disabled=!historyCards.length
 $('reading').open=false
 $('reading').hidden=!d.tw
 $('reading').querySelector('strong').textContent=d.tw
 $('reading').querySelector('p').textContent=d.roman
 $('notice').textContent=d.normal?'':d.tw?'試配中 · 可先展開台文與台羅':'台語配音準備中'
 for(const rate of ['normal','slow']){
 $(rate).disabled=!d[rate]
 $(rate).onclick=async()=>{
 if(!audio.paused&&audio.getAttribute('src')===d[rate]){audio.pause();return}
 audio.src=d[rate]
 try{await audio.play()}catch(e){if(e.name!=='AbortError')$('notice').textContent='暫時無法播放，請再試一次'}
 }}
 history.replaceState(null,'','?card='+d.id)
 }
 const face=document.createElement('div')
 const scene=$('scene'), caption=scene.nextElementSibling
 scene.before(face)
 face.append(scene,caption)
 let flipping=false
 async function draw(){
 if(!bag.length)bag=cards.slice()
 const choices=bag.length>1?bag.filter(c=>c!==current):bag
 const next=choices[Math.floor(Math.random()*choices.length)]
 if(!current||!face.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return show(next)
 if(flipping)return
 flipping=true
 const prior=current
 stop()
 try{
  const preload=new Image()
  preload.src=next.dataset.scene
  if(preload.decode)await Promise.race([preload.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,300))])
  if(current!==prior)return
  const pose=angle=>({transform:'perspective(1100px) rotateY('+angle+'deg) scale('+(angle?0.96:1)+')',opacity:angle?0:1})
  await face.animate([pose(0),pose(-88)],{duration:155,easing:'ease-in'}).finished
  if(current!==prior)return
  show(next)
  await face.animate([pose(88),pose(0)],{duration:245,easing:'ease-out'}).finished
 }finally{flipping=false}
 }
 for(const c of cards)c.onclick=e=>{e.preventDefault();show(c);$('deck').scrollIntoView({block:'center'})}
 $('pick').onclick=draw
 $('prev').onclick=()=>show(historyCards.pop(),true)
 $('share').onclick=async()=>{
 const url=location.href
 try{if(navigator.share)await navigator.share({title:document.title,text:current.textContent,url})
 else{await navigator.clipboard.writeText(url);$('msg').textContent='已複製這張卡的連結'}}
 catch(e){if(e.name!=='AbortError')$('msg').textContent=url}
 }
 function labels(){for(const k of ['normal','slow'])$(k).textContent=!audio.paused&&audio.getAttribute('src')===current?.dataset[k]?'Ⅱ 暫停':k==='normal'?'▶ 聽台語':'慢慢聽'}
 audio.onplay=audio.onpause=labels
 bag=cards.slice()
 const chosen=cards.find(c=>c.dataset.id===new URLSearchParams(location.search).get('card'))
 if(chosen)show(chosen);else draw()
})()
