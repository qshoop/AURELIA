(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const header = $('.site-header'), btn = $('.menu-btn'), bar = $('.progress span');
  const links = [...document.querySelectorAll('.site-header nav a')];
  const setMenu = open => {
    if (!header || !btn) return;
    header.classList.toggle('open', open);
    document.body.classList.toggle('no-scroll', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn?.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  $('#nav')?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => innerWidth > 1024 && setMenu(false));
  let ticking = false;
  const onScroll = () => {
    header?.classList.toggle('scrolled', scrollY > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) document.querySelectorAll('.site-header nav a,.indicator a').forEach(a => a.classList.toggle(a.closest('.indicator') ? 'on' : 'active', a.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['home','story','collection','experience','values'].forEach(id => { const t = document.getElementById(id); if (t) spy.observe(t); });
    const rev = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
    }), { threshold: .15 });
    items.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; rev.observe(el); });
  } else items.forEach(el => el.classList.add('in'));
})();


