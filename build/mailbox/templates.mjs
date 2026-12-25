export const brand='慢慢的新書信箱'
export const book={slug:'three-pockets',title:'慢慢的三個口袋',intro:'一枚金幣想買風車，一枚想存起來，還有一枚想和好朋友分享。可是，慢慢只有一個口袋。你猜，她會怎麼辦？',question:'如果你有三個口袋，你想幫它們取什麼名字？'}
export function frame(site,title,copy,button,url,footer='',image='mailbox/story.jpg'){
 return `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>${title}</title><body style="margin:0;background:#f5eddb;color:#214435;font:17px/1.8 system-ui"><div style="max-width:550px;margin:0 auto;padding:22px 12px">
 <div style="border-radius:22px;background:#fffaf0;text-align:center;overflow:hidden;border:1px solid #e5d5b7">
 <div style="letter-spacing:3px;padding:15px;color:#924328;font-weight:bold">✉　${brand}</div>
 <img style="display:block;width:100%;max-width:${image.startsWith('mailbox')?550:320}px;height:auto;margin:auto" width="${image.startsWith('mailbox')?550:320}" alt="${title}" src="${site}/family/storybooks/${image}">
 <div style="padding:12px 24px 25px"><h1 style="font:700 24px/1.45 serif;text-wrap:balance">${title.replace('，','，<br>')}</h1><div style="text-align:left">${copy}</div>
 ${button?`<a href="${url}" style="display:inline-block;background:#21563f;padding:12px 23px;border-radius:30px;color:white;text-decoration:none;font-weight:bold">${button}</a>`:''}
 <div style="font-size:14px;margin-top:18px;color:#735844">${footer}</div></div></div></div></body></html>`
}
export function letter(env,reader,link){
 const release=!!link
 const subject=release?'慢慢有新故事了！《'+book.title+'》':'慢慢有一封信，想寄給你'
 const url=release?env.BASE+'/read/'+link:env.BASE+'/confirm/'+reader.confirmKey
 const stop=reader.stopKey?env.BASE+'/stop/'+reader.stopKey:''
 const lines=release?['嗨，我是慢慢。',book.intro,'讀完後，可以問問孩子',book.question]:['你好，我是慢慢。','謝謝你，願意陪孩子慢慢長大。以後有新繪本，我就寫信邀你們一起來讀。','請在 24 小時內打開下方連結，確認收信，領取我畫給你的小小明信片。']
 const label=release?'和孩子一起讀新繪本':'確認信箱，領取明信片'
 const note=release?'你曾在慢慢變有錢訂閱新繪本通知。':'如果你沒有提出申請，忽略這封信即可。'
 return {subject,text:[subject,...lines,label,url,note,stop?'取消訂閱 '+stop:''].join('\n\n'),html:frame(env.SITE,release?'《'+book.title+'》':'下一本故事，也想和你一起讀。',lines.map(x=>'<p>'+x+'</p>').join(''),label,url,note+(stop?' <a href="'+stop+'">取消訂閱</a>':''),release?book.slug+'/pages/p-01.jpg':undefined),...(stop?{headers:{'List-Unsubscribe':'<'+stop+'>','List-Unsubscribe-Post':'List-Unsubscribe=One-Click'}}:{})}
}
