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

const byId = id => document.getElementById(id);
const narrow = matchMedia('(max-width: 760px)');
let chosenView = null, filter = '', limit = 10;
const icon = name => `<svg class="div-icon" aria-hidden="true"><use href="#div-${name}"/></svg>`;
const watchKey='slowrich.watchedStocks';
let onlyWatched=false, canStore=true;
function readWatch(){
  try{
    const data=JSON.parse(localStorage.getItem(watchKey)||'[]');
    return new Set(Array.isArray(data)?data.filter(code=>typeof code==='string'):[]);
  }catch{canStore=false;return new Set()}
}
let watched=readWatch();
function watchButton(s) {
  return `<button type="button" class="watch-star" data-watch="${s.code}" aria-label="觀察 ${s.name} ${s.code}" aria-pressed="${watched.has(s.code)}" title="加入或移出觀察清單"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z"/></svg></button>`;
}
function shareCardButton(s) {
  const label = `產生「${s.name} ${s.code}」分享卡`;
  return `<button type="button" class="share-card-btn" data-share-card="${s.code}" aria-label="${label}" title="${label}" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.2" r="2.35"/><circle cx="6" cy="12" r="2.35"/><circle cx="18" cy="18.8" r="2.35"/><path d="M8.15 10.85 15.7 6.55M8.15 13.15 15.7 17.45"/></svg></button>`;
}
function dividendShareContext(){
  return {stocks: STOCKS, threshold: currentThreshold, priceAsOf};
}
function watchStatus(){
  const count=STOCKS.filter(s=>watched.has(s.code)).length;
  document.querySelectorAll('[data-watch-only]').forEach(b=>{
    b.setAttribute('aria-pressed',String(onlyWatched));
    b.textContent=(onlyWatched?'★ 只看觀察中':'☆ 我的觀察清單')+' · '+count+' 檔';
  });
  byId('watchHint').textContent=onlyWatched && !count?'還沒加入股票。再按一次切回全部股票，點星號加入。':canStore?'點股票旁的星號加入或移除，清單只存在這個瀏覽器。':'瀏覽器無法儲存，這次變更只保留到離開頁面。';
}
document.querySelectorAll('[data-watch-only]').forEach(b=>b.onclick=()=>{
  onlyWatched=!onlyWatched;
  render();
});
document.querySelector('.dividend-app').addEventListener('click',e=>{
  const button=e.target.closest('[data-watch]');
  if(!button)return;
  const code=button.dataset.watch;
  const removing=watched.has(code);
  if(removing)watched.delete(code);else watched.add(code);
  try{localStorage.setItem(watchKey,JSON.stringify([...watched]))}
  catch{canStore=false}
  if(onlyWatched){
    const next=button.closest('tr,article')?.nextElementSibling?.querySelector('[data-watch]')?.dataset.watch;
    render(true);
    (document.querySelector('[data-watch="'+next+'"]')||byId('watchRank')).focus({preventScroll:true});
  }else{
    button.setAttribute('aria-pressed',String(!removing));watchStatus();
  }
  byId('watchFeedback').textContent=code+(removing?' 已移出觀察清單':' 已加入觀察清單')+(canStore?'':'，無法永久儲存');
});
function syncWatch(){
  if(canStore && STOCKS.length){watched=readWatch();render(true)}
}
window.addEventListener('storage',e=>{if(!e.key||e.key===watchKey)syncWatch()});
window.addEventListener('pageshow',e=>{if(e.persisted)syncWatch()});

