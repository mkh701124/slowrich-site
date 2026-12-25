(async()=>{
const base=new URL('.',document.currentScript.src)
const dev=['localhost','127.0.0.1'].includes(location.hostname)
const endpoint='https://script.google.com/macros/s/AKfycbwHVKVODXHXjgrYdcsQsr8yJPJeL3dh6SYfgOMLyd78RKl45sexzc8AQf__S4pj75YGSA/exec'
const api=dev?location.origin:endpoint
const host=document.querySelector('[data-mailbox]')
if(!host||!api)return
try{const health=await fetch(api+(dev?'/health':'?action=health'),{signal:AbortSignal.timeout(12000)});if(!health.ok||!(await health.json()).ok)return}catch{return}
host.innerHTML=`<div class="mb-frame"><img loading="lazy" src="${base}story.jpg" alt="慢慢和小雪球把一封信投入郵筒"><div class="mb-body">
<div class="mb-tag">✉　慢慢的新書信箱</div>${dev?'<small>本機預覽・僅限測試資料，不會寄出郵件</small>':''}
<h2>下一本故事，<br>也想和你一起讀。</h2>
<p>每當新繪本上架，慢慢就寄一封信給你。確認信箱後，還能收到一張紀念明信片。</p>
<form><label>爸爸媽媽的 Email<input type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"></label>
<button type="submit">有新繪本時通知我　→</button>
<small>免費，只寄確認信與新繪本通知，隨時可退訂。<a href="/privacy/">隱私說明</a></small></form>
<div role="status"></div><div class="mb-links" hidden><button type="button">重新寄送</button>　<button type="button">修改 Email</button></div>
</div></div>`
const form=host.querySelector('form'),input=form.querySelector('input'),submit=form.querySelector('button'),msg=host.querySelector('[role=status]'),links=host.querySelector('.mb-links')
const [retry,edit]=links.children
let busy=false
async function send(){
 if(busy||!form.reportValidity())return
 busy=submit.disabled=retry.disabled=edit.disabled=true
 msg.textContent='慢慢正在裝信封…'
 try{
 const r=await fetch(dev?api+'/subscribe':api,{method:'POST',headers:{'Content-Type':dev?'application/json':'text/plain;charset=UTF-8'},body:JSON.stringify({email:input.value.trim(),source:host.dataset.mailbox,consent:'books-v1'}),signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error(r.status)
 const result=await r.json();if(!result.ok)throw Error(result.error||503)
 form.hidden=true;links.hidden=false
 if(!dev)window.srTrack?.('book_notice_request',{link_location:host.dataset.mailbox})
 msg.innerHTML='<b>✉　到信箱找找慢慢吧！</b><p>第一次加入，請在 24 小時內打開確認信。若已訂閱，就不用再確認。沒看到信？請看看垃圾郵件，稍等一分鐘再試。</p>'
 if(dev&&r.headers.get('X-Preview'))msg.innerHTML+='<a href="/inbox">本機模擬信箱（沒有實際寄出） →</a>'
 }catch(e){msg.textContent=e.message==='429'?'剛剛已經試過了，請稍等一分鐘再試。':e.message==='400'?'請確認 Email 格式。':'目前無法確認寄送結果，請稍後再試。'}
 finally{busy=submit.disabled=retry.disabled=edit.disabled=false}
}
form.onsubmit=e=>{e.preventDefault();send()}
retry.onclick=send
edit.onclick=()=>{form.hidden=false;links.hidden=true;msg.textContent='';input.focus()}
const zone=document.querySelector('.read-zone')
if(zone){
 const note=document.createElement('a')
 note.href='#new-books';note.className='mb-jump';note.textContent='讀完了！希望下一本也一起讀？　✉ 收到新書通知'
 zone.after(note)
 const n=zone.querySelector('.next'),sync=()=>note.hidden=!n.disabled
 new MutationObserver(sync).observe(n,{attributes:true,attributeFilter:['disabled']});sync()
 document.querySelectorAll('.book-download [download]').forEach(a=>a.addEventListener('click',()=>{
 if(document.querySelector('.mb-pdf'))return
 const link=note.cloneNode();link.hidden=false;link.classList.add('mb-pdf');link.textContent='喜歡這本繪本嗎？有新書時，讓慢慢寫信給你 →'
 a.closest('.book-actions').append(link)
 }))
}
})()
