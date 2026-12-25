import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {randomUUID,createHash} from 'node:crypto'
const props=new Map(),out=[],tabs=[],p={getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v),deleteProperty:k=>props.delete(k)}
let quota=100,fail=false
const g=vm.createContext({Date,Session:{getEffectiveUser:()=>({getEmail:()=>'slowrichnotes@gmail.com'})},PropertiesService:{getScriptProperties:()=>p},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},SpreadsheetApp:{flush(){}},Utilities:{getUuid:randomUUID,computeDigest:(_,a)=>createHash('sha256').update(a).digest(),base64EncodeWebSafe:b=>b.toString('base64url'),Charset:{UTF_8:1},DigestAlgorithm:{SHA_256:1}},MailApp:{sendEmail:m=>{if(fail)throw Error();out.push(m)},getRemainingDailyQuota:()=>quota},ScriptApp:{getService:()=>({getUrl:()=>'https://script.google.com/macros/s/mock/exec'})},tabs})
for(let i=0;i<3;i++){
 const data=[[]]
 tabs.push({data,getDataRange:()=>({getValues:()=>structuredClone(data)}),getRange:(r,c)=>({setValues:([row])=>data[r-1]=structuredClone(row),setValue:x=>data[r-1][c-1]=x}),getLastRow:()=>data.length,appendRow:r=>data.push(r),deleteRow:r=>data.splice(r-1,1)})
}
vm.runInContext(readFileSync(new URL('Code.gs',import.meta.url),'utf8')+'\nsheets_=()=>tabs',g)
const tokenOf=mail=>(mail.body.match(/token=([a-f0-9-]+)/)||[])[1]
const join=i=>g.subscribe_('p'+i+'@example.com','library'),confirm=()=>g.applyChoice('confirm',tokenOf(out.at(-1)))
assert.equal(join(1).error,503);p.setProperty('ACCEPTING','yes')
for(let i=1;i<=25;i++){join(i);assert.equal(confirm().gift,true);assert.equal(confirm().status,'already')}
join(1);assert.equal(out.length,25)
join(26);assert.equal(join(26).error,429);tabs[0].data[26][4]=new Date(0);assert.equal(confirm().status,'expired');assert(!confirm().gift)
assert.throws(()=>g.approveBatch_());g.testLetter_();p.setProperty('APPROVE','確認寄出《慢慢的三個口袋》');g.approveBatch_()
quota=22;g.deliverBatch_();assert.equal(tabs[1].data.length,3)
g.applyChoice('stop',tabs[0].data[5][8]);quota=100;g.deliverBatch_();assert.equal(tabs[1].data.length,13)
fail=true;g.deliverBatch_();assert.equal(tabs[2].data[1][2],'暫停');fail=false;tabs[2].data[1][2]='寄送中'
g.deliverBatch_();g.deliverBatch_();g.deliverBatch_()
assert.equal(tabs[2].data[1][2],'完成');assert.equal(tabs[1].data.length,25)
assert.equal(new Set(out.slice(27).map(m=>m.to)).size,23);assert(!out.slice(27).some(m=>m.to==='p5@example.com'))
console.log('OK 25 confirmed, 1 expired, quota reserve, stop, 1 held, 23 unique sends, resume, no duplicates')
g.Session.getActiveUser=()=>({getEmail:()=>''})
assert.throws(()=>g.queueApprovedBook())
assert.throws(()=>g.sendOwnerPreview())
assert.throws(()=>g.installMailboxTimer())
assert.throws(()=>g.createMailbox())
g.Session.getActiveUser=g.Session.getEffectiveUser
assert.throws(()=>g.sendOwnerPreview())
p.setProperty('TEST_ONCE','yes')
g.sendOwnerPreview()
assert.equal(out.at(-1).to,'slowrichnotes@gmail.com')
assert.throws(()=>g.sendOwnerPreview())
console.log('OK anonymous administration rejected, one-time test gate')

