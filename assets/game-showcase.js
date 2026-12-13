(() => {
  if (!('IntersectionObserver' in window) || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const threshold = 0.3;
  const scan = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < threshold) continue;
      scan.unobserve(target);
      const image = target.querySelector('img');
      image.decode().then(() => {
        const box = target.getBoundingClientRect();
        if (!document.hidden && box.top < innerHeight && box.bottom > 0) target.setAttribute('data-scanned', '');
      }).catch(() => {});
    }
  }, { threshold });
  document.querySelectorAll('.game-feature__screen').forEach(screen => scan.observe(screen));
})();
