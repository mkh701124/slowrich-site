(() => {
  const player=document.querySelector('.book-player');
  const zone=player.parentElement;
  const dialog=zone.querySelector('.cinema');
  const find=q=>player.querySelector(q);
  const text=JSON.parse(find('.page-text').textContent);
  const pages=find('.paper-pages'),prev=find('.prev'),next=find('.next');
  const expand=find('.expand'),range=find('input'),jump=find('select');
  const start=document.querySelector('[data-start]');
  const wide=matchMedia('(min-width:760px), (orientation:landscape) and (min-width:520px)');
  const key='slowrich.story.'+player.dataset.book;
  let page=5,first=5,last=5;
  let started=false;
  function trackReading(){
    if(started)return;
    started=true;
    window.srTrack?.('storybook_read',{book_id:player.dataset.book});
  }
  function render(n,remember=true){
    page=Math.max(1,Math.min(text.length,n));
    first=wide.matches && page%2===0?page-1:page;
    last=wide.matches?first+1:first;
    const count=(last===first?first:first+'–'+last)+' / '+text.length;
    const leaves=[];
    for(let i=first;i<=last;i++){
      const img=new Image();
      img.alt='第 '+i+' 頁　'+text[i-1];
      img.width=img.height=960;
      img.draggable=false;
      img.src='pages/p-'+String(i).padStart(2,'0')+'.jpg';
      leaves.push(img);
    }
    pages.replaceChildren(...leaves);
    pages.classList.toggle('double',leaves.length===2);
    find('.book-count').textContent=count;
    range.value=page;
    range.setAttribute('aria-valuetext',count);
    prev.disabled=first===1;
    next.disabled=last===text.length;
    if(remember){
      trackReading();
      try{localStorage.setItem(key,String(page))}catch{zone.querySelector('.player-tip').textContent='這個瀏覽器無法保存進度，仍可正常閱讀。'}
      start.textContent='繼續閱讀 ↓';
    }
  }
  try{
    const saved=Number(localStorage.getItem(key));
    if(Number.isInteger(saved)&&saved>=1&&saved<=text.length){
      page=saved;
      start.textContent='繼續閱讀 ↓';
    }
  }catch{
    zone.querySelector('.player-tip').textContent='左右滑動或按方向鍵翻頁。目前的瀏覽器無法保存進度。';
  }
  render(page,false);
  wide.addEventListener('change',()=>render(page,false));
  prev.onclick=()=>render(first-1);
  next.onclick=()=>render(last+1);
  range.oninput=()=>render(+range.value);
  jump.onchange=()=>{if(jump.value)render(+jump.value);jump.value=''};
  player.onkeydown=e=>{
    if(e.target.matches('input,select')||e.altKey||e.ctrlKey||e.metaKey)return;
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      (e.key==='ArrowLeft'?prev:next).click();
      if(e.target.disabled)player.focus({preventScroll:true});
    }
  };
  let touch=null;
  pages.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  pages.addEventListener('touchcancel',()=>{touch=null});
  pages.addEventListener('touchend',e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    const dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)(dx<0?next:prev).click();
    touch=null;
  },{passive:true});
  function restore(){
    if(player.parentElement===dialog)zone.prepend(player);
    expand.textContent='全螢幕';
    expand.focus({preventScroll:true});
    zone.scrollIntoView({block:'nearest'});
  }
  dialog.onclose=restore;
  document.addEventListener('fullscreenchange',()=>{
    if(!document.fullscreenElement)restore();
  });
  expand.onclick=async()=>{
    if(document.fullscreenElement===player)return document.exitFullscreen();
    if(dialog.open)return dialog.close();
    expand.textContent='退出全螢幕';
    if(document.fullscreenEnabled && player.requestFullscreen){
      try{await player.requestFullscreen();return}catch{}
    }
    // iPhone browsers may only provide native fullscreen for video.
    dialog.append(player);
    dialog.showModal();
    expand.focus();
  };
  function enter(n){
    if(n)render(n);
    player.focus({preventScroll:true});
    zone.scrollIntoView({block:'start'});
  }
  document.querySelector('[data-game]').onclick=()=>enter(29);
  document.querySelectorAll('[data-leaf]').forEach(link=>{
    link.onclick=()=>enter(Number(link.dataset.leaf));
  });
  start.onclick=()=>{
    trackReading();
    enter();
  };
})();
