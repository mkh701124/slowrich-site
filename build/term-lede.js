// 詞條可選 lede：有填才取代 pagehead 導語。沒填維持「中文 英文：English。plain」。
// token：[[tID|錨字]] 連到 /terms/；[[L:slug|錨字]] 連到 /learn/。其餘文字一律跳脫，不開任意 HTML。
const TOKEN = /\[\[([^\[\]|]+)\|([^\[\]]*)\]\]/g;
const LEARN_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function defaultTermLede(bi, plain) {
  const body = plain == null ? '' : String(plain);
  if (bi && bi.line) return `${esc(bi.line)}。${esc(body)}`;
  return esc(body);
}

function learnLink(id, anchor, { selfId, learnExists, selfLearnSlug, seen, paths }) {
  const learnSlug = id.slice(2).trim();
  const label = selfId || '';
  if (!learnSlug || !LEARN_SLUG.test(learnSlug)) {
    throw new Error('詞條導語連結的入門 slug 不合法：' + label + ' → ' + id);
  }
  if (typeof learnExists !== 'function') throw new Error('詞條導語無法檢查入門文章：' + label + ' → ' + learnSlug);
  if (!learnExists(learnSlug)) throw new Error('詞條導語連到不存在的入門文章：' + label + ' → ' + learnSlug);
  if (selfLearnSlug && learnSlug === selfLearnSlug) throw new Error('詞條導語不可連到自己：' + learnSlug);
  const key = 'L:' + learnSlug;
  if (seen.has(key)) throw new Error('詞條導語同一個入門文章只能連一次：' + label + ' → ' + learnSlug);
  if (!String(anchor).trim()) throw new Error('詞條導語連結缺少錨字：' + label + ' → ' + key);
  seen.add(key);
  paths.push('/learn/' + learnSlug + '/');
  return `<a href="{R}learn/${learnSlug}/">${esc(anchor)}</a>`;
}

// 回傳 { html, paths }。paths 是站內絕對路徑（/terms/<slug>/ 或 /learn/<slug>/）。
function renderTermLede(raw, { selfId, slugFor, learnExists, selfLearnSlug } = {}) {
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
    if (id.startsWith('L:')) {
      html += learnLink(id, anchor, { selfId, learnExists, selfLearnSlug, seen, paths });
      last = m.index + m[0].length;
      continue;
    }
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
function termLedeHtml(term, bi, slugFor, learnExists) {
  const raw = term && term.lede != null ? String(term.lede) : '';
  if (!raw.trim()) {
    return { html: defaultTermLede(bi, term && term.plain), paths: [], custom: false };
  }
  const rendered = renderTermLede(raw, { selfId: term && term.id, slugFor, learnExists });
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