function conditions(s) {
  const gap = targetFor(s) > 0 && distFor(s) <= -10;
  const pe = Number.isFinite(s.pe) && Number.isFinite(s.peer_pe) && s.pe < s.peer_pe;
  const confidence = s.confidence === '高';
  return {gap, pe, confidence, all: gap && pe && confidence};
}
function bars(rows, unit) {
  const max = Math.max(0, ...rows.map(([,v])=>Number.isFinite(v)?v:0));
  return rows.map(([label,v,tone])=>`<div class="price-line ${tone||''}"><span>${label}</span>
    <i aria-hidden="true"><em style="width:${max && Number.isFinite(v)?100*v/max:0}%"></em></i>
    <b>${Number.isFinite(v)?Number(v.toFixed(2))+' '+unit:'—'}</b></div>`).join('');
}
function historyChart(s, key) {
  const years = s.dividend_history || [];
  const cash = key === 'cash';
  const max = Math.max(0,...years.map(y=>y[key]||0));
  const yPos = v=>max ? 94-86*v/max : 94;
  const xPos = i=>50+i*100;
  const plot = years.map((y,i)=>{
    const v=y[key], prev=years[i-1]?.[key];
    if(!Number.isFinite(v)) return '';
    if(cash) return `<rect x="${xPos(i)-23}" y="${yPos(v)}" width="46" height="${94-yPos(v)}" rx="5" fill="#527959"/>`;
    const line=Number.isFinite(prev)?`<line x1="${xPos(i-1)}" y1="${yPos(prev)}" x2="${xPos(i)}" y2="${yPos(v)}" stroke="#198678" stroke-width="3"/>`:'';
    return line+`<circle cx="${xPos(i)}" cy="${yPos(v)}" r="6" fill="#198678"/>`;
  }).join('');
  const labels = field=>years.map(y=>`<span>${field?displayMetric(y[key]):y.year}</span>`).join('');
  return `<div class="plot"><b>${cash?'每股現金股利（元）':'年度殖利率（%）'}</b>
    <div>${labels(true)}</div><svg viewBox="0 0 500 102" preserveAspectRatio="none" aria-hidden="true">${plot}</svg>
    <div>${labels(false)}</div></div>`;
}
function analysis(s) {
  const t=targetFor(s);
  return `<div class="plots">${historyChart(s,'cash')}${historyChart(s,'yield_pct')}
    <div class="plot"><b>本益比比較</b>${bars([['個股',s.pe],['同業',s.peer_pe,'mint']],'倍')}
    <small>同業採同市場、同產業其他公司的有效本益比中位數。</small></div>
    <div class="plot"><b>價格比較</b>${bars([['現價',s.price],['還原價',s.implied_price,'mint'],...[5,6,7].map(n=>[n+'% 目標',s['target_'+n+'pct']||null,n===currentThreshold?'gold':''])],'元')}</div></div>
    <p class="hint">「—」表示不適用或缺少資料。歷史圖依除息年度統計，最近一年截至資料日。</p>
    <div class="math-box"><b>代入預估股利中間值</b>
    <p>預估殖利率 ＝ ${s.div_mid} 元 ÷ ${s.price} 元 × 100% ≈ ${s.yield_mid}%</p>
    <p>還原價${Number.isFinite(s.implied_price)?' ＝ '+s.div_mid+' 元 ÷ '+displayMetric(s.avg_yield_5y,'%')+' ≈ '+displayMetric(s.implied_price,' 元'):'無法比較'}</p>
    <p>${currentThreshold}% 目標價${t?' ＝ '+s.div_mid+' 元 ÷ '+currentThreshold+'% ≈ '+t+' 元':'無法估算'}</p></div>`;
}
function bindViews() {
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{chosenView=b.dataset.view;render()});
  narrow.addEventListener('change',()=>{if(!chosenView) render()});
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
    filter=filter===b.dataset.filter?'':b.dataset.filter; render();
  });
  byId('resetScan').onclick=()=>{filter='';render()};
  byId('moreCards').onclick=()=>{limit+=10;render(true)};
  for(const b of document.querySelectorAll('.column-sort')){
    for(const dir of ['descending','ascending']){
      byId('cardSort').add(new Option(b.firstChild.textContent.trim()+(dir==='descending'?' ↓':' ↑'),b.dataset.sortField+':'+dir));
    }
  }
  byId('cardSort').onchange=e=>{
    const [field,direction]=e.target.value.split(':');
    columnSort=field?{field,direction}:null;render();
  };
}
bindViews();

