document.querySelectorAll('.tw-share').forEach(button=>{
 button.onclick=async()=>{
  const {link,ask,tell}=button.dataset
  const text='阿公阿嬤，我今天聽到一個故事。'+tell+'\n想問問你們，'+ask+'\n有空一起聽，晚上再告訴我吧！'
  const status=button.nextElementSibling
  try{
   if(navigator.share)return await navigator.share({title:'慢慢聽世界',text,url:link})
   await navigator.clipboard.writeText(text+'\n'+link)
   status.textContent=' 已複製問題和免費故事連結'
  }catch(error){
   if(error.name!=='AbortError')status.textContent=text+' '+link
  }
 }
})
