(() => {
  const shelf = document.querySelector('.shelf');
  const filters = shelf.querySelector('.filters');
  const ages = [...filters.querySelectorAll('[data-age]')];
  const topic = filters.querySelector('select');
  const entries = [...shelf.querySelectorAll('.shelf-list article')];
  const empty = shelf.querySelector('#empty');
  function filterBooks() {
    const age = filters.querySelector('[aria-pressed=true]').dataset.age;
    let count = 0;
    for (const item of entries) {
      const matchesAge = age === 'all' || item.dataset.ages.split(' ').includes(age);
      const matchesTopic = topic.value === 'all' || item.dataset.topics.split(' ').includes(topic.value);
      item.hidden = !(matchesAge && matchesTopic);
      if (!item.hidden) count++;
    }
    empty.hidden = count > 0;
    shelf.querySelector('#count').textContent = '共 ' + count + ' 本';
  }
  function chooseAge(selected) {
    ages.forEach(btn => btn.setAttribute('aria-pressed', String(btn === selected)));
    filterBooks();
  }
  ages.forEach(btn => btn.addEventListener('click', () => chooseAge(btn)));
  topic.addEventListener('change', filterBooks);
  empty.querySelector('button').addEventListener('click', () => {
    topic.value = 'all';
    chooseAge(ages[0]);
    ages[0].focus();
  });
  filters.hidden = false;
  filterBooks();
  // 年齡表可以連到目前篩選條件以外的書。
  shelf.querySelector('#age-table').addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && document.getElementById(link.hash.slice(1))?.hidden) {
      topic.value = 'all';
      chooseAge(ages[0]);
    }
  });
  const reader = shelf.querySelector('.spreads');
  const nav = shelf.querySelector('.turn');
  const [prev, next] = nav.querySelectorAll('button');
  const total = reader.children.length;
  const caption = shelf.querySelector('.read-aloud');
  function current() { return Math.min(total - 1, Math.max(0, Math.round(reader.scrollLeft / (reader.clientWidth || 1)))); }
  function update() {
    const index = current();
    prev.disabled = index <= 0;
    next.disabled = index >= total - 1;
    const text = reader.children[index].alt;
    if (caption.textContent !== text) caption.textContent = text;
    const label = '試讀 ' + (index + 1) + ' / ' + total;
    if (nav.querySelector('span').textContent !== label) nav.querySelector('span').textContent = label;
  }
  function turn(delta) {
    reader.scrollTo({left:(current()+delta)*reader.clientWidth,
      behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  nav.hidden = false;
  reader.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  prev.addEventListener('click', () => turn(-1));
  next.addEventListener('click', () => turn(1));
  reader.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      turn(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  update();
})();

// 從推薦頁進館或選書，僅記錄站內書籍代號與入口。
document.querySelector('.shelf').addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || link.origin !== location.origin) return;
  const match = link.pathname.match(/^\/family\/storybooks\/(?:([a-z-]+)\/)?$/);
  if (!match) return;
  const group = link.closest('.welcome, .questions, #snowball, #age-table, .closing, .snow-return');
  window.srTrack?.(match[1] ? 'storybook_click' : 'library_click', {
    book_id: match[1] || 'library',
    link_location: group?.id || (group?.classList.contains('snow-return') ? 'footer' : group?.classList[0]) || 'other'
  });
});
