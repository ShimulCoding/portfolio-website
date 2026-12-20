import { useEffect, useRef, useState, useCallback } from 'react';

// ─── useReveal ───────────────────────────────────────────────────────────────
// Watches an element and fires when it enters the viewport.
// The 'once' flag (default true) means the animation only plays once,
// which is the correct behavior for portfolio reveals.
export const useReveal = (threshold = 0.1, once = true) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [threshold, once]);

  return { ref, isVisible };
};

// ─── useCounter ─────────────────────────────────────────────────────────────
// Animates a number from 0 to `target` over `duration` ms using easeOutExpo.
// Used in the Hero stats row to make 3.93, 200, etc. count up when visible.
export const useCounter = (target, duration = 1800, start = false) => {
  const [value, setValue] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const isFloat = String(target).includes('.');
    const numericTarget = parseFloat(String(target).replace(/[^0-9.]/g, ''));

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo: fast start, slow finish — feels natural and satisfying
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = numericTarget * eased;
      setValue(isFloat ? parseFloat(current.toFixed(2)) : Math.floor(current));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
      else setValue(numericTarget);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, [target, duration, start]);

  return value;
};

// ─── useScrollProgress ───────────────────────────────────────────────────────
// Returns a 0–1 value representing how far the user has scrolled the page.
// Used to drive the scroll progress bar in the Navbar.
export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return progress;
};
