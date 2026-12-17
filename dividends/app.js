let STOCKS = [];
let priceAsOf = "";
let currentThreshold = 6; // 5 / 6 / 7，可切換
let currentRank = "score";
let columnSort = null;
let currentList = [...STOCKS];
const CONF_W = {"高": 1.0, "中": 0.9, "低": 0.7};
function historicalMetrics(s){
  const excluded = (s.confidence_note || '').startsWith('⚠️公式失真警示');
  const valid = Number.isFinite(s.avg_yield_5y) && s.avg_yield_5y > 0;
  return {...s,
    implied_price: !excluded && valid && Number.isFinite(s.div_mid) ? s.div_mid / (s.avg_yield_5y / 100) : null,
    yield_gap_pct: !excluded && valid && Number.isFinite(s.yield_mid) ? (s.yield_mid - s.avg_yield_5y) / s.avg_yield_5y * 100 : null};
}
const displayMetric = (v, unit='') => Number.isFinite(v) ? v.toFixed(2) + unit : '未查到';
const otcCodes = new Set(['3260', '8299']);
function stockChartLink(stock) {
  const label = `<b>${stock.name}</b> ${stock.code}`;
  if (stock.code === '2809') return `${label} <small class="stock-chart-note">已下市</small>`;
  const suffix = otcCodes.has(stock.code) ? 'TWO' : 'TW';
  const url = `https://tw.stock.yahoo.com/quote/${encodeURIComponent(stock.code)}.${suffix}/technical-analysis`;
  return `<a class="stock-chart-link" href="${url}" target="_blank" rel="noopener" title="在新分頁開啟 Yahoo 股市 K 線圖">${label} <span aria-hidden="true">↗</span></a>`;
}
const historicalNumber = new Intl.NumberFormat('zh-TW', {maximumFractionDigits: 8});
function dividendHistory(stock){
  if (!Array.isArray(stock.dividend_history)) return '';
  const sources = {
    TWSE: ['證交所', 'https://www.twse.com.tw/zh/announcement/ex-right/twt49u.html'],
    TPEx: ['櫃買中心', 'https://www.tpex.org.tw/zh-tw/announce/market/ex/cal.html']
  };
  const sections = stock.dividend_history.map(year => {
    const label = year.status === 'delisted' ? '已下市或年度掛牌期間不完整'
      : year.status === 'no_cash_event' ? '官方報表無現金除息紀錄，計 0%'
      : year.yield_pct === null ? '資料未齊'
      : `每股合計 ${historicalNumber.format(year.cash)} 元，年度殖利率 ${displayMetric(year.yield_pct, '%')}`;
    const events = year.events.map(event => {
      const [source, href] = sources[event.source === 'TWSE_DETAIL' ? 'TWSE' : event.source];
      const detailHref = event.source === 'TWSE_DETAIL'
        ? `https://www.twse.com.tw/rwd/zh/exRight/TWT49UDetail?STK_NO=${encodeURIComponent(stock.code)}&amp;T1=${encodeURIComponent(event.date.replaceAll('-', ''))}&amp;response=json`
        : href;
      const cash = event.cash === null ? '未查到' : historicalNumber.format(event.cash) + ' 元';
      const price = event.pre_ex_close === null ? '未查到' : historicalNumber.format(event.pre_ex_close) + ' 元';
      return `<li>${event.date}：每股現金股利 ${cash}，除息前價格 ${price}（<a href="${detailHref}">${source}</a>）</li>`;
    }).join('');
    return `<li><b>${year.year}</b> · ${label}${events ? `<ul>${events}</ul>` : ''}</li>`;
  }).join('');
  return `<details><summary>查看近 5 年逐筆現金股利與除息前價格</summary><ul>${sections}</ul></details>`;
}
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
  if(mode==='gap') return l.filter(s=>Number.isFinite(s.yield_gap_pct)).sort((a,b)=>b.yield_gap_pct-a.yield_gap_pct);
  if(mode==="score") return l.sort((a,b)=>scoreFor(b)-scoreFor(a));
  if(mode==="yield") return l.sort((a,b)=>b.yield_mid-a.yield_mid);
  if(mode==="distance") return l.sort((a,b)=>(Math.abs(distFor(a) ?? 1e9))-(Math.abs(distFor(b) ?? 1e9)));
  if(mode==="stable") return l.sort((a,b)=>{const order={"高":0,"中":1,"低":2}; return order[a.confidence]-order[b.confidence] || b.yield_mid-a.yield_mid;});
  return l;
}
function compareColumn(a, b, {field, direction}){
  const left = field === 'targetGap' ? distFor(a) : a[field];
  const right = field === 'targetGap' ? distFor(b) : b[field];
  if (!Number.isFinite(left)) return Number.isFinite(right) ? 1 : 0;
  if (!Number.isFinite(right)) return -1;
  return direction === 'ascending' ? left - right : right - left;
}
const highlightGap = document.getElementById('highlightGap');
const highlightPe = document.getElementById('highlightPe');
const highlightConfidence = document.getElementById('highlightConfidence');

