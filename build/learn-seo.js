// /learn/ 可選 seoTitle／seoDesc。有填（去掉空白後還有字）才覆寫文件標題與描述。
// 沒填、空字串、只有空白，都退回 title／desc。邏輯與 noteHeadTitle／noteHeadDesc 相同。
function learnHeadTitle(a) {
  const v = a && a.seoTitle != null ? String(a.seoTitle).trim() : '';
  return v || (a && a.title);
}

function learnHeadDesc(a) {
  const v = a && a.seoDesc != null ? String(a.seoDesc).trim() : '';
  return v || (a && a.desc);
}

module.exports = { learnHeadTitle, learnHeadDesc };
