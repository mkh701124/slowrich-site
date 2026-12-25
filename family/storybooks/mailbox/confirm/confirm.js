(()=>{
const endpoint='https://script.google.com/macros/s/AKfycbwHVKVODXHXjgrYdcsQsr8yJPJeL3dh6SYfgOMLyd78RKl45sexzc8AQf__S4pj75YGSA/exec'
const dev=['localhost','127.0.0.1'].includes(location.hostname)
const params=new URLSearchParams(location.search)
const action=params.get('action')==='stop'?'stop':'confirm'
const token=(params.get('token')||params.get('key')||'').trim()
const preview=dev?(params.get('preview')||''):''
const title=document.getElementById('confirm-title')
const lead=document.getElementById('confirm-lead')
const status=document.getElementById('confirm-status')
const gift=document.getElementById('confirm-gift')
const next=document.getElementById('confirm-next')
const previewNote=document.getElementById('preview-note')
if(dev)previewNote.hidden=false
if(action==='stop'){
 document.title='退訂慢慢的新書信箱｜慢慢變有錢'
 title.textContent='慢慢正在處理退訂…'
 lead.textContent='請稍等一下，完成後就不會再收到新繪本通知。'
}

const copy={
 confirm:{
  loading:{title:'慢慢正在確認這封信…',lead:'請稍等一下，確認完成後就可以領取紀念明信片。',status:'正在讀取確認連結。'},
  missing:{title:'這封確認信少了連結資料',lead:'請重新打開確認信裡的「確認信箱，領取明信片」按鈕。',status:'如果還是不行，請回到繪本圖書館重新申請，慢慢會再寄一封信。'},
  confirmed:{title:'已確認！謝謝你，願意陪孩子慢慢長大。',lead:'下一本故事完成時，慢慢會寫信給你。這張紀念明信片可以下載保存。',status:'之後若不想再收到通知，每封信最下方都可以退訂。'},
  already:{title:'這個信箱先前已經確認過了',lead:'不用再確認一次。紀念明信片還在下面，可以再下載保存。',status:'新繪本上架時，慢慢仍會寫信給你。'},
  expired:{title:'確認連結已超過 24 小時',lead:'這封信的確認時間過了。請回到繪本圖書館重新填寫 Email。',status:'慢慢會再寄一封新的確認信，請在 24 小時內打開。'},
  invalid:{title:'這個確認連結無法使用',lead:'連結可能不完整、已失效，或申請資料已被清除。',status:'請回到繪本圖書館重新申請。若你已經確認過，就不用再填一次。'},
  network:{title:'目前無法完成確認',lead:'網路不穩，或確認服務暫時沒有回應。',status:'請稍後重新整理這一頁。確認信裡的連結還在，不必急著重填 Email。'}
 },
 stop:{
  loading:{title:'慢慢正在處理退訂…',lead:'請稍等一下，完成後就不會再收到新繪本通知。',status:'正在讀取退訂連結。'},
  missing:{title:'這封退訂信少了連結資料',lead:'請重新打開通知信最下方的「取消訂閱」。',status:'也可以來信 slowrichnotes@gmail.com，請慢慢協助停寄。'},
  stopped:{title:'已停止新書通知',lead:'之後不會再寄新繪本通知。繪本仍可免費閱讀與下載。',status:'若之後想再收到新書信，可以回到圖書館重新申請。'},
  already_stopped:{title:'這個信箱先前已經退訂了',lead:'新繪本通知已經停止。繪本仍可免費閱讀與下載。',status:'若之後想再收到新書信，可以回到圖書館重新申請。'},
  invalid:{title:'這個退訂連結無法使用',lead:'連結可能不完整或已失效。',status:'請來信 slowrichnotes@gmail.com，並附上要停寄的 Email，慢慢會協助處理。'},
  network:{title:'目前無法完成退訂',lead:'網路不穩，或退訂服務暫時沒有回應。',status:'請稍後重新整理這一頁。也可以來信 slowrichnotes@gmail.com 請慢慢停寄。'}
 }
}

function show(state){
 const text=copy[action][state]||copy[action].invalid
 title.textContent=text.title
 lead.textContent=text.lead
 status.textContent=text.status
 gift.hidden=!(action==='confirm'&&(state==='confirmed'||state==='already'))
}

function mock(name){
 if(name==='ok')return {ok:true,status:action==='stop'?'stopped':'confirmed',gift:action!=='stop',message:''}
 if(name==='already')return {ok:true,status:action==='stop'?'already_stopped':'already',gift:action!=='stop',message:''}
 if(name==='expired')return {ok:false,status:'expired',message:''}
 if(name==='invalid')return {ok:false,status:'invalid',message:''}
 if(name==='missing')return null
 throw Error('network')
}

function stateOf(result){
 const s=result&&result.status
 if(action==='stop'){
  if(s==='stopped'||s==='already_stopped')return s
  return 'invalid'
 }
 if(s==='confirmed'||s==='already'||s==='expired')return s
 if(result&&result.gift)return 'confirmed'
 return 'invalid'
}

async function run(){
 if(preview==='loading'){show('loading');return}
 if(!preview&&!token){show('missing');return}
 if(preview==='missing'){show('missing');return}
 show('loading')
 try{
  let result
  if(preview){
   await new Promise(r=>setTimeout(r,preview==='ok'?700:250))
   result=mock(preview)
  }else{
   const api=dev?location.origin+'/mailbox-api':endpoint
   const url=api+'?action='+encodeURIComponent(action)+'&format=json&token='+encodeURIComponent(token)
   const r=await fetch(url,{credentials:'omit',cache:'no-store',redirect:'follow',signal:AbortSignal.timeout(15000)})
   if(!r.ok)throw Error('http')
   result=await r.json()
  }
  show(stateOf(result))
 }catch{
  show('network')
 }
}
run()
})()
