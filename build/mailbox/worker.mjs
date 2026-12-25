import {Webhook} from 'svix'
import {brand,book,frame,letter} from './templates.mjs'
const day=86400000
const ok=data=>Response.json(data??{ok:true})
const bad=(status=400)=>new Response('請確認操作或稍後再試。',{status})
const key=()=>crypto.randomUUID()
async function send(env,to,mail,id){
 const payload={from:brand+' <story@slowrichnotes.com>',reply_to:'slowrichnotes@gmail.com',to:[to],...mail}
 if(env.fakeSend)return env.fakeSend(payload)
 if(!env.RESEND_API_KEY)throw Error('Missing sender')
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':id},body:JSON.stringify(payload)})
 if(!r.ok)throw Error('Delivery failed')
 return (await r.json()).id
}
async function handle(req,env){
 const u=new URL(req.url),[,op,token]=u.pathname.split('/'),post=req.method==='POST',now=Date.now()
 const q=(sql,...args)=>args.length?env.DB.prepare(sql).bind(...args):env.DB.prepare(sql)
 const page=(title,body,footer='')=>new Response(frame(env.SITE,title,body,'','',footer),{headers:{'Content-Type':'text/html;charset=utf-8'}})
 if(op==='events'&&post){
  if(!env.WEBHOOK_SECRET)return bad(403)
  let event
  try{const raw=await req.text();await new Webhook(env.WEBHOOK_SECRET).verify(raw,Object.fromEntries(req.headers));event=JSON.parse(raw)}catch{return bad(403)}
  if(['email.bounced','email.complained','email.delivered'].includes(event.type)){
   const failed=event.type!=='email.delivered'
   const rec=await q("UPDATE deliveries SET status=? WHERE provider=? AND status NOT IN ('bounced','complained') RETURNING email",event.type.slice(6),event.data.email_id).first()
   if(failed&&event.data.from?.includes('story@slowrichnotes.com')){
    const email=rec?.email||event.data.to[0]?.toLowerCase()
    if(email)await q("UPDATE subscribers SET state='blocked',confirmKey=NULL WHERE email=?",email).run()
   }
  }
  return ok()
 }
 if(op==='health')return env.fakeSend||env.RESEND_API_KEY&&env.DB&&env.WEBHOOK_SECRET?ok():bad(503)
 if(op==='subscribe'){
  if(req.method==='OPTIONS')return new Response(null,{status:204})
  if(!post||req.headers.get('origin')!==env.SITE||!req.headers.get('content-type')?.startsWith('application/json'))return bad(403)
  const data=await req.json().catch(()=>null),email=String(data?.email||'').trim().toLowerCase()
  if(data?.consent!=='books-v1'||!/^[-a-z0-9]{1,50}$/.test(data.source||'')||email.length>254||!/^[-a-z0-9._+]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email))return bad()
  const bucket=Math.floor(now/60000)+'-'+(req.headers.get('CF-Connecting-IP')||'local')
  const rate=await q('INSERT INTO limits VALUES(?,1) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',bucket).first()
  if(rate.n>12)return bad(429)
  const attempts=await q('INSERT INTO limits VALUES(?,1) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',Math.floor(now/3600000)+'-hour-'+email).first()
  if(attempts.n>5)return bad(429)
  const code=key()
  const row=await q(`INSERT INTO subscribers(email,source,consent,requested,confirmKey) VALUES(?,?,?,?,?)
  ON CONFLICT(email) DO UPDATE SET state='pending',requested=excluded.requested,confirmKey=excluded.confirmKey,source=excluded.source,consent=excluded.consent
  WHERE state IN ('pending','stopped') AND requested<? RETURNING *`,email,data.source,data.consent,now,code,now-60000).first()
  if(row){
   try{await send(env,email,letter(env,{confirmKey:code}),'confirm-'+code)}
   catch{await q('UPDATE subscribers SET requested=0,confirmKey=NULL WHERE confirmKey=?',code).run();return bad(503)}
  }
  return ok()
 }
 if(op==='stop'||op==='confirm'){
  if(!/^[a-f0-9-]{36}$/.test(token))return bad()
  const stop=op==='stop'
  const action=stop?'停止新書通知':'確認收信，領取明信片'
  if(req.method==='GET')return page(action,`<form method="post" style="text-align:center"><p>${stop?'退訂後仍然可以免費閱讀所有繪本。':'只在新繪本上架時寫信給你，隨時可以退訂。'}</p><button style="font:inherit;color:white;border:0;background:#205539;padding:12px 22px;border-radius:30px;cursor:pointer">${action}</button></form>`)
  if(!post)return bad(405)
  if(stop){
   await q("UPDATE subscribers SET state='stopped',stopped=?,confirmKey=NULL WHERE stopKey=? AND state IN ('active','pending')",now,token).run()
   return page('已停止這次訂閱','謝謝你曾經和慢慢一起讀故事。')
  }
  const row=await q("UPDATE subscribers SET state='active',stopKey=?,confirmed=?,confirmKey=NULL,stopped=NULL WHERE confirmKey=? AND state='pending' AND requested>? RETURNING stopKey",key(),now,token,now-day).first()
  if(!row)return page('這封信已確認或過期','如果還沒確認，請回到<a href="'+env.SITE+'/family/storybooks/#new-books">新書信箱</a>重新申請。')
  return page('謝謝你，願意陪孩子慢慢長大。','<p>已確認！下一本故事完成時，慢慢會寫信給你。</p><p style="text-align:center"><a href="/postcard" download>下載紀念明信片 ↓</a></p>','<a href="'+env.SITE+'/family/storybooks/">回繪本圖書館</a>　<a href="/stop/'+row.stopKey+'">取消訂閱</a>')
 }
 if(op==='postcard'){
  const r=await (env.assetFetch||fetch)(env.SITE+'/family/storybooks/mailbox/postcard.jpg')
  if(!r.ok||!r.headers.get('content-type')?.startsWith('image/jpeg'))return bad(503)
  return new Response(r.body,{headers:{'Content-Type':'image/jpeg','Content-Disposition':'attachment; filename="manman-postcard.jpg"'}})
 }
 if(op==='read'){
  const d=await q('UPDATE deliveries SET clicked=coalesce(clicked,?) WHERE link=? RETURNING slug',now,token||'').first()
  return Response.redirect(env.SITE+'/family/storybooks/'+(d?d.slug+'/':''),302)
 }
 if(op==='admin'&&req.method==='GET')return new Response(admin,{headers:{'content-type':'text/html;charset=utf-8'}})
 if(op==='manage'){
  if(!post||!env.ADMIN_TOKEN||req.headers.get('authorization')!=='Bearer '+env.ADMIN_TOKEN)return bad(403)
  const data=await req.json(),copy=JSON.stringify(book)
  if(data.action==='preview')return new Response(letter(env,{stopKey:key()},key()).html,{headers:{'content-type':'text/html;charset=utf-8'}})
  if(data.action==='test'){
   const mail=letter(env,{stopKey:key()},key())
   const target=env.SITE+'/family/storybooks/'+book.slug+'/'
   mail.html=mail.html.replace(/href="[^"]*\/read\/[^"]+"/,'href="'+target+'"')
   mail.text=mail.text.replace(/https?:\S+\/read\/\S+/,target)
   await send(env,env.TEST_TO,{...mail,subject:'[測試] '+mail.subject},key())
   await q('INSERT OR REPLACE INTO tests VALUES(?,?,?)',book.slug,copy,now).run()
  }
  if(data.action==='release'){
   const test=await q('SELECT * FROM tests WHERE slug=? AND approvedCopy=? AND tested>?',book.slug,copy,now-day).first()
   if(!test||data.approve!=='確認寄出《'+book.title+'》'||env.ALLOW_RELEASE!=='yes')return bad(403)
   const rows=await q("SELECT * FROM subscribers s WHERE state='active' AND confirmed<=? AND NOT EXISTS(SELECT 1 FROM deliveries WHERE slug=? AND email=s.email AND sent IS NOT NULL) ORDER BY confirmed LIMIT 10",test.tested,book.slug).all()
   for(const row of rows.results){
    await q('INSERT OR IGNORE INTO deliveries(slug,email,link,status) VALUES(?,?,?,?)',book.slug,row.email,key(),'queued').run()
    const rec=await q("SELECT d.link FROM deliveries d JOIN subscribers s ON d.email=s.email WHERE slug=? AND d.email=? AND d.sent IS NULL AND s.state='active' AND s.stopKey=?",book.slug,row.email,row.stopKey).first()
    if(!rec)continue
    const provider=await send(env,row.email,letter(env,row,rec.link),'issue-'+rec.link)
    await q("UPDATE deliveries SET sent=?,provider=?,status='sent' WHERE link=?",Date.now(),provider,rec.link).run()
    if(!env.fakeSend)await new Promise(resolve=>setTimeout(resolve,600))
   }
  }
  const stats=await q('SELECT state,source,count(*) total FROM subscribers GROUP BY state,source').all()
  const reports=await q('SELECT slug,status,count(*) total,count(clicked) clicks FROM deliveries GROUP BY slug,status').all()
  return ok({stats:stats.results,reports:reports.results,book:book.title})
 }
 return bad(404)
}
export default {
 async scheduled(event,env){
  await env.DB.batch([env.DB.prepare('DELETE FROM limits WHERE cast(bucket as integer) < ?').bind(Math.floor(Date.now()/60000)-10),env.DB.prepare("DELETE FROM subscribers WHERE state='pending' AND requested<?").bind(Date.now()-day)])
 },
 async fetch(req,env){
  let r
  try{r=await handle(req,env)}catch(error){if(env.fakeSend)console.error(error);r=bad(503)}
  const h=new Headers(r.headers)
  for(const [k,v] of Object.entries({'Cache-Control':'no-store','X-Robots-Tag':'noindex','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Access-Control-Allow-Origin':env.SITE,'Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'POST,OPTIONS'}))h.set(k,v)
  if(env.fakeSend)h.set('X-Preview','1')
  return new Response(r.body,{status:r.status,headers:h})
 }
}
const admin=`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>慢慢的新書信箱管理</title><style>body{font:16px/1.8 system-ui;margin:30px auto;background:#fff8eb;color:#214333;max-width:780px;padding:14px}button,input{font:inherit;padding:9px;border:1px solid #baa;border-radius:12px;margin:6px}button{background:#235238;color:white}iframe{border:0;width:100%;height:660px}pre{white-space:pre-wrap}</style><h1>慢慢的新書信箱</h1><input id=secret type=password placeholder=管理金鑰><button data-a=stats>查看統計</button><button data-a=preview>預覽新書信</button><button data-a=test>寄給站主測試</button><pre id=result></pre><iframe sandbox hidden></iframe><details><summary>正式發送</summary>先試寄並核對，再輸入「確認寄出《書名》」。每次最多寄給十位，重按會跳過已寄名單。<br><input id=approve><button data-a=release>寄下一批</button></details><script>
document.querySelectorAll('button').forEach(b=>b.onclick=async()=>{
 b.disabled=true
 try{
 const action=b.dataset.a, r=await fetch('/manage',{method:'POST',headers:{authorization:'Bearer '+secret.value,'Content-Type':'application/json'},body:JSON.stringify({action,approve:approve.value})})
 if(!r.ok)throw Error()
 if(action==='preview'){const f=document.querySelector('iframe');f.hidden=false;f.srcdoc=await r.text();return}
 const data=await r.json()
 result.textContent='《'+data.book+'》'+(action==='test'?' 測試已送交寄信服務':'')+'\\n'+data.stats.map(s=>s.source+' · '+({active:'已確認',pending:'待確認',stopped:'退訂',blocked:'停寄'}[s.state])+' '+s.total+' 人').join('\\n')+'\\n'+data.reports.map(s=>s.slug+' · '+s.status+' '+s.total+' 封 · 點擊 '+s.clicks).join('\\n')
 }catch{result.textContent='請檢查金鑰、寄送設定及測試紀錄。'}finally{b.disabled=false}
})
</script>`
