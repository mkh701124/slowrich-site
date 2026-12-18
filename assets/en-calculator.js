(() => {
 const api=window.slowRichGoal;
 const el=id=>document.getElementById(id);
 const money=v=>'NT$'+v.toLocaleString('en-US');
 function duration(n,short=false){
   const y=Math.floor(n/12),m=n%12;
   return [y?y+(short?'y':y===1?' year':' years'):'',m?m+(short?'m':m===1?' month':' months'):''].filter(Boolean).join(' ');
 }
 let time=true;
 function draw(s,monthly,rate){
   const scale=Math.max(1,s.value,s.contributed);
   const y=v=>(134-v/scale*126).toFixed(2);
   const steps=Math.min(s.months,100);
   let curve='M0 134';
   for(let i=1;i<=steps;i++){
     const m=Math.round(i*s.months/steps);
     curve+=' L'+(400*m/s.months).toFixed(2)+' '+y(api.futureValue(monthly,rate,m));
   }
   el('balance').setAttribute('d',curve);
   el('area').setAttribute('d',curve+' L400 134Z');
   el('principal').setAttribute('d','M0 134 L400 '+y(s.contributed));
   el('end').textContent=duration(s.months);
   el('curve').hidden=false;
 }
 function render(){
   const target=api.parseGoalMoney(el('target').value).value;
   const monthly=api.parseGoalMoney(el('amount').value).value;
   const years=api.parseGoalYears(el('years').value).value;
   const rate=el('rate').valueAsNumber;
   const annualRate=rate/100;
   document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.rate)===rate)));
   el('comparison').hidden=!target;
   if(target)el('comparison').querySelector('tbody').innerHTML=api.compareRows(target).map(r=>`<tr><th>${money(r.amount)}</th>${r.cells.map(c=>`<td>${c.months?duration(c.months,true):'Out of range'}</td>`).join('')}</tr>`).join('');
   function fail(msg){el('answer').hidden=true;el('error').hidden=false;el('error').textContent=msg}
   if(!target||(time&&!monthly))return fail('Enter whole Taiwan dollar amounts from 1 to 100,000,000.');
   if(!time&&!years)return fail('Choose a whole number of years from 1 to 40.');
   if(!Number.isFinite(rate)||!el('rate').validity.valid)return fail('Enter a return from −10% to 15% with up to two decimal places.');
   const s=time?api.reachTarget({target,monthly,annualRate}):api.monthlyForYears({target,years,annualRate});
   if(!s.ok)return fail('The goal is out of reach in this scenario. Try a larger monthly amount or a smaller goal.');
   el('error').hidden=true;el('answer').hidden=false;
   el('question').textContent=time?'Estimated time to goal':'Estimated monthly contribution';
   el('result').textContent=time?duration(s.months):money(s.monthly);
   el('value').textContent=money(s.value);
   el('paid').textContent=money(s.contributed);
   el('gap').textContent=s.gap?money(Math.abs(s.gap))+(s.gap>0?' above':' below')+' contributions':'Value equals contributions';
   const deposit=time?monthly:s.monthly;
   el('explain').textContent=money(deposit)+' per month for '+duration(s.months)+' at '+rate+'% per year.'+
    (time?'':' Rounded to whole dollars. '+(s.targetGap?money(Math.abs(s.targetGap))+(s.targetGap>0?' over':' short of')+' your goal.':'Exactly on target.'));
   draw(s,deposit,annualRate);
 }
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
   time=b.dataset.mode==='time';
   document.querySelectorAll('[data-mode]').forEach(other=>other.setAttribute('aria-pressed',String(b===other)));
   el('amount-field').hidden=!time;el('years-field').hidden=time;render();
 });
 document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{el('rate').value=b.dataset.rate;render()});
 for (const id of ['amount','target']) {
   const field=el(id);
   function format() {
     const n=api.parseGoalMoney(field.value).value;
     if(n)field.value=n.toLocaleString('en-US');
   }
   format();
   field.addEventListener('focus',()=>{field.value=field.value.replaceAll(',','')});
   field.addEventListener('blur',format);
 }
 el('en-fields').oninput=render;
 render();
})();
