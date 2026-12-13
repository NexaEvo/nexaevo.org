(() => {
  const intro = document.querySelector('[data-controller-intro]');
  if (!intro || !('matchMedia' in window)) return;
  const play = intro.querySelector('.controller-intro__play');
  const cue = intro.querySelector('.controller-intro__cue');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const syncMotion = () => {
    play.disabled = !motion.matches;
    if (!motion.matches) intro.removeAttribute('data-playing');
  };
  const start = () => {
    if (!motion.matches || intro.hasAttribute('data-playing')) return;
    intro.setAttribute('data-playing', '');
  };
  syncMotion();
  motion.addEventListener('change', syncMotion);
  play.addEventListener('click', start);
  play.addEventListener('animationend', (event) => {
    if (event.target === play && event.animationName === 'nexa-handset') intro.removeAttribute('data-playing');
  });
  cue.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !motion.matches) return;
    const section = document.getElementById('du-an');
    if (!section) return;
    event.preventDefault();
    history.pushState(null, '', '#du-an');
    section.focus({preventScroll:true});
    section.scrollIntoView({behavior:'smooth',block:'start'});
  });
  if (!location.hash && motion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(entry => entry.intersectionRatio >= 0.35)) return;
      observer.disconnect();
      if (!document.hidden) start();
    }, {threshold:0.35});
    observer.observe(intro);
  }
})();
