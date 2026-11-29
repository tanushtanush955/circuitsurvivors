/** Site-wide depth: shares pointer and scroll position with CSS, adds the arena floor and heading hinge. */
export function startDepth(): () => void {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(pointer: fine)');
  let frame = 0;
  let targetX = 0, targetY = 0, x = 0, y = 0;

  const tick = () => {
    x += (targetX - x) * .08;
    y += (targetY - y) * .08;
    root.style.setProperty('--mx', x.toFixed(3));
    root.style.setProperty('--my', y.toFixed(3));
    frame = Math.abs(targetX - x) + Math.abs(targetY - y) > .002 ? requestAnimationFrame(tick) : 0;
  };
  const point = (event: PointerEvent) => {
    if (reduced.matches || !fine.matches) return;
    targetX = (event.clientX / window.innerWidth - .5) * 2;
    targetY = (event.clientY / window.innerHeight - .5) * 2;
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const scroll = () => {
    if (!reduced.matches) root.style.setProperty('--scroll', String(Math.min(window.scrollY, 1200)));
  };

  const floors = Array.from(document.querySelectorAll('main .hud-hero'), hero => {
    const floor = document.createElement('div');
    floor.className = 'cs-floor';
    floor.setAttribute('aria-hidden', 'true');
    hero.append(floor);
    return floor;
  });

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('cs-up');
    observer.unobserve(entry.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  const headings = Array.from(document.querySelectorAll('main h2'))
    .filter(heading => !reduced.matches && heading.getBoundingClientRect().top > window.innerHeight);
  headings.forEach(heading => { heading.classList.add('cs-hinge'); observer.observe(heading); });

  window.addEventListener('pointermove', point, { passive: true });
  window.addEventListener('scroll', scroll, { passive: true });
  scroll();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('pointermove', point);
    window.removeEventListener('scroll', scroll);
    headings.forEach(heading => heading.classList.remove('cs-hinge', 'cs-up'));
    floors.forEach(floor => floor.remove());
    ['--mx', '--my', '--scroll'].forEach(name => root.style.removeProperty(name));
  };
}