g.ContentService={
 MimeType:{JSON:'json'},
 createTextOutput:body=>({body,setMimeType(){return this}})
}
const post=email=>JSON.parse(g.doPost({postData:{contents:JSON.stringify({email,source:'library',consent:'books-v1'})}}).body)
p.setProperty('ACCEPTING','pilot')
const beforePilot=out.length
assert.equal(post('reader@example.com').error,503)
assert.equal(out.length,beforePilot)
assert.equal(post('slowrichnotes@gmail.com').ok,true)
assert.equal(out.length,beforePilot+1)
assert.equal(out.at(-1).to,'slowrichnotes@gmail.com')
assert.equal(confirm().gift,true)
const pilotRow=tabs[0].data.find(row=>row[0]==='slowrichnotes@gmail.com')
assert.equal(pilotRow[1],'已確認')
g.applyChoice('stop',pilotRow[8])
assert.equal(tabs[0].data.find(row=>row[0]==='slowrichnotes@gmail.com')[1],'已退訂')
p.deleteProperty('ACCEPTING')
assert.equal(post('slowrichnotes@gmail.com').error,503)
console.log('OK pilot POST restricted to owner, confirmation gift, opt-out, registration closed')

g.HtmlService={createHtmlOutput:html=>({html,addMetaTag(){return this},setTitle(){return this}})}
p.setProperty('ACCEPTING','yes')
const beforeLinks=out.length
assert.equal(post('links@example.com').ok,true)
assert.equal(out.length,beforeLinks+1)
const confirmMail=out.at(-1)
assert.match(confirmMail.body,/https:\/\/slowrichnotes.com\/family\/storybooks\/mailbox\/confirm\/\?token=[a-f0-9-]{72}/)
assert.match(confirmMail.htmlBody,/https:\/\/slowrichnotes.com\/family\/storybooks\/mailbox\/confirm\/\?token=[a-f0-9-]{72}/)
assert.doesNotMatch(confirmMail.body,/script\.google\.com/)
assert.doesNotMatch(confirmMail.htmlBody,/script\.google\.com/)
const confirmToken=tokenOf(confirmMail)
const jsonConfirm=JSON.parse(g.doGet({parameter:{action:'confirm',format:'json',token:confirmToken}}).body)
assert.equal(jsonConfirm.status,'confirmed')
assert.equal(jsonConfirm.gift,true)
assert.equal(JSON.parse(g.doGet({parameter:{action:'confirm',format:'json',token:confirmToken}}).body).status,'already')
assert.equal(JSON.parse(g.doGet({parameter:{format:'json',key:confirmToken}}).body).status,'already')
assert.equal(JSON.parse(g.doGet({parameter:{action:'confirm',format:'json',token:'bad'}}).body).status,'invalid')
const legacy=g.doGet({parameter:{action:'confirm',key:confirmToken}})
assert.match(legacy.html,/google\.script\.run/)
assert.equal(g.doGet({parameter:{action:'confirm'}}).html,'連結無效')
const stopToken=tabs[0].data.find(row=>row[0]==='links@example.com')[8]
g.send_('links@example.com','issue',stopToken)
const issueMail=out.at(-1)
assert.match(issueMail.body,/https:\/\/slowrichnotes.com\/family\/storybooks\/mailbox\/confirm\/\?action=stop&token=[a-f0-9-]{72}/)
assert.match(issueMail.htmlBody,/https:\/\/slowrichnotes.com\/family\/storybooks\/mailbox\/confirm\/\?action=stop&token=[a-f0-9-]{72}/)
assert.doesNotMatch(issueMail.htmlBody,/script\.google\.com/)
assert.equal(JSON.parse(g.doGet({parameter:{action:'stop',format:'json',token:stopToken}}).body).status,'stopped')
assert.equal(JSON.parse(g.doGet({parameter:{action:'stop',format:'json',token:stopToken}}).body).status,'already_stopped')
assert.equal(tabs[0].data.find(row=>row[0]==='links@example.com')[1],'已退訂')
console.log('OK first-party confirm/stop links, JSON format, legacy HTML, already-confirmed')