function render(append=false){
  if(append!==true) limit=10;
  const cards=(chosenView|| (narrow.matches?'cards':'table'))==='cards';
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.view==='cards')===cards)));
  document.querySelector('.table-scroll').hidden=cards;
  byId('targetGapHelp').hidden=cards;
  byId('stockCards').hidden=byId('cardSort').hidden=!cards;
  byId('cardSort').value=columnSort?columnSort.field+':'+columnSort.direction:'';
  byId('thresholdExample').textContent='假設每股配 3 元，選 '+currentThreshold+'% 時，目標價約為 '+Number((300/currentThreshold).toFixed(2))+' 元。';

  document.querySelectorAll(".thresh button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.threshold)===currentThreshold)));
  const body=document.getElementById("rankBody");
  watchStatus();
  const base=sortList(currentRank, onlyWatched?currentList.filter(s=>watched.has(s.code)):currentList);
  const sorted=filter?base.filter(s=>conditions(s)[filter]):base;
  byId('scanInfo').textContent=currentThreshold+'% 門檻 · 共 '+base.length+' 檔';
  document.querySelectorAll('[data-filter]').forEach(b=>{
    const key=b.dataset.filter;
    const count=base.filter(s=>conditions(s)[key]).length;
    b.querySelector('strong').textContent=key!=='gap'&&!STOCKS.some(s=>Number.isFinite(s.peer_pe))?'缺資料':count+' 檔';
    b.setAttribute('aria-pressed',String(filter===key));
  });
  byId('resetScan').hidden=!filter;
  byId('moreCards').hidden=!cards||limit>=sorted.length;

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
  if(currentRank==='gap') byId('loadStatus').textContent='可比較 '+sorted.length+' 檔（排除公式失真及歷史資料不足者）';
  if(filter) byId('loadStatus').textContent='篩選中 · '+({gap:'低於目標價 10% 以上',pe:'本益比低於同業',all:'三項皆符合'})[filter]+' · '+sorted.length+' 檔';
  if(onlyWatched){
    const status=byId('loadStatus');
    status.textContent=sorted.length?'觀察清單 · '+status.textContent:
      STOCKS.some(s=>watched.has(s.code))?'目前沒有符合搜尋或篩選條件的觀察股。':'清單還是空的。再按一次「只看觀察中」回到全部股票，點星號加入。';
  }
  (cards?body:byId('stockCards')).replaceChildren();
  const container=cards?byId('stockCards'):body;
  const visible=cards?sorted.slice(0,limit):sorted;
  container.innerHTML=visible.map((s,i)=>{
    const d = distFor(s);
    const match=conditions(s);
    const gapMatches=highlightGap.checked && match.gap;
    const peMatches=highlightPe.checked && match.pe;
    const confidenceMatches=highlightConfidence.checked && match.confidence;
    const all=gapMatches && peMatches && confidenceMatches;
    const name=markMatch(stockChartLink(s),all)+(all?'<small class="all-match">三項符合</small>':'');
    const dist = d===null ? "—" : (d>0 ? `+${d}%` : `${d}%`);
    const y = s.yield_mid>=currentThreshold ? `<span class="badge">${s.yield_mid}%</span>` : s.yield_mid>=currentThreshold-1 ? `<span class="badge warn">${s.yield_mid}%</span>` : `${s.yield_mid}%`;
    const comparisonNotApplicable = (s.confidence_note || '').startsWith('⚠️公式失真警示') || s.avg_yield_5y === 0;
    const impliedPrice = comparisonNotApplicable ? '不適用' : displayMetric(s.implied_price, ' 元');
    const yieldGap = comparisonNotApplicable ? '不適用' : displayMetric(s.yield_gap_pct, '%');
    if(cards) {
      const gapText=d===null?'無法估算目標價':d===0?'現價等於目標價':`現價比目標價${d<0?'低':'高'} ${Math.abs(d)}%`;
      return `<article class="stock-tile">
        <div class="tile-head"><span>${watchButton(s)}${shareCardButton(s)} #${i+1}　${name}</span>${markMatch('信心度'+s.confidence,confidenceMatches)}</div>
        ${s.confidence_note.startsWith('⚠️')?'<small class="all-match">公式失真，請查看算法</small>':''}
        ${bars([['現價',s.price],[currentThreshold+'% 目標',targetFor(s)||null,'mint']],'元')}
        <b class="gap-text">${markMatch(gapText,gapMatches)}</b>
        <div class="tile-numbers"><span>預估殖利率<b>${s.yield_mid}%</b></span><span>5 年平均殖利率<b>${displayMetric(s.avg_yield_5y,'%')}</b></span><span>還原價<b>${impliedPrice}</b></span></div>
        <div class="tile-row">預估股利 ${s.div_low}～${s.div_high} 元 <span>偏離度 ${yieldGap}</span></div>
        <div class="tile-row">${icon('scale')}${markMatch('本益比 '+displayMetric(s.pe,' 倍'),peMatches)}<span>同業 ${displayMetric(s.peer_pe,' 倍')}</span></div>
        <button class="detail-btn" onclick="showDetail('${s.code}')">${icon('chart')} 看算法與圖表</button>
      </article>`;
    }
    return `<tr>
      <td>${i+1}</td><td><div class="watch-name">${watchButton(s)}${shareCardButton(s)}<div>${name}</div></div></td><td class="num mobile-hide">${s.price}</td>
      <td class="num">${s.div_low} - ${s.div_high}元</td><td class="num">${y}</td>
      <td class="num history-value">${displayMetric(s.avg_yield_5y, '%')}</td><td class="num history-value">${impliedPrice}</td>
      <td class="num valuation-value">${markMatch(displayMetric(s.pe, ' 倍'), peMatches)}</td><td class="num valuation-value">${displayMetric(s.peer_pe, ' 倍')}</td>
      <td class="num">${targetFor(s)?targetFor(s)+"元":"—"}</td><td class="num">${markMatch(dist, gapMatches)}</td><td>${markMatch(s.confidence, confidenceMatches)}</td>
      <td class="num">${yieldGap}</td><td><button class="detail-btn" onclick="showDetail('${s.code}')">看算法</button></td>
    </tr>`;
  }).join("");
}

