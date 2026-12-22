const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const imagePath=n=>'../pages/p-'+String(n).padStart(2,'0')+'.jpg';
const menu=$('#menu'), toggle=$('.menuBtn');
function setMenu(open){menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)}
toggle.onclick=()=>setMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const video=$('video');
function show(id){
 const d=document.getElementById(id);
 d.showModal();d.scrollTop=0;
 if(id==='film'){video.currentTime=0;video.play().catch(()=>{})}
 if(id==='order')update(1);
 if(id==='wish'){clearWishFeedback();refreshWishes()}
 if(id==='sharing'){$('#notice').textContent=''}
}
all('dialog').forEach(d=>{
 const close=document.createElement('button');
 close.className='close';close.setAttribute('aria-label','關閉');
 close.innerHTML='<svg><use href="#x"/></svg>';
 close.onclick=()=>d.close();d.prepend(close);
 d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 });
});
$('#film').onclose=()=>video.pause();
all('[data-dialog]').forEach(el=>el.onclick=()=>show(el.dataset.dialog));
function swipe(el,go){
 let start;
 el.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)go(dx<0?1:-1)
 },{passive:true})
}
let slide=0;
const hero=$('#heroImage'), thumbs=all('.thumb:not(.filmThumb)');
const covers=[hero.innerHTML,'<img class="lifestyle" src="bookshelf.jpg" alt="木書架上的《小雪球，滾呀滾！》"><span class="galleryLabel">AI 書籍示意圖</span>',...([9,15].map(n=>'<span class="spread galleryPair"><img src="'+imagePath(n)+'" alt="繪本第 '+n+' 頁"><img src="'+imagePath(n+1)+'" alt="繪本第 '+(n+1)+' 頁"></span>'))];
function selectSlide(n){
 slide=(n+thumbs.length)%thumbs.length;
 hero.innerHTML=covers[slide];
 thumbs.forEach((el,i)=>el.setAttribute('aria-pressed',slide===i));
 hero.setAttribute('aria-label','放大查看'+thumbs[slide].ariaLabel)
}
thumbs.forEach((btn,i)=>btn.onclick=()=>selectSlide(i));
all('[data-slide]').forEach(btn=>btn.onclick=()=>selectSlide(slide+Number(btn.dataset.slide)));
swipe($('#display'),dir=>selectSlide(slide+dir));
hero.onclick=()=>{
 if(slide>1)return read(slide===2?9:15);
 const img=hero.querySelector('img').cloneNode();img.className='';
 $('#zoom div').replaceChildren(img);$('#zoom p').textContent=slide?'AI 書籍示意圖':'平裝書封面示意';show('zoom')
};
const reader=$('#reader'),paper=$('#paper'),range=$('#range'),prev=$('#prev'),next=$('#nextPage');
const two=matchMedia('(min-width:760px), (orientation:landscape) and (min-width:540px)');
let first=1,last=1;
function paint(n){
 first=Math.max(1,Math.min(34,n));if(two.matches&&!(first%2))first--;
 last=first+Number(two.matches);
 const imgs=[];
 for(let i=first;i<=last;i++){
  const img=new Image();img.src=imagePath(i);img.alt='第 '+i+' 頁 '+(storyText[i]||'');img.draggable=false;imgs.push(img)
 }
 paper.replaceChildren(...imgs);range.value=n;
 $('#pageNo').textContent=(two.matches?first+'–'+last:first)+' / 34';
 prev.disabled=first===1;next.disabled=last===34;
}
function read(n){paint(n);show('reader')}
function turn(dir){if(dir>0&&last<34)paint(last+1);if(dir<0&&first>1)paint(first-1)}
all('[data-page]').forEach(el=>el.onclick=()=>read(+el.dataset.page));
range.oninput=()=>paint(+range.value);
two.onchange=()=>{if(reader.open)paint(+range.value)};
next.onclick=()=>turn(1);prev.onclick=()=>turn(-1);
swipe(paper,turn);
reader.onkeydown=e=>{
 if(e.target===range)return;
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}
};
function expand(full){
 reader.classList.toggle('full',full);
 $('#expand').textContent=full?'退出全螢幕':'全螢幕';
}
$('#expand').onclick=()=>expand(!reader.classList.contains('full'));
reader.onclose=()=>expand(false);
const minus=$('#minus'),plus=$('#plus');
let qty=1;
function update(n){
 qty=Math.max(1,Math.min(15,n));minus.disabled=qty===1;plus.disabled=qty===15;
 $('#qty').value=qty;$('#cost').textContent='NT$'+(299*qty).toLocaleString('zh-TW');
 $('#amount').textContent='NT$'+(299*qty+38).toLocaleString('zh-TW');
}
minus.onclick=()=>update(qty-1);plus.onclick=()=>update(qty+1);
const wishForm=$('#want'),method=$('#notifyMethod'),contact=$('#wishContact'),email=$('#wishEmail');
const wishResult=$('#result'),wishButton=$('#want button[type=submit]');
const offline=location.protocol==='file:', localPreview=offline||['localhost','127.0.0.1'].includes(location.hostname);
const wishConsent=$('#wishConsent'),wishKey=wishForm.dataset.magnet;
const leadEndpoint='https://script.google.com/macros/s/AKfycbwB7UFhmdmwZOc9ZqS7CGdIBhylgbV1Mu2mYtx38pzzSoidpmvUzRysoAcrYuEFK1Ue/exec';
const wishApi=localPreview?'http://127.0.0.1:8137/api/snowball-wishes':
 leadEndpoint+'?action=storybook_wish&magnet='+encodeURIComponent(wishKey);
