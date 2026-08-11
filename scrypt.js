document.addEventListener('DOMContentLoaded', () => {

  /* ===== CUSTOM CURSOR — FULL INVERT CIRCLE ===== */
  const cursorCircle = document.querySelector('.cursor-circle');

  if (cursorCircle && !window.matchMedia('(hover: none)').matches) {

    let mouseX = 0, mouseY = 0;
    let circleX = 0, circleY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCircle() {
      circleX += (mouseX - circleX) * 0.18;
      circleY += (mouseY - circleY) * 0.18;

      cursorCircle.style.left = `${circleX}px`;
      cursorCircle.style.top = `${circleY}px`;

      requestAnimationFrame(animateCircle);
    }
    animateCircle();

    const hoverTargets = document.querySelectorAll('a, button, .backer-badge, .usecases-card');

    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursorCircle.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => cursorCircle.classList.remove('cursor-hover'));
    });

    document.addEventListener('mouseleave', () => cursorCircle.style.opacity = '0');
    document.addEventListener('mouseenter', () => cursorCircle.style.opacity = '1');
  }


  /* ===== SCROLL REVEAL ===== */
  const revealEls = document.querySelectorAll('.reveal');

  const groups = {};
  revealEls.forEach(el => {
    const group = el.dataset.revealGroup || el;
    if (!groups[group]) groups[group] = [];
    groups[group].push(el);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const group = el.dataset.revealGroup;
      let delay = 0;

      if (group) {
        delay = groups[group].indexOf(el) * 120;
      }

      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

});