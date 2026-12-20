const data=require('./etf-data.json');
const date=new Date(data.asOf+'T00:00:00Z');
const calendar=(d,month)=>new Date(d).toLocaleDateString('en-US',{timeZone:'UTC',month,day:'numeric',...(month==='short'?{}:{year:'numeric'})});
function values(lang){
 const fmt=(n,m=2,max=m)=>n.toLocaleString(lang,{minimumFractionDigits:m,maximumFractionDigits:max});
 const result={date:date.toLocaleDateString(lang,{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'}),long:calendar(date,'long'),short:date.toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})};
 for(const [key,code] of [['a','0050'],['b','0056']]){
  const f=data[code];
  result[key]={weights:f.weights.map(x=>fmt(x)),sum:fmt(f.topFivePct??f.weights.reduce((a,b)=>a+b,0)),
   assets:fmt(f.assets,0),billions:fmt(f.assets/1e9,2),rounded:fmt(f.assets/1e9,1),trillions:fmt(f.assets/1e12),
   fees:[f.managementPct].flat().map(n=>fmt(n,2,4)),portion:fmt(f.weights[0]*100,0),
   payouts:f.payouts.map(([ex,paid,n])=>[paid.slice(5).split('-').reverse().join('/'),fmt(n,2,3),calendar(ex,'short')]),
   total:fmt(f.payouts.reduce((s,p)=>s+p[2],0),2,3)};
 }
 return result;
}
function box(slug){
 const code=slug.split('-')[0];
 if(!['0050-intro','0056-intro'].includes(slug))return '';
 const f=data[code],v=values('zh-TW')[code==='0050'?'a':'b'];
 const fee=code==='0050'?'加權平均經理費約 '+v.fees[0]+'%':'分級經理費 '+v.fees.slice().reverse().join('%、')+'%';
 return `<aside class="ex"><strong>${code} 資料更新 · ${data.asOf}</strong><p>第一大持股為${f.top[0]}（${v.weights[0]}%），基金淨資產約 ${(f.assets/1e8).toLocaleString("zh-TW",{maximumFractionDigits:2})} 億台幣。${fee}。2026 年每單位累計配發 ${v.total} 元。</p><small>下文保留 2026 年 11 月的歷史案例。資料來自<a href="https://www.yuantaetfs.com/product/detail/${code}/ratio">元大投信持股</a>、<a href="https://www.yuantaetfs.com/product/detail/${code}/Basic_information">費用</a>及<a href="https://www.twse.com.tw/zh/ETFortune/etfInfo/${code}">證交所配息紀錄</a>。</small></aside>`;
}
module.exports={values,box};