let wishReady=localPreview;
const offlineWishes=new Set();
let wishRequest=0,submitting=false;
$('#wishMode').textContent=offline?'獨立預覽只計算本頁測試人數，重整後歸零，不會發送通知。':
 localPreview?'本機測試只記錄信箱摘要以計算人數，不會發送通知。請用測試資料。':
 '首次登記會寄出一封確認信，請留意收件匣。';
function displayWishes(count){
 for(const node of all('[data-wishes]')){
  if(count===null){node.textContent='暫時無法讀取許願人數';continue}
  const total=document.createElement('strong');
  total.textContent=count.toLocaleString('zh-TW');
  node.replaceChildren(localPreview?'測試 · 已有 ':'已有 ',total,' 人許願下一團');
 }
}
async function wishRequestCount(data){
 if(offline){
  if(data)offlineWishes.add(data.email);
  return offlineWishes.size;
 }
 if(data&&!wishReady)await wishRequestCount();
 const options=data?{method:'POST',headers:{'Content-Type':localPreview?'application/json':'text/plain;charset=utf-8'},
  body:JSON.stringify({...data,magnet:wishKey,consent:wishConsent.checked,consent_text_version:data.host?'wish-host-v1':'wish-v1'})}:{};
 const response=await fetch(wishApi,{...options,cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Error('wish service unavailable');
 const {count,preview,ok,api,magnet}=await response.json();
 if(!localPreview&&(!ok||api!=='storybook-wish-v1'||magnet!==wishKey))throw Error('unsupported lead service');
 if(!Number.isSafeInteger(count)||count<0||(localPreview&&preview!==true))throw Error('invalid wish response');
 wishReady=true;
 return count;
}
async function refreshWishes(){
 if(submitting)return;
 const request=++wishRequest;
 try{
  const count=await wishRequestCount();
  if(request===wishRequest)displayWishes(count);
 }catch{if(request===wishRequest)displayWishes(null)}
}
function clearWishFeedback(){
 wishResult.hidden=true;
 for(const field of [email,contact,wishConsent])field.removeAttribute('aria-invalid');
 $('#emailError').hidden=$('#contactError').hidden=$('#consentError').hidden=true;
}
function setContact(){
 const sms=method.value==='手機簡訊',viaEmail=method.value==='電子信箱';
 $('#otherContact').hidden=contact.disabled=viaEmail;
 contact.required=!viaEmail;
 $('#contactLabel').textContent=sms?'手機號碼':'LINE ID';
 contact.value='';
 contact.type=sms?'tel':'text';
 contact.placeholder=sms?'例如 0912-345-678':'例如 snowball_01';
 clearWishFeedback();
}
method.onchange=setContact;
wishForm.oninput=clearWishFeedback;
$('#wish').onclose=()=>{wishForm.reset();setContact()};
wishForm.noValidate=true;
function invalidWish(field,selector,message){
 $(selector).textContent=message;$(selector).hidden=false;
 field.setAttribute('aria-invalid','true');field.focus();
}
wishForm.onsubmit=async e=>{
 e.preventDefault();
 if(submitting)return;
 clearWishFeedback();
 const data=Object.fromEntries(new FormData(wishForm));
 data.email=email.value.trim().toLowerCase();
 if(!email.validity.valid||!/^[a-z0-9_][a-z0-9._%+'-]*@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(data.email))
  return invalidWish(email,'#emailError','請填寫完整的電子信箱，例如 reader@example.com。');
 if(!contact.disabled){
  data.contact=contact.value.trim();
  const sms=method.value==='手機簡訊';
  if(sms?!/^(?:09|\+8869)\d{8}$/.test(data.contact.replace(/[\s-]/g,'')):!/^[a-zA-Z0-9._-]+$/.test(data.contact))
   return invalidWish(contact,'#contactError',sms?'請填寫台灣手機號碼，例如 0912-345-678。':'請填寫 LINE ID，可使用英文字母、數字、句點、底線或連字號。');
 }
 if(!wishConsent.checked)return invalidWish(wishConsent,'#consentError','請先勾選同意，才能登記下一團通知。');
 submitting=true;++wishRequest;
 wishButton.disabled=true;wishButton.textContent='送出中…';
 try{
  const count=await wishRequestCount(data);
  displayWishes(count);
  wishResult.removeAttribute('data-error');
  wishResult.textContent=(localPreview?'測試完成！':'謝謝你的許願！')+'目前已有 '+count.toLocaleString('zh-TW')+' 人許願下一團。同一信箱只計一次。';
 }catch{
  wishResult.dataset.error='';
  wishResult.textContent='無法確認是否登記成功，請稍後用同一信箱再試一次。';
 }finally{
  submitting=false;wishButton.disabled=false;wishButton.textContent='送出許願';
  if($('#wish').open){wishResult.hidden=false;wishResult.scrollIntoView({block:'nearest'})}
 }
};
setContact();
if(localPreview)window.addEventListener('focus',refreshWishes);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshWishes()});
if(location.hash!=='#wish')refreshWishes();
function previewWish(){
 const id=location.hash.slice(1);
 if(!['wish','host'].includes(id))return;
 history.replaceState(null,'',location.pathname+location.search);
 if(!document.querySelector('dialog[open]'))show(id);
}
window.addEventListener('hashchange',previewWish);
previewWish();
const shopUrl=$('.shopLink').href;
const readUrl='https://slowrichnotes.com/family/storybooks/snowball/';
const closesAt=Date.parse($('#until').dateTime+'T00:00:00+08:00')+86400000;
function syncSale(){
 const ended=Date.now()>=closesAt;
 if(ended){
  all('.shopLink span').forEach(node=>node.textContent='查看賣場');
  $('#stockNote').textContent='本團已截止';
  $('#toGoal').textContent='';
  $('#lastTitle').textContent='本次首刷團購已截止';
  $('#shareCopy').textContent='《小雪球，滾呀滾！》首刷團購已截止，仍可免費閱讀完整繪本。';
  $('#poster').hidden=true;
 }
 const message=$('#shareCopy').textContent+'\n賣貨便 '+shopUrl+'\n免費閱讀 '+readUrl;
 $('#lineShare').href='https://line.me/R/share?text='+encodeURIComponent(message);
 $('#copy').onclick=()=>copy(message);
}
syncSale();
window.addEventListener('pageshow',syncSale);
document.addEventListener('visibilitychange',syncSale);
if(Date.now()<closesAt)setTimeout(syncSale,Math.min(2147483647,closesAt-Date.now()+100));
// Only the non-personal sales count comes from the hourly progress sheet.
const salesGoal=15;
const groupEndpoint=action=>leadEndpoint+'?action='+action;
function progressView(record,now){
 if(!record||record.ok!==true||record.store!=='GM2612221616960'||record.goal!==salesGoal||
    !Number.isInteger(record.sold)||record.sold<0||record.sold>salesGoal)return null;
 const stamp=Date.parse(record.checkedAt);
 if(!Number.isFinite(stamp)||stamp<Date.parse('2026-12-22T00:00:00+08:00')||stamp>now+60000)return null;
 const date=new Date(stamp+8*3600000).toISOString().slice(5,16).replace('-','/').replace('T',' ');
 const rest=salesGoal-record.sold,ended=now>=closesAt;
 return {sold:record.sold,
  title:'已揪 '+record.sold+' / '+salesGoal+' 本',
  text:ended?'本團已截止':rest?'揪團中':'已達成團目標',
  note:(ended?'':(rest?'還差 '+rest+' 本就成團 · ':'已達成團目標 · '))+(now-stamp>90*60000?'上次核對 ':'更新於 ')+date+(ended?'':' · 以賣場為準')};
}
let progressLoading=false,lastProgress=null,lastAttempt=0,progressRetried=false;
async function refreshSales(){
 if(progressLoading||document.hidden||Date.now()-lastAttempt<30000)return;
 progressLoading=true;lastAttempt=Date.now();
 const meter=$('#salesMeter');
 try{
  const resp=await fetch(groupEndpoint('snowball_progress'),{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(20000)});
  if(!resp.ok)throw Error();
  const record=await resp.json();
  if(!progressView(record,Date.now()))throw Error();
  lastProgress=record;
 }catch{
  if(!lastProgress&&!progressRetried){
   progressRetried=true;
   setTimeout(()=>{lastAttempt=0;refreshSales()},8000);
  }
 }
 finally{
  progressLoading=false;
  const view=progressView(lastProgress,Date.now());
  meter.hidden=!view;
  if(view)meter.value=view.sold;
  $('#soldCount').textContent=view?view.title:'成團目標 15 本';
  $('#toGoal').textContent=view?view.text:'';
  $('#stockNote').textContent=view?view.note:(Date.now()>=closesAt?'本團已截止':'暫無進度，請至賣貨便查看');
 }
}
refreshSales();
document.addEventListener('visibilitychange',refreshSales);
window.addEventListener('pageshow',refreshSales);
setInterval(refreshSales,5*60*1000);

const hostForm=$('#hostForm'),hostResult=$('#hostResult'),hostSend=$('#hostForm button[type=submit]');
if(localPreview)$('#hostNote').textContent='本機預覽，請用測試資料。資料不會送出或儲存。';
let sendingHost=false;
function hostFeedback(message,failed){
 hostResult.textContent=message;
 hostResult.toggleAttribute('data-error',failed);
 hostResult.hidden=false;
 hostResult.scrollIntoView({block:'nearest'});
}
hostForm.oninput=()=>{hostResult.hidden=true};
$('#host').onclose=()=>{if(!sendingHost){hostForm.reset();hostResult.hidden=true}};
hostForm.onsubmit=async e=>{
 e.preventDefault();
 if(sendingHost)return;
 const data=Object.fromEntries(new FormData(hostForm));
 data.name=data.name.trim();data.email=data.email.trim().toLowerCase();data.line=data.line.trim();
 data.magnet='snowball_host';data.consent=hostForm.elements.consent.checked;data.consent_text_version='host-v1';
 if(!data.name||/^[=+@-]|[\u0000-\u001f]/.test(data.name))return hostFeedback('請填寫姓名或暱稱。',true);
 if(!/^[a-z0-9_][a-z0-9._%+'-]*@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(data.email))return hostFeedback('請填寫完整的電子信箱。',true);
 if(!/^[a-zA-Z0-9._-]{0,64}$/.test(data.line))return hostFeedback('請確認 LINE ID，或先留空。',true);
 if(!data.consent||data.website)return;
 sendingHost=true;hostSend.disabled=true;hostSend.textContent='送出中…';
 try{
  if(!localPreview){
   const resp=await fetch(groupEndpoint('snowball_host'),{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)});
   if(!resp.ok)throw Error();
   const result=await resp.json();
   if(result.ok!==true||result.api!=='snowball-host-v1')throw Error();
  }
  hostForm.reset();
  hostFeedback(localPreview?'測試完成，未送出合作登記。':'已收到合作登記！我們會透過你留下的方式聯絡你。',false);
 }catch{hostFeedback('無法確認是否送出，請用同一信箱重試，或來信 slowrichnotes@gmail.com。',true)}
 finally{sendingHost=false;hostSend.disabled=false;hostSend.textContent='送出合作登記';if(!$('#host').open){hostForm.reset();hostResult.hidden=true}}
};

async function copy(text){
 try{await navigator.clipboard.writeText(text);$('#notice').textContent='已複製，可以貼給朋友了。'}
 catch{$('#notice').textContent='請長按複製 '+text}
}
$('#copyUrl').onclick=()=>copy(shopUrl);
// QR matrix encodes the official listing. Skip it if the campaign URL changes.
const qrUrl='https://myship.7-11.com.tw/general/detail/GM2612221616960';
const qrRows=[
 "111111101101011001100100001111111",
 "100000100010000010001100101000001",
 "101110101111110101001111101011101",
 "101110100101100001001101101011101",
 "101110100110100100001100101011101",
 "100000101100111101100000101000001",
 "111111101010101010101010101111111",
 "000000000111100110111000100000000",
 "101000110011100010011010100100101",
 "010001001011010110011001101001001",
 "011000101100100100011001111001101",
 "110111001101110110011000010111010",
 "100100100111110100100010101100011",
 "100010011001110001110110101101111",
 "110101101110111101010001000111101",
 "000010000011000000100001111100000",
 "001100110100001110111011101101010",
 "010000000110111111010011101001001",
 "011110101010111101110111010101101",
 "101101011011100110100011010011001",
 "101010110100100010110011101000011",
 "001000000100100011110010101101101",
 "110001111011001010011001000010001",
 "001011010110101110010011110101010",
 "111010100001011010010010111111010",
 "000000001001101100110001100010011",
 "111111101011011100010010101011101",
 "100000100001100110000001100011010",
 "101110100010101110110011111110001",
 "101110100011100000110111010111011",
 "101110101010111111011101000111111",
 "100000100000100000010010111111000",
 "111111101101001100010011111111001"
];
$('#poster').onclick=async()=>{
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
 const c=canvas.getContext('2d');c.fillStyle='#fcf7e9';c.fillRect(0,0,1080,1920);
 const bg=new Image();bg.src='winter.jpg';await bg.decode();c.drawImage(bg,0,1560,1080,360);
 const label=(s,y,sz,color='#174f40')=>{c.fillStyle=color;c.textAlign='center';c.font='bold '+sz+'px "PingFang TC",sans-serif';c.fillText(s,540,y,950)};
 label('慢慢變有錢  ·  親子理財繪本',210,42);
 label('揪你一起滾雪球！',373,94);
 c.save();c.translate(540,855);c.rotate(-.069);c.shadowColor='#6741213b';c.shadowBlur=50;c.shadowOffsetY=25;c.drawImage(thumbs[0].querySelector('img'),-367,-367,734,734);c.restore();
 label('3–5 歲親子共讀  ·  累積與複利',1335,43);
 if(shopUrl===qrUrl){
  const unit=7;
  c.fillStyle='#fff';c.fillRect(136,1400,287,287);
  c.fillStyle='#133e30';
  qrRows.forEach((row,i)=>[...row].forEach((dot,j)=>{
   if(dot==='1')c.fillRect(164+j*unit,1428+i*unit,unit,unit)
  }));
  c.save();c.translate(144,0);
  label('首刷團購 NT$299',1495,61,'#a64022');
  label('掃碼前往賣貨便',1572,42);
  label('12/28 截止 · 滿 15 本提前結單',1641,32);
  c.restore();
 }else{
  label('首刷團購 NT$299',1510,78,'#a64022');
 label('12/28 截止 · 滿 15 本提前結單',1618,40);
 }
 label(shopUrl.replace('https://',''),1755,32);
 const a=document.createElement('a');a.href=canvas.toDataURL('image/jpeg',.94);a.download='snowball-myship.jpg';a.click()
};
const storyText=["","慢慢的理財繪本 01 小雪球，滾呀滾！ 這本書的小主人","慢慢的理財繪本 01 給總愛問「再一次，好不好？」的你。 慢慢變有錢 親子共讀系列 圖文以 AI 輔助創作 slowrichnotes.com","小雪球， 滾呀滾！","慢慢捏了一顆小雪球。","哈啾！ 慢慢揉揉鼻子。","「你也冷嗎？ 這頂帽子，給你戴。」","噗！ 小雪球呢？","「好黑喔……」 慢慢掀起帽沿。","「我想戴帽子， 也想看見你。」","「滾一滾，長大一點點！」 小雪球滾了一圈。","呼—— 雪全飛走了！","慢慢捏了捏另一邊的雪。 「這裡的雪，黏黏的。」","啪！ 一朵小雪花黏上來了。","滾一圈，黏一點。","咦？有藍點的小雪花， 也牽住了一朵小雪花！","「再戴戴看！」 噗！","「慢慢，我看見你的……」 「鞋子！」","「我還想看見你的臉呀！」 小雪球望了望山坡。","哪一條路， 可以滾得久一點呢？","滾一圈，黏一點。","新來的雪花，也伸出手， 拉住了更多小雪花。","再滾一圈——","小雪球越滾越大，紅毛帽在空中晃呀晃。","噗！ 「鞋子、膝蓋……」 「慢慢，我看見你在笑了！」","紅毛帽剛好戴在小雪球頭上，露出了一張笑臉。","「換我戴戴看！」","噗！ 「好黑喔！」","藍點點，你在哪裡？","找到有藍點的小雪花了嗎？ 用手指頭，沿著它的手走走看。 它牽住了誰？ 新朋友又牽住了誰？","親子遊戲 ｜ 雪花牽朋友 換你來滾雪球！ 拿一張紙，和孩子一起畫一朵雪花。 第一圈，讓它牽一個新朋友。 給新朋友點一個藍點。 再滾一圈，讓每一朵雪花都牽一個新朋友。 請孩子指出來，哪一朵是藍點帶來的？ 再想想，如果每次都把新雪拍掉呢？","給大人的一頁 ｜ 雪球與複利 多出來的那一點 巴菲特談複利時，曾借用蒙格的雪球比喻。 要有黏得住的雪，也要有夠長的坡。 把第一顆雪球想成存下來的錢，黏上去的雪 就像利息。把利息留下來，下一次算利息時， 連上次的利息也能一起算進去。這就是複利。 和孩子再翻到藍點雪花牽手的那一頁。 問問孩子「是誰把黃點牽過來的呀？」 遊戲用來示範累積。實際投資報酬會變動，也可能虧損。 延伸閱讀 波克夏 2003 年股東會 Investor.gov 複利解說","","滾一圈，黏一點。 下一圈，會牽到誰呢？ 慢慢變有錢 slowrichnotes.com"];
