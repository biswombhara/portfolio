import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal-init, .reveal-stagger, .reveal-left, .reveal-right, .reveal-scale')
        .forEach((el) => el.classList.add('reveal-visible'));
      return;
    }

    const selector = '.reveal-init, .reveal-stagger, .reveal-left, .reveal-right, .reveal-scale';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '50px 0px 50px 0px'
      }
    );

    const observeElements = () => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((el) => {
        // If element is already in viewport, reveal immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 50 && rect.bottom > -50) {
          el.classList.add('reveal-visible');
        } else if (!el.classList.contains('reveal-visible')) {
          observer.observe(el);
        }
      });
    };

    observeElements();

    // Re-check on scroll
    window.addEventListener('scroll', observeElements, { passive: true });

    // MutationObserver to catch dynamically mounted / HMR elements
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Fail-safe: ensure all content becomes visible within 800ms so nothing is ever stuck hidden
    const failSafeTimer = setTimeout(() => {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add('reveal-visible');
      });
    }, 800);

    return () => {
      window.removeEventListener('scroll', observeElements);
      mutationObserver.disconnect();
      clearTimeout(failSafeTimer);
      observer.disconnect();
    };
  }, []);
}