function markMatch(content, matches) {
  return matches ? `<span class="condition-match">${content}<span class="match-label">（符合標示條件）</span></span>` : content;
}

function render(){
  document.querySelectorAll(".thresh button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.threshold)===currentThreshold)));
  const body=document.getElementById("rankBody");
  const sorted=sortList(currentRank, currentList);
  if (columnSort) sorted.sort((a,b) => compareColumn(a,b,columnSort));
  document.querySelectorAll('.column-sort').forEach(button => {
    const header = button.closest('th');
    if (columnSort?.field === button.dataset.sortField) {
      header.setAttribute('aria-sort', columnSort.direction);
      button.querySelector('span').textContent = columnSort.direction === 'ascending' ? '↑' : '↓';
    } else {
      header.removeAttribute('aria-sort');
      button.querySelector('span').textContent = '↕';
    }
  });
  document.getElementById("targetHeader").textContent = currentThreshold + "% 目標價";
  document.querySelectorAll(".tabs button").forEach(b=>{
    const labels={score:"最可能達 "+currentThreshold+"%",yield:"預估殖利率最高",distance:"離 "+currentThreshold+"% 最近",stable:"配發最穩",gap:"殖利率偏離最大"};
    b.textContent = labels[b.dataset.rank];
    b.setAttribute("aria-pressed", String(b.dataset.rank === currentRank));
  });
  document.getElementById("loadStatus").textContent = sorted.length ? `找到 ${sorted.length} 檔股票` : "找不到符合的股票，請試試其他代號或名稱。";
  if(currentRank==='gap') document.getElementById('loadStatus').textContent = sorted.length ? `找到 ${sorted.length} 檔可比較股票（排除失真及歷史資料不足者）` : '目前沒有符合條件且具備近 5 年平均殖利率的股票；歷史資料待補齊。';
  body.innerHTML=sorted.map((s,i)=>{
    const d = distFor(s);
    const gapMatches = highlightGap.checked && Number.isFinite(d) && d <= -10;
    const peMatches = highlightPe.checked && Number.isFinite(s.pe) && Number.isFinite(s.peer_pe) && s.pe < s.peer_pe;
    const confidenceMatches = highlightConfidence.checked && s.confidence === '高';
    const dist = d===null ? "—" : (d>0 ? `+${d}%` : `${d}%`);
    const y = s.yield_mid>=currentThreshold ? `<span class="badge">${s.yield_mid}%</span>` : s.yield_mid>=currentThreshold-1 ? `<span class="badge warn">${s.yield_mid}%</span>` : `${s.yield_mid}%`;
    const comparisonNotApplicable = (s.confidence_note || '').startsWith('⚠️公式失真警示') || s.avg_yield_5y === 0;
    const impliedPrice = comparisonNotApplicable ? '不適用' : displayMetric(s.implied_price, ' 元');
    const yieldGap = comparisonNotApplicable ? '不適用' : displayMetric(s.yield_gap_pct, '%');
    return `<tr>
      <td>${i+1}</td><td>${markMatch(stockChartLink(s), gapMatches && peMatches && confidenceMatches)}</td><td class="num mobile-hide">${s.price}</td>
      <td class="num">${s.div_low} - ${s.div_high}元</td><td class="num">${y}</td>
      <td class="num history-value">${displayMetric(s.avg_yield_5y, '%')}</td><td class="num history-value">${impliedPrice}</td>
      <td class="num valuation-value">${markMatch(displayMetric(s.pe, ' 倍'), peMatches)}</td><td class="num valuation-value">${displayMetric(s.peer_pe, ' 倍')}</td>
      <td class="num">${targetFor(s)}元</td><td class="num">${markMatch(dist, gapMatches)}</td><td>${markMatch(s.confidence, confidenceMatches)}</td>
      <td class="num">${yieldGap}</td><td><button class="detail-btn" onclick="showDetail('${s.code}')">看算法</button></td>
    </tr>`;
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
    <div class="cell"><span>近 5 年平均殖利率</span><b>${displayMetric(s.avg_yield_5y,'%')}</b></div>
    <div class="cell"><span>近 5 年平均股利（僅供對照）</span><b>${displayMetric(s.avg_div_5y,' 元')}</b></div>
    <div class="cell"><span>還原價</span><b>${(s.confidence_note||'').startsWith('⚠️公式失真警示') ? '不適用（公式失真）' : displayMetric(s.implied_price,' 元')}</b><small>若預估股利成立、且殖利率回到過去 5 年平均，理論價格。</small></div>
    <div class="cell"><span>殖利率偏離度</span><b>${(s.confidence_note||'').startsWith('⚠️公式失真警示') ? '不適用' : displayMetric(s.yield_gap_pct,'%')}</b></div>
  </div>
  ${dividendHistory(s)}
  <p>殖利率高於歷史平均，可能透過股價上漲或未來股利下降而縮小差距。歷史平均不是市場共識，還原價不代表股價會漲到。</p>
  <p><b>算法：</b>${s.confidence_note}</p>
  <p><b>過去配發：</b>${s.payout_history}</p>
  <p><b>填息：</b>${s.fill_days} ｜ <b>信心度：</b>${s.confidence} ｜ <b>${currentThreshold}% 綜合分：</b>${scoreFor(s)} / 100</p>
  <p style="color:#666;font-size:13px">結論：${d===null ? "預估股利為 0，無法用公式估算目標價，今年大機率不配息。" : (s.yield_mid>=currentThreshold ? "以預估中間值看，已達到 "+currentThreshold+"%，但要看信心度與最終公告。" : "以預估中間值看，現價殖利率 "+s.yield_mid+"%，要到 "+currentThreshold+"% 股價需跌到 "+t+" 元附近（離目標 "+(d>0?"+":"")+d+"%）。")}</p>`;
  el.scrollIntoView({behavior:"smooth"});
}
document.querySelectorAll('.column-sort').forEach(button => {
  button.addEventListener('click', () => {
    const field = button.dataset.sortField;
    const wasDescending = columnSort?.field === field && columnSort.direction === 'descending';
    columnSort = {field, direction: wasDescending ? 'ascending' : 'descending'};
    render();
  });
});
document.querySelectorAll('.help-trigger').forEach(button => {
  const popup = document.getElementById(button.getAttribute('aria-controls'));
  const show = () => {
    const rect = button.getBoundingClientRect();
    popup.hidden = false;
    popup.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - popup.offsetWidth - 12)) + 'px';
    popup.style.top = (rect.bottom + 8) + 'px';
    button.setAttribute('aria-expanded', 'true');
  };
  const hide = () => { popup.hidden = true; button.setAttribute('aria-expanded', 'false'); };
  button.addEventListener('mouseenter', show);
  button.addEventListener('mouseleave', () => { if (document.activeElement !== button) hide(); });
  button.addEventListener('focus', () => { if (button.matches(':focus-visible')) show(); });
  button.addEventListener('blur', hide);
  button.addEventListener('click', () => { if (popup.hidden) show(); else hide(); });
  button.addEventListener('keydown', event => { if (event.key === 'Escape') { hide(); button.blur(); } });
  window.addEventListener('scroll', hide, true);
});
document.querySelectorAll(".tabs button").forEach(b=>{
  b.addEventListener("click",()=>{
    document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("active"));
    b.classList.add("active"); currentRank=b.dataset.rank; columnSort=null; render();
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
  const controls=document.querySelectorAll('.dividend-app button, #searchInput, .highlight-options input');
  controls.forEach(el=>el.disabled=true);
  try {
    const valuationRequest = fetch('data/valuation.json')
      .then(response => response.ok ? response.json() : null)
      .catch(() => null);
    const response=await fetch('data/stocks.json');
    if(!response.ok) throw new Error('Data unavailable');
    const data=await response.json();
    if(!Array.isArray(data.stocks)||!data.stocks.length) throw new Error('Invalid data');
    const valuation = await valuationRequest;
    STOCKS=data.stocks.map(stock => ({...historicalMetrics(stock), ...valuation?.stocks?.[stock.code]}));
    currentList=[...STOCKS]; priceAsOf=data.price_as_of;
    document.getElementById('valuationDates').textContent = valuation?.asOf
      ? `上市 ${valuation.asOf.tw}、上櫃 ${valuation.asOf.tp}`
      : '暫無資料';
    document.getElementById('updatedAt').textContent=data.updated_at;
    document.getElementById('priceAsOf').textContent=priceAsOf;
    document.getElementById('stockCount').textContent=STOCKS.length;
    controls.forEach(el=>el.disabled=false);
    render();
  } catch(error){document.getElementById('loadStatus').textContent='資料暫時無法載入，請重新整理再試。';}
}
[highlightGap, highlightPe, highlightConfidence].forEach(input => input.addEventListener('change', render));
loadStocks();
