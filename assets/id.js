(()=>{
 const el=id=>document.getElementById(id);
 if(el('lookup')){
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').trim();
  const entries=[...document.querySelectorAll('.dict dl div')];
  const search=()=>{
   const q=normalize(el('lookup').value);
   let n=0;
   for(const row of entries){
    row.hidden=!normalize(row.textContent).includes(q);
    if(!row.hidden)n++;
   }
   el('count').textContent=n?n+' / '+entries.length+' istilah':'Tidak ditemukan. Coba kata yang lebih pendek.';
  };
  el('lookup').oninput=search;
  document.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>{el('lookup').value=b.dataset.term;search()});
  search();
 }
 if(!el('calculator'))return;
 const api=window.slowRichGoal;
 const fmt=n=>n.toLocaleString('id-ID');
 const money=n=>fmt(n)+' NT$';
 const read=id=>{
  const s=el(id).value.trim();
  return /^(?:\d+|\d{1,3}([., ])\d{3}(?:\1\d{3})*)$/.test(s)?Number(s.replace(/[., ]/g,'')):NaN;
 };
 const inputs=['amount','goal'];
 let time=true;
 function plot(s,rate){
  const max=Math.max(s.value,s.contributed);
  const y=n=>114-102*n/max;
  const monthly=s.contributed/s.months;
  const points=Array.from({length:61},(_,i)=>[72+3.8*i,y(api.futureValue(monthly,rate,s.months*i/60))].join(',')).join(' ');
  el('growth').innerHTML=[0,.5,1].map(f=>`<path stroke="#c4d5c6" d="M72 ${y(f*max)}h228"/><text x="66" y="${y(f*max)+4}" text-anchor="end">${fmt(Math.round(f*max))}</text>`).join('')+
   `<polyline points="${points}" stroke="#174f40" fill="none" stroke-width="2.5"/><path stroke="#974328" stroke-width="2" stroke-dasharray="5 3" d="M72 114L300 ${y(s.contributed)}"/><text x="72" y="132">0</text><text x="300" y="132" text-anchor="end">${fmt(s.months)} bulan</text>`;
 }
 function render(){
  const target=read('goal'),monthly=read('amount'),years=el('years').valueAsNumber,annualRate=el('rate').valueAsNumber/100;
  const valid=n=>Number.isInteger(n)&&n>0&&n<=1e8;
  document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.rate===el('rate').valueAsNumber)));
  const chart=el('growth'),key=document.querySelector('.key'),out=el('summary');
  function error(msg){out.textContent=msg;chart.style.display='none';key.hidden=true}
  if(!valid(target)||time&&!valid(monthly))return error('Masukkan bilangan bulat dari 1 hingga 100.000.000 NT$.');
  if(!time&&(!Number.isInteger(years)||years<1||years>40))return error('Masukkan 1 sampai 40 tahun dalam bilangan bulat.');
  if(!Number.isFinite(annualRate)||!el('rate').validity.valid)return error('Gunakan angka −10% hingga 15% dengan maksimal dua desimal.');
  const s=time?api.reachTarget({target,monthly,annualRate}):api.monthlyForYears({target,years,annualRate});
  if(!s.ok)return error('Target belum tercapai dalam batas simulasi. Coba naikkan setoran bulanan.');
  const duration=[s.years&&s.years+' tahun',s.remMonths&&s.remMonths+' bulan'].filter(Boolean).join(' ');
  out.innerHTML=`${time?'Perkiraan waktu':'Setoran per bulan'}<strong>${time?duration:money(s.monthly)}</strong>Perkiraan saldo <b>${money(s.value)}</b><br>Total setoran <b>${money(s.contributed)}</b>${!time&&s.value!==target?'<br>Setelah pembulatan, saldo '+(s.value>target?'lebih ':'kurang ')+money(Math.abs(s.value-target))+' dari target.':''}`;
  chart.style.display='block';key.hidden=false;plot(s,annualRate);
 }
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
  time=b.dataset.mode==='time';
  el('amount').parentElement.hidden=!time;el('years').parentElement.hidden=time;
  document.querySelectorAll('[data-mode]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
  render();
 });
 document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{el('rate').value=b.dataset.rate;render()});
 document.querySelectorAll('#calculator input').forEach(input=>{
  input.oninput=render;
  if(inputs.includes(input.id))input.onblur=()=>{const n=read(input.id);if(Number.isSafeInteger(n))input.value=fmt(n)};
 });
 render();
})();
