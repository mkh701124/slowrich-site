const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'language-check-'));
const run=(...args)=>execFileSync(process.execPath,['build/languages.js',...args],{cwd,stdio:'pipe'});
const read=p=>fs.readFileSync(path.join(cwd,p),'utf8');
try{
 fs.cpSync(path.join(__dirname,'..'),cwd,{recursive:true,filter:f=>!['.git','node_modules'].includes(path.basename(f))});
 run('add','xx','Demo');
 run('new','demo-post');
 run('build');
 assert(!read('sitemap-index.xml').includes('xx.xml'));
 assert(!fs.existsSync(path.join(cwd,'xx')));
 const approve=(l,slug)=>{
  const f='build/translations/'+l+'/'+slug+'.json';
  const r=JSON.parse(read(f));
  Object.assign(r,{title:l+' title',description:'test',paragraphs:['Hello'],faq:[['question','answer']],sources:['https://example.com/']});
  fs.writeFileSync(path.join(cwd,f),JSON.stringify(r));run("approve",l,slug);
 };
 approve('xx','demo-post');assert.throws(()=>run('build'));
 approve('xx','_home');approve('zh','demo-post');run('build');
 const first=read('index.html');run('build');assert.equal(first,read('index.html'));
 assert(read('sitemap-index.xml').includes('sitemap-xx.xml'));
 assert(read('robots.txt').includes('sitemap-xx.xml'));
 assert.equal(read('sitemap-xx.xml').match(/<loc>/g).length,2);
 assert(read('learn/demo-post/index.html').includes('hreflang="xx"'));
 assert(!read('learn/demo-post/index.html').includes('hreflang="en"'));
 assert(read('xx/learn/demo-post/index.html').includes('hreflang="zh-Hant"'));
 assert(read('xx/index.html').includes('demo-post/'));
 assert(read('sitemap.xml').includes('/family/money-coloring-hongbao/'));
 console.log('Temporary locale, drafts, approved links and repeat build verified');
}finally{fs.rmSync(cwd,{recursive:true,force:true})}
