const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const box = document.querySelector('.particles');
if (box && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const n = innerWidth < 700 ? 10 : 22;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'), d = 2 + Math.random() * 4;
    s.style.cssText = `left:${35 + Math.random() * 60}%;top:${10 + Math.random() * 75}%;width:${d}px;height:${d}px;animation-duration:${8 + Math.random() * 10}s;animation-direction:alternate;animation-iteration-count:infinite;opacity:${.25 + Math.random() * .5}`;
    box.appendChild(s);
  }
}
