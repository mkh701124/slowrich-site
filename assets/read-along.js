(()=>{
const audio=new Audio()
let current
function reset(){if(current)current.textContent=current.dataset.label}
audio.onended=reset
for(const b of document.querySelectorAll('[data-voice]')){
 b.dataset.label=b.textContent
 b.onclick=async()=>{
 const stop=current===b&&!audio.paused
 audio.pause();reset()
 if(stop)return
 current=b
 const msg=b.closest('.readDemo').querySelector('[role=status]')
 msg.textContent=''
 audio.src=b.dataset.voice
 b.textContent='Ⅱ 暫停'
 try{await audio.play()}catch(e){if(current===b&&e.name!=='AbortError'){reset();msg.textContent='音檔暫時無法播放，請再試一次。'}}
 }
}
})()
