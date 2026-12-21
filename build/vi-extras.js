const faq=require('./vi-faq');
const etf=require('./vi-etf');
const analytics=require('./analytics');
function faqMarkup(slug){
 const questions=faq[slug];
 const schema={'@context':'https://schema.org','@type':'FAQPage',inLanguage:'vi',mainEntity:questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
 return `<section id="faq"><h2>Câu hỏi thường gặp</h2>${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section><script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}
module.exports={analytics,faqMarkup,etf};
