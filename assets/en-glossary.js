const query=document.querySelector('#tw-query');
const entries=[...document.querySelectorAll('#tw-list dt')];
query.oninput=()=>{
 const q=query.value.trim().toLowerCase();
 let count=0;
 for(const term of entries){
  const detail=term.nextElementSibling;
  const match=(term.textContent+' '+detail.textContent).toLowerCase().includes(q);
  term.hidden=detail.hidden=!match;
  if(match)count++;
 }
 document.getElementById('tw-count').textContent=count?count+' of '+entries.length+' terms':'No matching term. Try a shorter word.';
};
query.oninput();
