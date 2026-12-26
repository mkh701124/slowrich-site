const fs = require('node:fs')
module.exports = function latestStories(esc) {
  const file = fs.readdirSync(__dirname).filter(name=>/^\d{4}-\d\d-\d\d\.json$/.test(name)).sort().pop()
  if (!file) return ''
  const date = file.slice(0,10)
  const cards = require('./'+file).map((story,index)=>{
    const id = date+'-'+(index+1)
    return `<a href="{R}family/listen/${id}/">
      <img width="${story.width}" height="${story.height}" src="{R}assets/listen/${id}.jpg" alt="${esc(story.image_alt)}" loading="lazy">
      <strong>${esc(story.primary_keyword)}</strong></a>`
  })
  return `<section class="w family-daily">
    <small>慢慢聽世界　／　五分鐘，聽見全世界</small>
    <h2>今天，和孩子聊什麼？</h2>
    <div class="daily-row">${cards.join('')}</div>
    <div class="daily-links"><a href="https://listen.slowrichnotes.com/?date=${date}">▶ 聽這期故事</a>
    <a href="{R}family/listen/">更多兒童新聞 →</a></div>
  </section>`
}
