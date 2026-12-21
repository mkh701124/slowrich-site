const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const data=require('../dividends/data/stocks.json');
const elements=new Map();
const element=id=>{if(!elements.has(id))elements.set(id,{textContent:'',innerHTML:'',classList:{add(){},remove(){}},addEventListener(){},showModal(){},replaceChildren(){this.innerHTML=''},focus(){}});return elements.get(id)};
const context=vm.createContext({
 matchMedia:()=>({matches:false,addEventListener(){}}),
 window:{addEventListener(){}},
 localStorage:{getItem:()=>JSON.stringify(['2881'])},
 document:{querySelector:element,getElementById:element,querySelectorAll:()=>[]},fetch:async()=>({ok:true,json:async()=>data})});
vm.runInContext(fs.readFileSync('dividends/app.js','utf8'),context);
(async()=>{
 await vm.runInContext('loadStocks()',context);
 assert.equal(data.stocks.length,100);assert.equal(new Set(data.stocks.map(s=>s.code)).size,100);
 for(const t of [5,6,7]){
 vm.runInContext(`currentThreshold=${t}; render()`,context);
 assert.equal(element('targetHeader').textContent,`${t}% 目標價`);
 for(const s of data.stocks){
 context.item=s;
 if(s.div_mid===0)assert.equal(vm.runInContext('distFor(item)',context),null);
 if(s.confidence_note.startsWith('⚠️公式失真警示'))assert.ok(vm.runInContext('scoreFor(item)',context)<=60);
 }
 for(const rank of ['score','yield','distance','stable'])assert.equal(vm.runInContext(`sortList('${rank}',STOCKS).length`,context),100);
 }
 vm.runInContext('onlyWatched=true;render()',context);
 assert.equal(element('loadStatus').textContent,'觀察清單 · 找到 1 檔股票');
 assert.match(element('rankBody').innerHTML,/data-watch="2881"/);
 assert.match(element('rankBody').innerHTML,/data-share-card="2881"/);
 assert.match(element('rankBody').innerHTML,/產生「富邦金 2881」分享卡/);
 vm.runInContext("chosenView='cards';render()",context);
 assert.match(element('stockCards').innerHTML,/富邦金/);
 assert.match(element('stockCards').innerHTML,/data-share-card="2881"/);
 vm.runInContext("watched.clear();render()",context);
 assert.match(element('loadStatus').textContent,/空的/);
 vm.runInContext('onlyWatched=false;render()',context);
 vm.runInContext("showDetail('2881')",context);assert.match(element('detail').innerHTML,/富邦金/);
 assert.match(element('detail').innerHTML,/產生個股分享卡/);
 vm.runInContext('currentList=[];render()',context);assert.match(element('loadStatus').textContent,/找不到/);
 context.fetch=async()=>{throw Error('offline')};await vm.runInContext('loadStocks()',context);assert.match(element('loadStatus').textContent,/無法載入/);
 console.log('dividends: 100 records, all thresholds/ranks, warning caps, zero dividend and load error passed');
})();