function showDetail(code){
  const s=STOCKS.find(x=>x.code===code); if(!s) return;

  const el=document.getElementById("detail");

  const t=targetFor(s), d=distFor(s);
  el.innerHTML=`<h2 id="reportTitle">${s.name} ${s.code} — 有沒有機會到 ${currentThreshold}%？</h2>
  <p class="share-card-detail-action"><button type="button" class="share-card-detail-btn" data-share-card="${s.code}">產生個股分享卡</button></p>
  <p>${s.confidence_note.startsWith("⚠️") ? s.confidence_note : s.note}</p>
  ${analysis(s)}
  <div class="grid">
    <div class="cell"><span>現價 (${priceAsOf})</span><b>${s.price} 元</b></div>
    <div class="cell"><span>預估股利區間</span><b>${s.div_low} - ${s.div_high} 元</b></div>
    <div class="cell"><span>預估殖利率</span><b>${s.yield_mid}%</b></div>
    <div class="cell"><span>前三季 EPS</span><b>${s.q3_eps} 元</b></div>
    <div class="cell"><span>預估全年 EPS</span><b>${s.full_eps_low} - ${s.full_eps_high} 元</b></div>
    <div class="cell"><span>近 5 年平均殖利率</span><b>${displayMetric(s.avg_yield_5y,'%')}</b></div>
    <div class="cell"><span>近 5 年平均股利（僅供對照）</span><b>${displayMetric(s.avg_div_5y,' 元')}</b></div>
    <div class="cell"><span>還原價</span><b>${(s.confidence_note||'').startsWith('⚠️公式失真警示') ? '不適用（公式失真）' : displayMetric(s.implied_price,' 元')}</b><small>若預估股利成立、且殖利率回到過去 5 年平均，理論價格。</small></div>
    <div class="cell"><span>殖利率偏離度</span><b>${(s.confidence_note||'').startsWith('⚠️公式失真警示') ? '不適用' : displayMetric(s.yield_gap_pct,'%')}</b></div>
  </div>
  ${dividendHistory(s)}
  <p>若預估殖利率高於歷史平均，可能透過股價上漲或未來股利下降而縮小差距。歷史平均不是市場共識，還原價不代表股價會漲到。</p>
  <p><b>算法：</b>${s.confidence_note.startsWith("⚠️") ? s.note : s.confidence_note}</p>
  <p><b>過去配發：</b>${s.payout_history}</p>
  <p><b>填息：</b>${s.fill_days} ｜ <b>信心度：</b>${s.confidence} ｜ <b>${currentThreshold}% 綜合分：</b>${scoreFor(s)} / 100</p>
  <p style="color:#666;font-size:13px">結論：${d===null ? "預估股利為 0，無法用公式估算目標價，今年大機率不配息。" : (s.yield_mid>=currentThreshold ? "以預估中間值看，已達到 "+currentThreshold+"%，但要看信心度與最終公告。" : "以預估中間值看，現價殖利率 "+s.yield_mid+"%，要到 "+currentThreshold+"% 股價需跌到 "+t+" 元附近（離目標 "+(d>0?"+":"")+d+"%）。")}</p>`;
  byId("report").showModal();
  byId("report").scrollTop=0;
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
  });
});
document.getElementById("searchInput").addEventListener("input",(e)=>{
  const q=e.target.value.trim().toLowerCase();
  currentList = !q ? [...STOCKS] : STOCKS.filter(s=>s.code.includes(q) || s.name.toLowerCase().includes(q));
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
