(() => {
  const filters = document.querySelector('.filters');
  const works = [...document.querySelectorAll('.work')];
  const status = document.getElementById('filter-status');
  if (!filters || !works.length) return;
  filters.hidden = false;
  function applyFilter(value) {
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === value));
    });
    let visible = 0;
    works.forEach(work => {
      work.hidden = value !== 'all' && work.dataset.category !== value;
      if (!work.hidden) visible++;
    });
    status.textContent = `${visible} research projects shown.`;
  }
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (button) applyFilter(button.dataset.filter);
  });
  // A deep link must remain usable after filtering.
  function revealHashTarget() {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target?.classList.contains('work') && target.hidden) {
      applyFilter('all');
      target.scrollIntoView({ block: 'start' });
    }
  }
  window.addEventListener('hashchange', revealHashTarget);
  revealHashTarget();
})();
