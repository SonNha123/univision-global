import { useEffect } from 'react';
export function useScrollAnimations() {
  useEffect(() => {
    // Bail out if user prefers reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    /* ── 1. Scroll-reveal via IntersectionObserver ── */
    const revealEls = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      { threshold: 0.15 },
    );
    revealEls.forEach((el) => observer.observe(el));

    /* ── 2. Parallax on images ── */
    let ticking = false;
    const parallaxEls = document.querySelectorAll('.parallax-img');

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {

        parallaxEls.forEach((el) => {
          const rect = (el as HTMLElement).getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const viewH = window.innerHeight;
          // ratio: -1 (top of view) to +1 (bottom of view)
          const ratio = (center - viewH / 2) / (viewH / 2);
          // shift 5-8% of element height
          const shift = ratio * rect.height * 0.07;
          (el as HTMLElement).style.transform = `translateY(${shift.toFixed(1)}px)`;
        });
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial position

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}
