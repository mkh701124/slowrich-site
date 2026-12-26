// 慢慢的新書信箱。獨立 Web App，以擁有者身分執行。管理函式僅供編輯器使用。
const OWNER='slowrichnotes@gmail.com', SITE='https://slowrichnotes.com/family/storybooks/', NAME='慢慢的新書信箱'
const CONFIRM_PAGE='https://slowrichnotes.com/family/storybooks/mailbox/confirm/'
const HEAD=[
 ['新書訂閱','家長信箱 狀態 來源頁面 同意版本 申請時間 確認時間 退訂時間 確認碼摘要 退訂碼 申請次數 計數起點'],
 ['發送紀錄','書籍代號 家長信箱 狀態 處理時間'],
 ['新書排程','書籍代號 書名 狀態 核准時間']]
const BOOK={slug:'three-pockets',title:'慢慢的三個口袋',intro:'一枚金幣想買風車，一枚想存起來，還有一枚想和好朋友分享。可是，慢慢只有一個口袋。你猜，她會怎麼辦？',question:'如果你有三個口袋，你想幫它們取什麼名字？'}
function owner_(){
 if(Session.getEffectiveUser().getEmail().toLowerCase()!==OWNER)throw Error('請使用原寄件帳號')
 return PropertiesService.getScriptProperties()
}
function lock_(fn){
 const l=LockService.getScriptLock()
 l.waitLock(10000)
 try{return fn()}finally{try{SpreadsheetApp.flush()}finally{l.releaseLock()}}
}
function setupMailbox_(){
 lock_(()=>{
  const p=owner_()
  const id=p.getProperty('BOOKS_SHEET')
  const ss=id?SpreadsheetApp.openById(id):SpreadsheetApp.create(NAME)
  if(!id)p.setProperty('BOOKS_SHEET',ss.getId())
  ss.setSpreadsheetTimeZone('Asia/Taipei')
  HEAD.forEach(([tab,labels],i)=>{
   const s=ss.getSheetByName(tab)||(i===0?ss.getSheets()[0].setName(tab):ss.insertSheet(tab))
   const h=labels.split(' '),r=s.getRange(1,1,1,h.length)
   if(s.getLastRow()&&r.getValues()[0].join(' ')!==labels)throw Error('欄位有變動，停止設定')
   r.setValues([h]).setBackground('#dcefe2').setFontColor('#174f40').setFontWeight('bold').setHorizontalAlignment('center')
   s.setFrozenRows(1);s.setRowHeight(1,36);s.setTabColor('#23543d')
   h.forEach((x,j)=>{
    s.setColumnWidth(j+1,x.includes('信箱')?265:x.includes('時間')||x==='計數起點'?175:135)
    if(x.includes('時間')||x==='計數起點')s.getRange(2,j+1,s.getMaxRows()-1).setNumberFormat('yyyy-mm-dd hh:mm:ss')
   })
   if(!i)s.hideColumns(8,4)
   if(!s.getFilter())s.getRange(1,1,s.getMaxRows(),h.length).createFilter()
  })
  SpreadsheetApp.flush()
  sheets_()
  console.log(ss.getUrl())
 })
}
function sheets_(){
 const ss=SpreadsheetApp.openById(owner_().getProperty('BOOKS_SHEET'))
 return HEAD.map(([tab,h])=>{
  const s=ss.getSheetByName(tab)
  if(!s||s.getRange(1,1,1,h.split(' ').length).getValues()[0].join(' ')!==h)throw Error('請檢查名單欄位')
  return s
 })
}
function rows_(s){return s.getDataRange().getValues().slice(1)}
function write_(s,i,row){s.getRange(i+2,1,1,row.length).setValues([row]);SpreadsheetApp.flush()}
function digest_(x){return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,x,Utilities.Charset.UTF_8))}
function code_(){return Utilities.getUuid()+Utilities.getUuid()}
function send_(to,kind,token){
 owner_()
 const base=owner_().getProperty('WEB_URL')||ScriptApp.getService().getUrl()
 if(kind!=='test'&&(!base||!base.startsWith('https://script.google.com/macros/s/')||!base.endsWith('/exec')))throw Error('尚未部署')
 const confirm=kind==='confirm',test=kind==='test'
 const title=confirm?'下一本故事，也想和你一起讀。':'《'+BOOK.title+'》'
 const lines=confirm?['你好，我是慢慢。','謝謝你，願意陪孩子慢慢長大。以後有新繪本，我就寫信邀你們一起來讀。','請在 24 小時內確認信箱，領取紀念明信片。']:['嗨，我是慢慢。',BOOK.intro,'讀完以後，可以問問孩子',BOOK.question]
 const link=confirm?CONFIRM_PAGE+'?token='+token:SITE+BOOK.slug+'/'
 const label=confirm?'確認信箱，領取明信片':'和孩子一起讀新繪本'
 const stop=CONFIRM_PAGE+'?action=stop&token='+token
 const footer=confirm?'如果你沒有提出申請，忽略這封信即可。':test?'站主預覽，未寄給讀者。':'你曾訂閱新繪本通知。'
 const src=SITE+(confirm?'mailbox/story.jpg':BOOK.slug+'/pages/p-01.jpg')
 const html='<div style="background:#f4eddd;padding:16px;font:17px/1.8 sans-serif;color:#204637"><div style="text-align:center;max-width:540px;margin:auto;background:#fffaf0;padding:18px;border-radius:20px"><b style="color:#90432b">✉　'+NAME+'</b><p><img style="width:100%;max-width:'+(confirm?520:320)+'px" alt="'+title+'" src="'+src+'"></p><h2>'+title+'</h2><div style="text-align:left"><p>'+lines.join('</p><p>')+'</p></div><table role="presentation" align="center"><tr><td bgcolor="#21563f" style="border-radius:32px"><a href="'+link+'" style="display:inline-block;padding:14px 24px;color:#ffffff;text-decoration:none;font-weight:bold"><span style="color:#ffffff">'+label+'</span></a></td></tr></table>'+(confirm?'<p style="font-size:14px">按鈕無法點選時，請點這個連結或複製到瀏覽器：<br><a href="'+link+'" style="color:#21563f;text-decoration:underline;word-break:break-all">'+link+'</a></p>':'')+'<p style="font-size:14px">'+footer+(confirm||test?'':' <a href="'+stop+'">取消訂閱</a>')+'</p></div></div>'
 MailApp.sendEmail({to,name:NAME,replyTo:OWNER,subject:confirm?'慢慢有一封信，想寄給你':(test?'[測試] ':'')+'慢慢有新故事了！'+title,body:[title,...lines,label,link,footer,confirm||test?'':'取消訂閱 '+stop].join('\n\n'),htmlBody:html})
}
function json_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function doPost(e){
 try{
  if(!e.postData||e.postData.contents.length>800)return json_({error:400})
  const d=JSON.parse(e.postData.contents),email=String(d.email||'').trim().toLowerCase()
  if(!/^[a-z0-9][_a-z0-9.+-]*@[a-z0-9-]+(?:[.][a-z0-9-]+)+$/.test(email)||email.length>254||d.consent!=='books-v1'||typeof d.source!=='string'||!(/^[a-z][a-z0-9-]{0,49}$/).test(d.source))return json_({error:400})
  return json_(lock_(()=>subscribe_(email,d.source)))
 }catch(err){return json_({error:503})}
}
function subscribe_(email,source){
 const mode=owner_().getProperty('ACCEPTING')
 if(mode!=='yes' && !(mode==='pilot' && email===OWNER))return {error:503}
 const s=sheets_()[0],rows=rows_(s),i=rows.findIndex(r=>r[0]===email),r=rows[i]||[]
 if(r[1]==='已確認'||r[1]==='停寄')return {ok:true}
 const now=new Date(),within=now-r[10]<3600000,count=within?Number(r[9]):0
 if(now-r[4]<60000||count>=3)return {error:429}
 if(MailApp.getRemainingDailyQuota()<=10)return {error:503}
 const token=code_()
 const record=[email,'待確認',source,'books-v1',now,'',r[6]||'',digest_(token),'',count+1,within?r[10]:now]
 write_(s,i<0?rows.length:i,record)
 send_(email,'confirm',token)
 return {ok:true}
}
function tokenOf_(e){
 const p=e&&e.parameter||{}
 return String(p.token||p.key||'')
}
function wantsJson_(e){
 const p=e&&e.parameter||{}
 return p.format==='json'||p.json==='1'
}
function doGet(e){
 const p=e&&e.parameter||{}
 const action=p.action|| (wantsJson_(e)?'confirm':'')
 const key=tokenOf_(e)
 if(action==='health')return json_({ok:owner_().getProperty('ACCEPTING')==='yes'})
 if(wantsJson_(e)){
  if(!['confirm','stop'].includes(action))return json_({ok:false,status:'invalid',message:'連結無效。需要時請重新申請。'})
  return json_(applyChoice(action,key))
 }
 if(!['confirm','stop'].includes(action)||!/^[a-f0-9-]{72}$/.test(key||''))return HtmlService.createHtmlOutput('連結無效')
 const label=action==='confirm'?'確認收信，領取明信片':'停止新書通知'
 return HtmlService.createHtmlOutput(`<base target="_top"><meta name="referrer" content="no-referrer"><style>body{background:#fff7e6;font:18px/1.8 sans-serif;color:#21563f;text-align:center;margin:28px auto;max-width:480px}img{width:90%;border-radius:20px}button,a{font:inherit;padding:12px 20px;background:#21563f;color:white;border:0;border-radius:28px}</style><h2>${NAME}</h2><img src="${SITE}mailbox/story.jpg" alt="慢慢寄信"><p id="msg">只寄新繪本通知，隨時可以退訂。</p><button id="apply">${label}</button><div id="gift" hidden><img src="${SITE}mailbox/postcard.jpg" alt="謝謝你，願意陪孩子慢慢長大。"><p><a href="${SITE}mailbox/postcard.jpg" target="_blank">打開明信片，長按儲存</a></p></div><script>
 const btn=document.getElementById('apply'),note=document.getElementById('msg')
 btn.onclick=()=>{btn.disabled=true;google.script.run.withFailureHandler(()=>{note.textContent='請稍後重試';btn.disabled=false}).withSuccessHandler(result=>{btn.hidden=true;note.textContent=result.message;document.getElementById('gift').hidden=!result.gift}).applyChoice('${action}','${key}')}
 </script>`).addMetaTag('viewport','width=device-width, initial-scale=1').setTitle(NAME)
}
function applyChoice(action,key){
 const invalid={ok:false,status:'invalid',message:'連結已失效或已使用。需要時請重新申請。'}
 if(!['stop','confirm'].includes(action)||typeof key!=='string'||!/^[a-f0-9-]{72}$/.test(key))return invalid
 return lock_(()=>{
  const s=sheets_()[0],rows=rows_(s),stop=action==='stop',value=stop?key:digest_(key)
  const i=rows.findIndex(r=>r[stop?8:7]===value),r=rows[i]
  if(!r)return invalid
  if(stop){
   if(r[1]==='已退訂')return {ok:true,status:'already_stopped',message:'這個信箱先前已經退訂了。仍然可以免費閱讀。'}
   if(r[1]==='已確認'||r[1]==='待確認'){
    r[1]='已退訂';r[6]=new Date();write_(s,i,r)
    return {ok:true,status:'stopped',message:'已停止新書通知，仍然可以免費閱讀。'}
   }
   return invalid
  }
  if(r[1]==='已確認')return {ok:true,status:'already',gift:true,message:'這個信箱先前已經確認過了。'}
  if(r[1]==='待確認'&&Date.now()-r[4]>=86400000)return {ok:false,status:'expired',message:'確認連結已超過 24 小時。需要時請重新申請。'}
  if(r[1]==='待確認'&&Date.now()-r[4]<86400000){
   r[1]='已確認';r[5]=new Date();r[8]=code_();write_(s,i,r)
   return {ok:true,status:'confirmed',message:'已確認！謝謝你，願意陪孩子慢慢長大。',gift:true}
  }
  return invalid
 })
}
// 以下私有函式只能由站主從編輯器操作。
function testLetter_(){
 const p=owner_()
 send_(OWNER,'test','')
 p.setProperty('TESTED',JSON.stringify({at:Date.now(),book:BOOK}))
}
function approveBatch_(){
 lock_(()=>{
  const p=owner_(),test=JSON.parse(p.getProperty('TESTED')||'{}')
  if(!test.at||Date.now()-test.at>=86400000||JSON.stringify(test.book)!==JSON.stringify(BOOK)||p.getProperty('APPROVE')!=='確認寄出《'+BOOK.title+'》')throw Error('請先試寄並確認新書')
  const jobs=sheets_()[2]
  if(rows_(jobs).some(r=>r[0]===BOOK.slug))throw Error('本書已有排程')
  p.deleteProperty('APPROVE')
  jobs.appendRow([BOOK.slug,BOOK.title,'寄送中',new Date(test.at)])
  p.setProperty('APPROVED_BOOK',JSON.stringify(BOOK))
 })
}
function installTimer_(){
 owner_()
 if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='deliverBatch_'))ScriptApp.newTrigger('deliverBatch_').timeBased().everyMinutes(15).create()
}
function deliverBatch_(){
 lock_(()=>{
  const p=owner_(),[sub,log,jobs]=sheets_(),people=rows_(sub)
  for(let i=people.length-1;i>=0;i--)if(people[i][1]==='待確認'&&Date.now()-people[i][4]>=86400000)sub.deleteRow(i+2)
  if(p.getProperty('APPROVED_BOOK')!==JSON.stringify(BOOK))return
  const j=rows_(jobs).findIndex(r=>r[0]===BOOK.slug&&r[2]==='寄送中')
  if(j<0)return
  const cutoff=rows_(jobs)[j][3],seen=new Set(rows_(log).filter(r=>r[0]===BOOK.slug).map(r=>r[1]))
  let left=Math.min(10,MailApp.getRemainingDailyQuota()-20)
  for(const r of people){
   if(r[1]!=='已確認'||!r[8]||!r[5]||r[5]>cutoff||seen.has(r[0]))continue
   if(left--<=0)return
   seen.add(r[0])
   log.appendRow([BOOK.slug,r[0],'處理中',new Date()]);SpreadsheetApp.flush()
   const cell=log.getRange(log.getLastRow(),3)
   try{send_(r[0],'issue',r[8]);cell.setValue('已寄出')}
   catch(err){cell.setValue('待查核');jobs.getRange(j+2,3).setValue('暫停');return}
  }
  jobs.getRange(j+2,3).setValue('完成')
 })
}

// 僅限主帳號操作。匿名讀者或其他登入帳號一律拒絕。
function editorOnly_(){
 if(Session.getActiveUser().getEmail().toLowerCase()!==OWNER)throw Error('僅限主帳號')
 return owner_()
}
function createMailbox(){editorOnly_();setupMailbox_()}
function installMailboxTimer(){editorOnly_();installTimer_()}
function sendOwnerPreview(){
 const p=editorOnly_()
 if(p.getProperty('TEST_ONCE')!=='yes')throw Error('請先核對收件地址與測試設定')
 p.deleteProperty('TEST_ONCE')
 testLetter_()
}
function queueApprovedBook(){editorOnly_();approveBatch_()}
