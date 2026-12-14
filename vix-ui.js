/* Navigation and display only. Read amounts as formatted by the calculator. */
(() => {
  const el = id => document.getElementById(id);
  const more = el('more');
  const links = [...document.querySelectorAll('.nav-pill')];
  const total = el('hero-with-gift');
  const sections = [...new Set(links.map(a => el(a.hash.slice(1))))];
  function syncResult() {
    const valid = !el('result-body').hidden;
    el('mini-total').textContent = valid ? total.textContent + ' đ' : '—';
    for (const link of links) {
      if (link.hash === '#strategy-panel') {
        if (valid) link.removeAttribute('aria-disabled');
        else link.setAttribute('aria-disabled', 'true');
      }
    }
  }
  new MutationObserver(syncResult).observe(total, { childList: true });
  syncResult();
  function fitAmount(input) {
    input.style.removeProperty('font-size');
    if (input.scrollWidth > input.clientWidth) input.style.fontSize = '16px';
  }
  const inputs = [...document.querySelectorAll('.money-wrap input')];
  for (const input of inputs) input.addEventListener('input', () => fitAmount(input));
  const fields = new ResizeObserver(() => inputs.forEach(fitAmount));
  inputs.forEach(input => fields.observe(input));
  document.querySelector('.control-console').addEventListener('click', () => inputs.forEach(fitAmount));
  function closeMenu() {
    more.open = false;
    more.querySelector('summary').focus({ preventScroll: true });
  }
  document.addEventListener('keydown', e => {
    if (more.open && e.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', e => {
    if (!more.contains(e.target) || e.target.closest('a')) more.open = false;
  });
  more.addEventListener('focusout', e => {
    if (e.relatedTarget && !more.contains(e.relatedTarget)) more.open = false;
  });
  for (const a of links) {
    a.addEventListener('click', e => {
      if (a.getAttribute('aria-disabled')) {
        e.preventDefault();
        el('amount').focus();
        return;
      }
      const target = el(a.hash.slice(1));
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    });
  }
  let pending = false;
  function markLocation() {
    pending = false;
    const at = Math.min(180, innerHeight * .32);
    const showing = sections.filter(s => !s.hidden && s.getBoundingClientRect().top <= at);
    let current = showing.at(-1) || sections[0];
    if (innerWidth <= 1024 && el('estimate').getBoundingClientRect().top <= at && current === sections[0]) current = el('ledger-section');
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = el('capture-panel');
    for (const a of links) {
      if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  function schedule() {
    if (!pending) requestAnimationFrame(markLocation);
    pending = true;
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(document.body);
  markLocation();
})();
