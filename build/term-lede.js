// 詞條可選 lede：有填才取代 pagehead 導語。沒填維持「中文 英文：English。plain」。
// token 只有 [[tID|錨字]]。其餘文字一律跳脫，不開任意 HTML。
const TOKEN = /\[\[([^\[\]|]+)\|([^\[\]]*)\]\]/g;

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function defaultTermLede(bi, plain) {
  const body = plain == null ? '' : String(plain);
  if (bi && bi.line) return `${esc(bi.line)}。${esc(body)}`;
  return esc(body);
}

// 回傳 { html, paths }。paths 是站內絕對路徑（/terms/<slug>/）。
function renderTermLede(raw, { selfId, slugFor }) {
  const text = raw == null ? '' : String(raw);
  const seen = new Set();
  const paths = [];
  let html = '';
  let last = 0;
  const re = new RegExp(TOKEN.source, 'g');
  let m;
  while ((m = re.exec(text))) {
    html += esc(text.slice(last, m.index));
    const id = m[1].trim();
    const anchor = m[2];
    if (!id) throw new Error('詞條導語連結缺少詞條 id：' + (selfId || ''));
    const slug = slugFor ? slugFor(id) : '';
    if (!slug) throw new Error('詞條導語連到不存在的詞條：' + (selfId || '') + ' → ' + id);
    if (selfId && id === selfId) throw new Error('詞條導語不可連到自己：' + selfId);
    if (seen.has(id)) throw new Error('詞條導語同一個詞條只能連一次：' + (selfId || '') + ' → ' + id);
    if (!String(anchor).trim()) throw new Error('詞條導語連結缺少錨字：' + (selfId || '') + ' → ' + id);
    seen.add(id);
    const path = '/terms/' + slug + '/';
    paths.push(path);
    html += `<a href="{R}terms/${slug}/">${esc(anchor)}</a>`;
    last = m.index + m[0].length;
  }
  html += esc(text.slice(last));
  return { html, paths };
}

// custom 為 false 代表這頁沒填 lede，導語與改版前相同。
function termLedeHtml(term, bi, slugFor) {
  const raw = term && term.lede != null ? String(term.lede) : '';
  if (!raw.trim()) {
    return { html: defaultTermLede(bi, term && term.plain), paths: [], custom: false };
  }
  const rendered = renderTermLede(raw, { selfId: term && term.id, slugFor });
  return { html: rendered.html, paths: rendered.paths, custom: true };
}

function normTermPath(p) {
  let s = String(p || '').trim();
  if (!s.startsWith('/')) s = '/' + s;
  s = s.replace(/\/{2,}/g, '/');
  if (!s.endsWith('/')) s += '/';
  return s;
}

// 導語連結、延伸閱讀、相關名詞：同一路徑在該頁只能出現一次。
function assertUniqueTermLinks(label, paths) {
  const seen = new Set();
  for (const p of paths) {
    const n = normTermPath(p);
    if (seen.has(n)) throw new Error('同一頁的導語、延伸閱讀或相關名詞出現重複網址：' + label + ' → ' + n);
    seen.add(n);
  }
}

module.exports = {
  esc,
  defaultTermLede,
  renderTermLede,
  termLedeHtml,
  assertUniqueTermLinks,
  normTermPath,
};
