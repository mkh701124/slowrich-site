let STOCKS = [];
let priceAsOf = "";
let currentThreshold = 6; // 5 / 6 / 7，可切換
let currentRank = "score";
let currentList = [...STOCKS];
const CONF_W = {"高": 1.0, "中": 0.9, "低": 0.7};
function targetFor(s){ return s["target_" + currentThreshold + "pct"]; }
function distFor(s){
  const t = targetFor(s);
  if(!t) return null; // 預估股利為 0，無法估算目標價
  return Math.round((s.price - t) / t * 1000) / 10;
}
function scoreFor(s){
  // 按目前門檻重算：殖利率佔 70 分 + 距離佔 30 分，再乘信心權重
  const base = Math.min(70, s.yield_mid / currentThreshold * 70);
  const _d = distFor(s);
  const distScore = _d === null ? 0 : Math.max(0, 30 - Math.abs(_d) * 0.3);
  const score = Math.min(100, Math.round((base + distScore) * (CONF_W[s.confidence] || 0.7)));
  return s.confidence_note.startsWith("⚠️公式失真警示") ? Math.min(score, s.score_6pct, 60) : score;
}
function sortList(mode, list){
  const l=[...list];
  if(mode==="score") return l.sort((a,b)=>scoreFor(b)-scoreFor(a));
  if(mode==="yield") return l.sort((a,b)=>b.yield_mid-a.yield_mid);
  if(mode==="distance") return l.sort((a,b)=>(Math.abs(distFor(a) ?? 1e9))-(Math.abs(distFor(b) ?? 1e9)));
  if(mode==="stable") return l.sort((a,b)=>{const order={"高":0,"中":1,"低":2}; return order[a.confidence]-order[b.confidence] || b.yield_mid-a.yield_mid;});
  return l;
}
function render(){
  document.querySelectorAll(".thresh button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.threshold)===currentThreshold)));
  const body=document.getElementById("rankBody");
  const sorted=sortList(currentRank, currentList);
  document.getElementById("targetHeader").textContent = currentThreshold + "% 目標價";
  document.querySelectorAll(".tabs button").forEach(b=>{
    const labels={score:"最可能達 "+currentThreshold+"%",yield:"預估殖利率最高",distance:"離 "+currentThreshold+"% 最近",stable:"配發最穩"};
    b.textContent = labels[b.dataset.rank];
    b.setAttribute("aria-pressed", String(b.dataset.rank === currentRank));
  });
  document.getElementById("loadStatus").textContent = sorted.length ? `找到 ${sorted.length} 檔股票` : "找不到符合的股票，請試試其他代號或名稱。";
  body.innerHTML=sorted.map((s,i)=>{
    const d = distFor(s);
    const dist = d===null ? "—" : (d>0 ? `+${d}%` : `${d}%`);
    const y = s.yield_mid>=currentThreshold ? `<span class="badge">${s.yield_mid}%</span>` : s.yield_mid>=currentThreshold-1 ? `<span class="badge warn">${s.yield_mid}%</span>` : `${s.yield_mid}%`;
    return `<tr><td>${i+1}</td><td><b>${s.name}</b> ${s.code}</td><td class="num">${s.price}</td><td class="num">${s.div_low} - ${s.div_high}元</td><td class="num">${y}</td><td class="num">${targetFor(s)}元</td><td class="num">${dist}</td><td>${s.confidence}</td><td><button class="detail-btn" onclick="showDetail('${s.code}')">看算法</button></td></tr>`;
  }).join("");
}
let openCode = null;
function showDetail(code){
  const s=STOCKS.find(x=>x.code===code); if(!s) return;
  openCode = code;
  const el=document.getElementById("detail");
  el.classList.remove("hidden");
  const t5=s.target_5pct, t6=s.target_6pct, t7=s.target_7pct, t=targetFor(s), d=distFor(s);
  el.innerHTML=`<h2>${s.name} ${s.code} — 有沒有機會到 ${currentThreshold}%？</h2>
  <p>${s.note}</p>
  <div class="grid">
    <div class="cell"><span>現價 (${priceAsOf})</span><b>${s.price} 元</b></div>
    <div class="cell"><span>預估股利區間</span><b>${s.div_low} - ${s.div_high} 元</b></div>
    <div class="cell"><span>預估殖利率</span><b>${s.yield_mid}%</b></div>
    <div class="cell"><span>5% 目標價</span><b>${t5} 元</b></div>
    <div class="cell"><span>6% 目標價</span><b>${t6} 元</b></div>
    <div class="cell"><span>7% 目標價</span><b>${t7} 元</b></div>
    <div class="cell"><span>前三季 EPS</span><b>${s.q3_eps} 元</b></div>
    <div class="cell"><span>預估全年 EPS</span><b>${s.full_eps_low} - ${s.full_eps_high} 元</b></div>
  </div>
  <p><b>算法：</b>${s.confidence_note}</p>
  <p><b>過去配發：</b>${s.payout_history}</p>
  <p><b>填息：</b>${s.fill_days} ｜ <b>信心度：</b>${s.confidence} ｜ <b>${currentThreshold}% 綜合分：</b>${scoreFor(s)} / 100</p>
  <p style="color:#666;font-size:13px">結論：${d===null ? "預估股利為 0，無法用公式估算目標價，今年大機率不配息。" : (s.yield_mid>=currentThreshold ? "以預估中間值看，已達到 "+currentThreshold+"%，但要看信心度與最終公告。" : "以預估中間值看，現價殖利率 "+s.yield_mid+"%，要到 "+currentThreshold+"% 股價需跌到 "+t+" 元附近（離目標 "+(d>0?"+":"")+d+"%）。")}</p>`;
  el.scrollIntoView({behavior:"smooth"});
}
document.querySelectorAll(".tabs button").forEach(b=>{
  b.addEventListener("click",()=>{
    document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("active"));
    b.classList.add("active"); currentRank=b.dataset.rank; render();
  });
});
document.querySelectorAll(".thresh button").forEach(b=>{
  b.addEventListener("click",()=>{
    document.querySelectorAll(".thresh button").forEach(x=>x.classList.remove("active"));
    b.classList.add("active"); currentThreshold=parseInt(b.dataset.threshold,10);
    render();
    if(openCode) showDetail(openCode);
  });
});
document.getElementById("searchInput").addEventListener("input",(e)=>{
  const q=e.target.value.trim().toLowerCase();
  currentList = !q ? [...STOCKS] : STOCKS.filter(s=>s.code.includes(q) || s.name.toLowerCase().includes(q));
  if(openCode && !currentList.some(s=>s.code===openCode)){openCode=null;document.getElementById("detail").classList.add("hidden");}
  render();
});
async function loadStocks(){
  const controls=document.querySelectorAll('.dividend-app button, #searchInput');
  controls.forEach(el=>el.disabled=true);
  try {
    const response=await fetch('data/stocks.json');
    if(!response.ok) throw new Error('Data unavailable');
    const data=await response.json();
    if(!Array.isArray(data.stocks)||!data.stocks.length) throw new Error('Invalid data');
    STOCKS=data.stocks; currentList=[...STOCKS]; priceAsOf=data.price_as_of;
    document.getElementById('updatedAt').textContent=data.updated_at;
    document.getElementById('priceAsOf').textContent=priceAsOf;
    document.getElementById('stockCount').textContent=STOCKS.length;
    controls.forEach(el=>el.disabled=false);
    render();
  } catch(error){document.getElementById('loadStatus').textContent='資料暫時無法載入，請重新整理再試。';}
}
loadStocks();
