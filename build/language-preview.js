const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const root=fs.realpathSync(path.join(__dirname,'..'));
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.json':'application/json','.xml':'application/xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.pdf':'application/pdf','.txt':'text/plain'};
const server=http.createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const route=decodeURIComponent(url.pathname);
  if(route.split('/').some(s=>s.startsWith('.')||s==='build'))throw Error();
  const f=fs.realpathSync(path.join(root,route,route.endsWith('/')?'index.html':''));
  if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();
  res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');
  res.setHeader('Cache-Control','no-store');
  fs.createReadStream(f).pipe(res);
 }catch{res.writeHead(404);res.end('404')}
});
server.listen(0,'127.0.0.1',()=>{
 const url='http://127.0.0.1:'+server.address().port+'/';
 console.log(url);
 if(process.platform==='darwin')require('node:child_process').spawn('open',[url]);
});
