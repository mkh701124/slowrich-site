const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
for(const [lang,...slugs] of [['id','apa-itu-etf-0050','apa-itu-etf-0056','0050-vs-0056'],['vi','0050-intro','etf-0056-la-gi','0056-intro']]){
 const [a,b,c]=slugs.map(s=>fs.readFileSync(path.join(__dirname,'..',lang,'learn',s,'index.html'),'utf8'));
 for(const n of ['188,65','47,16','18.865','0,15%','0,10%','0,08%','0,05%','0,0684%','0,025%','20250617'])assert(a.includes(n),lang+n);
 for(const n of ['0,40%','0,34%','0,30%','0,035%'])assert(b.includes(n),lang+n);
 const tab=c.match(/<table>[\s\S]*?<\/table>/g).find(t=>t.includes('0,035%'));
 for(const n of ['0,03%','0,025%','0,035%','1,60','4,936','0,866','1,35','1,72','0,60'])assert(tab.includes(n),lang+n);
 console.log(lang,'split, fees and payout totals OK');
}
