import fs from 'node:fs'
import http from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import worker from './worker.mjs'
import {letter} from './templates.mjs'
import {fileURLToPath} from 'node:url'
export function sandbox(){
 const db=new DatabaseSync(':memory:')
 db.exec(fs.readFileSync(new URL('schema.sql',import.meta.url),'utf8'))
 const inbox=[]
 const DB={prepare(sql){
  const stmt=db.prepare(sql)
  return {bind(...args){this.args=args;return this},first(){return stmt.get(...this.args||[])},all(){return {results:stmt.all(...this.args||[])}},run(){return stmt.run(...this.args||[])}}
 },batch(ops){return ops.map(o=>o.run())}}
 const BASE='http://127.0.0.1:8392'
 const env={BASE,SITE:BASE,DB,TEST_TO:'test@example.com',ADMIN_TOKEN:'preview',ALLOW_RELEASE:'yes',fakeSend:mail=>{inbox.push(mail);return crypto.randomUUID()}}
 return {env,db,inbox}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const {env,inbox}=sandbox()
 const root=new URL('../../',import.meta.url)
 http.createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,env.BASE),path=url.pathname
 if(!['127.0.0.1:8392','localhost:8392'].includes(req.headers.host))return res.writeHead(403).end()
 if(path==='/mailbox-api'){
  const action=url.searchParams.get('action')||'confirm'
  const token=url.searchParams.get('token')||url.searchParams.get('key')||''
  const okToken='aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'+'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
  const alreadyToken='bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'+'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
  const expiredToken='cccccccc-cccc-cccc-cccc-cccccccccccc'+'cccccccc-cccc-cccc-cccc-cccccccccccc'
  const stopToken='dddddddd-dddd-dddd-dddd-dddddddddddd'+'dddddddd-dddd-dddd-dddd-dddddddddddd'
  let payload={ok:false,status:'invalid',message:'連結無效'}
  if(action==='health')payload={ok:true}
  else if(!/^[a-f0-9-]{72}$/.test(token))payload={ok:false,status:'invalid',message:'連結無效'}
  else if(action==='stop'&&token===stopToken)payload={ok:true,status:'stopped',message:'已停止'}
  else if(action==='confirm'&&token===okToken)payload={ok:true,status:'confirmed',gift:true,message:'已確認'}
  else if(action==='confirm'&&token===alreadyToken)payload={ok:true,status:'already',gift:true,message:'已確認過'}
  else if(action==='confirm'&&token===expiredToken)payload={ok:false,status:'expired',message:'已過期'}
  res.writeHead(200,{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store'})
  return res.end(JSON.stringify(payload))
 }
 if(path==='/inbox'||path==='/sample'||path==='/example'){
  res.setHeader('Content-Type','text/html;charset=utf-8')
  return res.end(path==='/inbox'?inbox.at(-1)?.html||'尚未寄信':letter(env,{confirmKey:'preview',stopKey:path==='/sample'?'preview':null},path==='/sample'?'preview':null).html)
 }
 if(/^\/(family|privacy|assets)\//.test(path)){
  const file=new URL(path.slice(1)+(path.endsWith('/')?'index.html':''),root)
  if(!file.href.startsWith(root.href)||!fs.existsSync(file))return res.writeHead(404).end()
  const ext=file.pathname.split('.').pop()
  res.setHeader('Content-Type',({html:'text/html;charset=utf-8',js:'text/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',pdf:'application/pdf'})[ext]||'application/octet-stream')
  return fs.createReadStream(file).pipe(res)
 }
 let body='';for await(const c of req)body+=c
 const r=await worker.fetch(new Request(url,{method:req.method,headers:req.headers,body:body||undefined}),env)
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }catch(e){console.error(e.message);res.writeHead(500).end()}
 }).listen(8392,'127.0.0.1',()=>console.log(env.BASE+'/family/storybooks/#new-books'))
}
