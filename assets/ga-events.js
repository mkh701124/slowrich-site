/* GA4 P0 custom events. Never send names, emails, or calculator amounts. */
(function () {
  'use strict';

  var PII_KEYS = {
    email: 1, name: 1, username: 1, phone: 1, tel: 1, address: 1,
    amount: 1, target: 1, monthly: 1, value: 1, goal: 1
  };

  function normalizePath(path) {
    var p = path || '/';
    if (p.length > 1 && p.charAt(p.length - 1) !== '/' && p.indexOf('.') === -1) p += '/';
    if (p.slice(-11) === '/index.html') p = p.slice(0, -10) || '/';
    return p;
  }

  function pageLang(path) {
    var p = normalizePath(path);
    if (p.indexOf('/en/') === 0 || p === '/en') return 'en';
    if (p.indexOf('/vi/') === 0 || p === '/vi') return 'vi';
    if (p.indexOf('/id/') === 0 || p === '/id') return 'id';
    return 'zh-TW';
  }

  function contentGroup(path) {
    var p = normalizePath(path);
    if (p === '/' || p === '/en/' || p === '/vi/' || p === '/id/') return 'home';
    if (p.indexOf('/family/save-to-18/') === 0 || p === '/calculators/' || p.indexOf('/calculators/') === 0 || p === '/dividends/' || p.indexOf('/dividends/') === 0) return 'calc';
    if (p === '/family/' || p.indexOf('/family/') === 0 || p.indexOf('/coloring/') === 0) return 'family';
    if (p === '/terms/' || p === '/en/learn/taiwan-stock-market-glossary/' || p === '/vi/tu-dien/' || p === '/id/kamus/') return 'glossary';
    if (p.indexOf('/terms/') === 0) return 'terms';
    if (p.indexOf('/learn/') === 0 || p.indexOf('/en/learn/') === 0 || p.indexOf('/vi/learn/') === 0 || p.indexOf('/id/learn/') === 0) return 'learn';
    if (p.indexOf('/notes/') === 0) return 'notes';
    if (p.indexOf('/lead/') === 0) return 'lead';
    return 'other';
  }

  var debugOnLoad = false;
  try {
    debugOnLoad = new URLSearchParams(location.search).get('ga_debug') === '1';
  } catch (_) {}

  function debugMode() {
    if (debugOnLoad) return true;
    try {
      return new URLSearchParams(location.search).get('ga_debug') === '1';
    } catch (_) {
      return false;
    }
  }

  function canSend() {
    var host = location.hostname;
    return host === 'slowrichnotes.com' || host === 'www.slowrichnotes.com' || debugMode();
  }

  function currentPath() {
    return normalizePath(location.pathname);
  }

  window.srTrack = function (name, params) {
    if (!canSend()) return;
    if (typeof window.gtag !== 'function') return;
    var payload = {};
    var src = params || {};
    for (var key in src) {
      if (!Object.prototype.hasOwnProperty.call(src, key)) continue;
      if (PII_KEYS[key]) continue;
      payload[key] = src[key];
    }
    payload.page_lang = pageLang(location.pathname);
    payload.content_group = contentGroup(location.pathname);
    payload.page_path = location.pathname;
    if (debugMode()) payload.debug_mode = true;
    window.gtag('event', name, payload);
  };

  if (typeof window.gtag !== 'function') return;

  function sameOriginPath(href) {
    try {
      var url = new URL(href, location.href);
      if (url.origin !== location.origin) return '';
      return url.pathname;
    } catch (_) {
      return '';
    }
  }

  function fileName(pathname) {
    var parts = String(pathname || '').split('/');
    return parts[parts.length - 1] || '';
  }

  function resourceFromLink(anchor) {
    var href = anchor.getAttribute('href') || '';
    var path = sameOriginPath(href);
    if (!path) return null;
    var name = fileName(path).toLowerCase();
    var hasDownload = anchor.hasAttribute('download');
    var isPdf = /\.pdf$/i.test(name);
    var isWebp = /\.webp$/i.test(name);
    if (!hasDownload && !isPdf && !isWebp) return null;

    if (name === 'book-1-save.pdf') return { resource_id: 'book-1-save', resource_type: 'coloring_book', file_format: 'pdf', file_variant: 'full' };
    if (name === 'book-2-hongbao.pdf') return { resource_id: 'book-2-hongbao', resource_type: 'coloring_book', file_format: 'pdf', file_variant: 'full' };
    if (name === 'book-3-earn.pdf') return { resource_id: 'book-3-earn', resource_type: 'coloring_book', file_format: 'pdf', file_variant: 'full' };
    if (name === 'book-4-dino.pdf') return { resource_id: 'book-4-dino', resource_type: 'coloring_book', file_format: 'pdf', file_variant: 'full' };
    if (name === 'ledger.pdf') return { resource_id: 'ledger', resource_type: 'ledger', file_format: 'pdf', file_variant: 'full' };
    if (name === 'snowball-pages.pdf') return { resource_id: 'snowball', resource_type: 'storybook', file_format: 'pdf', file_variant: 'mobile' };
    if (name === 'snowball-story.pdf') return { resource_id: 'snowball', resource_type: 'storybook', file_format: 'pdf', file_variant: 'spread' };
    if (name === 'want-pages.pdf') return { resource_id: 'i-want-it', resource_type: 'storybook', file_format: 'pdf', file_variant: 'mobile' };
    if (name === 'want-story.pdf') return { resource_id: 'i-want-it', resource_type: 'storybook', file_format: 'pdf', file_variant: 'spread' };
    if (name === 'atm-pages.pdf') return { resource_id: 'atm', resource_type: 'storybook', file_format: 'pdf', file_variant: 'mobile' };
    if (name === 'atm-story.pdf') return { resource_id: 'atm', resource_type: 'storybook', file_format: 'pdf', file_variant: 'spread' };

    if (isWebp && path.indexOf('/family/money-coloring/images/') === 0) {
      return { resource_id: 'book-1-save', resource_type: 'coloring_page', file_format: 'webp', file_variant: 'single_page' };
    }
    if (isWebp && path.indexOf('/family/money-coloring-hongbao/images/') === 0) {
      return { resource_id: 'book-2-hongbao', resource_type: 'coloring_page', file_format: 'webp', file_variant: 'single_page' };
    }
    if (isWebp && path.indexOf('/family/money-coloring-earn/images/') === 0) {
      return { resource_id: 'book-3-earn', resource_type: 'coloring_page', file_format: 'webp', file_variant: 'single_page' };
    }
    if (isWebp && path.indexOf('/family/money-coloring-dino/images/') === 0) {
      return { resource_id: 'book-4-dino', resource_type: 'coloring_page', file_format: 'webp', file_variant: 'single_page' };
    }
    if (isWebp && path.indexOf('/coloring/dinosaur/') === 0) {
      return { resource_id: 'dino-sheet', resource_type: 'dino_sheet', file_format: 'webp', file_variant: 'single_page' };
    }
    return null;
  }

  function storeFromHref(href) {
    try {
      var host = new URL(href, location.href).hostname.toLowerCase();
      if (host === 'books.com.tw' || host.endsWith('.books.com.tw')) return 'books';
      if (host === 'mamilove.com.tw' || host.endsWith('.mamilove.com.tw')) return 'mamilove';
      if (host === 'kingstone.com.tw' || host.endsWith('.kingstone.com.tw')) return 'kingstone';
    } catch (_) {}
    return '';
  }

  function leadPath(href) {
    var path = sameOriginPath(href);
    if (!path) {
      try {
        var url = new URL(href, location.href);
        if (url.hostname === 'slowrichnotes.com' || url.hostname === 'www.slowrichnotes.com') path = url.pathname;
      } catch (_) {}
    }
    if (!path) return '';
    var p = normalizePath(path);
    if (p === '/lead/' || p === '/lead/oneperson/') return p;
    return '';
  }

  function linkLocation(el) {
    if (el.closest('#success-view') || el.closest('.next')) return 'success';
    if (el.closest('footer')) return 'footer';
    if (el.closest('.leadbox')) return 'cta_box';
    if (el.closest('header') || el.closest('nav') || el.closest('.ui-dock')) return 'nav';
    return 'body';
  }

  function onClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var printBtn = target.closest('button');
    if (printBtn && currentPath().indexOf('/coloring/dinosaur/') === 0) {
      var onclick = printBtn.getAttribute('onclick') || '';
      var match = onclick.match(/printCard\((\d+)\)/);
      if (match) {
        window.srTrack('resource_print', { resource_id: 'dino-sheet', card_index: Number(match[1]) });
        return;
      }
    }

    var anchor = target.closest('a');
    if (!anchor) return;

    var resource = resourceFromLink(anchor);
    if (resource) {
      window.srTrack('resource_download', resource);
      return;
    }

    if (currentPath().indexOf('/family/money-picture-books/') === 0) {
      var store = storeFromHref(anchor.href);
      if (store) {
        var article = anchor.closest('article');
        var bookId = article && article.id ? article.id : '';
        if (bookId) window.srTrack('book_outbound_click', { book_id: bookId, store: store });
        return;
      }
    }

    if (anchor.classList.contains('path') && currentPath() === '/lead/') {
      var pathTarget = anchor.classList.contains('path-family') ? 'family' : 'invest';
      window.srTrack('lead_cta_click', { cta_target: pathTarget, link_location: 'body' });
      return;
    }

    if (anchor.classList.contains('next-btn')) {
      var nextHref = sameOriginPath(anchor.getAttribute('href') || '') || '';
      var nextPath = normalizePath(nextHref);
      var nextTarget = nextPath.indexOf('/family/') === 0 ? 'family_after_submit' : 'learn';
      window.srTrack('lead_cta_click', { cta_target: nextTarget, link_location: 'success' });
      return;
    }

    if (leadPath(anchor.getAttribute('href') || '')) {
      window.srTrack('lead_cta_click', { cta_target: 'lead_page', link_location: linkLocation(anchor) });
    }
  }

  document.addEventListener('click', onClick, true);

  function calcConfig() {
    var p = currentPath();
    if ((p === '/' || p === '/index.html') && document.getElementById('goal-calc') && document.getElementById('goal-out')) {
      return { id: 'goal_million', root: document.getElementById('goal-calc') };
    }
    if (p.indexOf('/family/save-to-18/') === 0 && document.getElementById('calc-out')) {
      return { id: 'save_to_18', root: document.getElementById('calc-panel') || document.getElementById('calc-out').parentNode };
    }
    if (p === '/en/' && document.getElementById('calculator')) {
      return { id: 'en_goal', root: document.getElementById('calculator') };
    }
    if (p === '/vi/' && document.getElementById('calculator')) {
      return { id: 'vi_goal', root: document.getElementById('calculator') };
    }
    if (p === '/id/' && document.getElementById('calculator')) {
      return { id: 'id_goal', root: document.getElementById('calculator') };
    }
    return null;
  }

  function calcMode(id) {
    if (id === 'goal_million') {
      var pay = document.getElementById('goal-mode-pay');
      return pay && pay.getAttribute('aria-pressed') === 'true' ? 'pay' : 'time';
    }
    if (id === 'save_to_18') {
      var goal = document.getElementById('mode-goal');
      return goal && goal.getAttribute('aria-pressed') === 'true' ? 'goal' : 'fv';
    }
    var pressed = document.querySelector('#calculator [data-mode][aria-pressed="true"]');
    if (pressed && (pressed.getAttribute('data-mode') === 'pay' || pressed.getAttribute('data-mode') === 'time')) {
      return pressed.getAttribute('data-mode');
    }
    return '';
  }

  function hasValidResult(id) {
    if (id === 'goal_million') {
      var out = document.getElementById('goal-out');
      if (!out || !out.dataset.mode) return false;
      var timeEl = document.getElementById('goal-time');
      var monthlyEl = document.getElementById('goal-monthly');
      var shown = out.dataset.mode === 'pay' ? monthlyEl : timeEl;
      return !!(shown && shown.textContent && shown.textContent !== '—');
    }
    if (id === 'save_to_18') {
      var calcOut = document.getElementById('calc-out');
      var fv = document.getElementById('calc-fv');
      return !!(calcOut && calcOut.dataset.mode && fv && /\d/.test(fv.textContent || ''));
    }
    if (id === 'en_goal') {
      var answer = document.getElementById('answer');
      var error = document.getElementById('error');
      var result = document.getElementById('result');
      return !!(answer && !answer.hidden && error && error.hidden && result && result.textContent);
    }
    var summary = document.getElementById('summary');
    return !!(summary && summary.querySelector('strong'));
  }

  function bindCalculator() {
    var spec = calcConfig();
    if (!spec || !spec.root) return;
    var interacted = false;
    var sent = false;

    function maybeSend() {
      if (!interacted || sent) return;
      if (!hasValidResult(spec.id)) return;
      sent = true;
      var params = { calculator_id: spec.id };
      var mode = calcMode(spec.id);
      if (mode) params.calc_mode = mode;
      window.srTrack('calculator_use', params);
    }

    function onInteract(e) {
      if (!e.isTrusted) return;
      if (!spec.root.contains(e.target)) return;
      interacted = true;
      setTimeout(maybeSend, 0);
    }

    spec.root.addEventListener('input', onInteract, true);
    spec.root.addEventListener('click', onInteract, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindCalculator);
  else bindCalculator();
})();
