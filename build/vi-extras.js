const faq=require('./vi-faq');
const etf=require('./vi-etf');
const analytics=`<script>
if(location.hostname==='slowrichnotes.com'||location.hostname==='www.slowrichnotes.com'){
 const tag=document.createElement('script');
 tag.async=true;
 tag.src='https://www.googletagmanager.com/gtag/js?id=G-THWY4LWZ07';
 document.head.appendChild(tag);
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());
 window.gtag('config','G-THWY4LWZ07');
}
</script>`;
function faqMarkup(slug){
 const questions=faq[slug];
 const schema={'@context':'https://schema.org','@type':'FAQPage',inLanguage:'vi',mainEntity:questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
 return `<section id="faq"><h2>Câu hỏi thường gặp</h2>${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section><script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}
module.exports={analytics,faqMarkup,etf};
