// Keep all article links in the original Markdown list, including without JS.
(() => {
  const nav = document.getElementById('topic-pagination');
  const list = nav && nav.previousElementSibling;
  if (!list || list.tagName !== 'UL') return;

  const pageSize = 10;
  const items = Array.from(list.children);
  const total = Math.ceil(items.length / pageSize);
  if (total <= 1) return;

  const heading = list.previousElementSibling;
  const prev = nav.querySelector('[rel="prev"]');
  const next = nav.querySelector('[rel="next"]');
  const status = nav.querySelector('[role="status"]');
  list.classList.add('topic-list');

  function setLink(link, page) {
    link.hidden = page < 1 || page > total;
    if (link.hidden) link.removeAttribute('href');
    else link.href = '#topics-' + page;
  }

  // Fragment links support sharing, refresh, and the browser's back button.
  function render() {
    const match = /^#topics-(\d+)$/.exec(location.hash);
    const page = match ? Math.max(1, Math.min(total, Number(match[1]))) : 1;
    const start = (page - 1) * pageSize;
    items.forEach((item, i) => {
      item.hidden = i < start || i >= start + pageSize;
    });
    setLink(prev, page - 1);
    setLink(next, page + 1);
    status.textContent = '第 ' + page + ' / ' + total + ' 页';
    nav.hidden = false;

    if (match && heading && heading.tagName === 'H2') {
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
      heading.scrollIntoView({block: 'start'});
    }
  }

  window.addEventListener('hashchange', render);
  render();
})();
