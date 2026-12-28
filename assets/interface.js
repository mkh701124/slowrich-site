(() => {
  const script = document.currentScript;
  const root = new URL('../',script.src);
  const path = script.dataset.path;
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const menu = $('#navtoggle'), more = $('#ui-more');
  // Enhance the existing static family link, including hand-authored pages.
  const family = $('.top nav > a[href$="/family/"]');
  if(family){
    const group=document.createElement('details'), summary=document.createElement('summary');
    const links=document.createElement('div');
    summary.textContent='親子專區';
    family.replaceWith(group);
    family.textContent='親子專區首頁';
    links.append(family);
    for(const [href,label] of [['listen/','兒童新聞故事'],['listen/taigi/','台語故事・祖孫聊天卡'],['storybooks/','理財繪本'],['money-picture-books/','兒童繪本推薦'],['money-coloring/','理財著色本']]){
      const a=document.createElement('a');
      a.href=new URL('family/'+href,root).href;
      a.textContent=label;
      if(path==='family/'+href||(href==='listen/'&&path.startsWith('family/listen/')&&!path.startsWith('family/listen/taigi/'))||(href==='listen/taigi/'&&path.startsWith('family/listen/taigi/')))a.setAttribute('aria-current','page');
      links.append(a);
    }
    group.append(summary,links);
  }
  const groups = all('.top nav details');
  function closeNav() {
    menu.checked=false;
    more.setAttribute('aria-expanded','false');
    groups.forEach(g=>g.open=false);
  }
  menu.onchange=()=>more.setAttribute('aria-expanded',String(menu.checked));
  more.onclick=()=>{menu.checked=!menu.checked;menu.onchange()};
  groups.forEach(g=>g.ontoggle=()=>{
    if(g.open)groups.forEach(other=>{if(g!==other) other.open=false});
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('.top,#ui-more') || e.target.closest('.top a')) closeNav();
    if(!e.target.closest('.top nav details'))groups.forEach(g=>g.open=false);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape') closeNav()});

  const local = {};
  let persistent=true;
  function get(key) {
    if(key in local)return local[key];
    try {
      const value=JSON.parse(localStorage.getItem('slowrich.'+key));
      if(Array.isArray(value))return local[key]=value.filter(x=>typeof x==='string');
    } catch {persistent=false}
    return local[key]=[];
  }
  function set(key,value) {
    local[key]=value;
    try {localStorage.setItem('slowrich.'+key,JSON.stringify(value))}
    catch {persistent=false}
  }
  function toggle(key,value){
    const before=get(key);
    set(key,before.includes(value)?before.filter(x=>x!==value):[value,...before]);
  }
  window.addEventListener('storage',e=>{
    if(!e.key?.startsWith('slowrich.'))return;
    delete local[e.key.slice('slowrich.'.length)];
    updateProgress();
    refreshReader();
    if(dialog.open)results();
  });
  const article=$('.read-tools ~ article.prose');
  let refreshReader=()=>{};
  if(article){
    set('recent',[path,...get('recent').filter(x=>x!==path)].slice(0,20));
    function update(){
      const saved=get('saved').includes(path), large=get('font').includes('large');
      $('#ui-save').setAttribute('aria-pressed',String(saved));
      $('#ui-save').lastChild.textContent=saved?'已收藏':'收藏';
      $('#ui-size').setAttribute('aria-pressed',String(large));
      article.classList.toggle('large-print',large);
    }
    refreshReader=update;
    update();
    $('#ui-save').onclick=()=>{toggle('saved',path);update()};
    $('#ui-size').onclick=()=>{toggle('font','large');update()};
    $('#ui-share').onclick=async e=>{
      const url=new URL(path,root).href;
      try{
        if(navigator.share)await navigator.share({title:document.title,url});
        else {
          await navigator.clipboard.writeText(url);
          const b=$('#ui-share');b.lastChild.textContent='已複製';
          setTimeout(()=>b.lastChild.textContent='分享',1800);
        }
      }catch(error){if(error.name!=='AbortError')window.prompt('複製文章連結',url)}
    };
    const headings=[...article.querySelectorAll('h2,dl.term dt')].filter(h=>!['相關名詞','延伸閱讀'].includes(h.textContent));
    if(headings.length>=2){
      const toc=document.createElement('details');
      toc.className='ui-toc';
      toc.innerHTML='<summary>這篇看什麼？</summary>';
      headings.forEach((h,i)=>{
        h.id ||= 'read-part-'+i;
        const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;
        toc.append(a);
      });
      $('.read-tools').after(toc);
    }
  }
  function updateProgress(){
    const done=get('done');
    const inputs=all('[data-done]');
    inputs.forEach(b=>b.checked=done.includes(b.dataset.done));
    if($('#trail-count')){
      const n=inputs.filter(b=>b.checked).length;
      $('.trail progress').value=n;
      $('#trail-count').textContent=n===5?'五站完成！':n+' / 5';
    }
  }
  all('[data-done]').forEach(b=>b.onchange=()=>{toggle('done',b.dataset.done);updateProgress()});
  updateProgress();
  window.addEventListener('pageshow',e=>{
    if(!e.persisted)return;
    for(const key of Object.keys(local))delete local[key];
    updateProgress();refreshReader();
    if(dialog.open)results();
  });
  const bar=$('#read-progress'),topButton=$('#ui-top');
  function onScroll(){
    topButton.hidden=window.scrollY<640;
    if(article){
      const bounds=article.getBoundingClientRect();
      bar.style.transform='scaleX('+Math.max(0,Math.min(1,(innerHeight-bounds.top)/bounds.height))+')';
    }
  }
  topButton.onclick=()=>window.scrollTo(0,0);
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);onScroll();
  const dialog=$('#library'),input=$('#lib-input'),info=$('#lib-info'),list=$('#lib-list');
  let mode,request;
  function catalog(){
    if(!request)request=fetch(new URL('assets/library.json',root)).then(r=>{
      if(!r.ok)throw Error('catalog');
      return r.json();
    }).catch(e=>{request=null;throw e});
    return request;
  }
  async function results(){
    list.replaceChildren();
    info.textContent='讀取中…';
    try{
      const data=await catalog();
      const q=input.value.trim().toLowerCase().split(/\s+/);
      const items=mode==='search'?data.filter(x=>q.every(term=>[x.group,x.title,x.desc,x.path,...(x.aliases||[])].join(' ').toLowerCase().includes(term)))
        :get(mode).map(key=>data.find(x=>x.path===key)).filter(Boolean);
      list.replaceChildren();
      info.textContent=mode==='search'?(items.length?'找到 '+items.length+' 筆':'找不到結果，試試其他關鍵字。')
        :(persistent?'僅保存在此瀏覽器。':'瀏覽器限制儲存，離開後不會保留。')+(items.length?'':mode==='saved'?'在文章或名詞頁按「收藏」就能加入。':'還沒有閱讀紀錄。');
      items.forEach(item=>{
        const link=document.createElement('a'),tag=document.createElement('small');
        link.href=new URL(item.path,root).href;
        tag.textContent=item.group;link.append(tag,item.title);list.append(link);
      });
    }catch{info.textContent='目前無法載入，請稍後再試。'}
  }
  all('[data-open]').forEach(button=>button.onclick=()=>{
    closeNav();mode=button.dataset.open;
    all('#library [data-open]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.open===mode)));
    input.hidden=mode!=='search';$('#clear-recent').hidden=mode!=='recent';
    if(!dialog.open)dialog.showModal();
    list.scrollTop=0;
    dialog.querySelector('[aria-pressed=true]').focus();
    if(!input.hidden)input.focus();
    results();
  });
  input.oninput=results;
  $('#lib-close').onclick=()=>dialog.close();
  $('#clear-recent').onclick=()=>{set('recent',[]);results()};
  if(article && !path.startsWith('terms/')){
    catalog().then(data=>{
      const prose=[...article.querySelectorAll('p,li,h2')].map(x=>x.textContent).join(' ');
      const terms=data.filter(x=>x.name && prose.includes(x.name)).slice(0,6);
      if(!terms.length)return;
      const box=document.createElement('details');
      box.className='ui-toc glossary-quick';
      box.innerHTML='<summary>文中名詞速查</summary>';
      for(const term of terms){
        const row=document.createElement('div'),a=document.createElement('a');
        a.href=new URL(term.path,root).href;
        a.textContent=term.name+' ↗'; row.append(a,term.plain);box.append(row);
      }
      article.before(box);
    }).catch(()=>{});
  }
  const daily=$('#daily-term');
  if(daily)catalog().then(data=>{
    const terms=data.filter(x=>/^terms\/[^/]+\/$/.test(x.path));
    const item=terms[Math.floor((Date.now()+28800000)/86400000)%terms.length];
    daily.href=new URL(item.path,root).href;
    daily.querySelector('b').textContent=item.name+' →';
  }).catch(()=>{});
})();
