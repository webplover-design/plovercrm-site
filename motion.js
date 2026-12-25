(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      observer.unobserve(el);
      el.style.setProperty('--plover-delay', Math.min(order++, 3) * 55 + 'ms');
      el.classList.add('plover-enter');
      el.addEventListener('animationend', () => el.classList.remove('plover-enter'), {once:true});
    }
  }, {threshold: 0.01});
  const selector = 'article, .value-item, .benefit, h2, .feature-card, .step-card, details';
  document.querySelectorAll(selector).forEach(el => {
    if (!el.closest('.hero') && !el.parentElement.closest(selector)) observer.observe(el);
  });
})();
