import React, { useState, useEffect } from 'react';
import { useScrollProgress } from '../hooks/useReveal';

const LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Slides',     href: '#presentations' },
  { label: 'Contact',    href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled]  = useState(false);
  const [open, setOpen]          = useState(false);
  const progress                 = useScrollProgress();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      {/* ── Scroll progress indicator — thin gradient bar at very top ── */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
        background: scrolled ? 'rgba(255,251,245,0.90)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 16px rgba(0,0,0,0.06)' : 'none',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}
             className="h-16 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" aria-label="Shimul Chowdhury — Home"
             style={{ textDecoration: 'none', display: 'flex',
                                    alignItems: 'baseline', gap: 2 }}>
            <span style={{
              fontFamily: 'Fraunces, serif', fontWeight: 800, fontSize: '1.35rem',
              color: 'var(--ink)', letterSpacing: '-0.02em',
            }}>Shimul</span>
            <span style={{
              fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500,
              fontSize: '1.35rem', color: 'var(--teal)', marginLeft: 2,
            }}>C.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {LINKS.map(({ label, href }) => (
              <a key={href} href={href} className="nav-link">{label}</a>
            ))}
          </nav>

          {/* Hire Me CTA — desktop */}
          <a href="mailto:shimulc17@gmail.com"
             className="btn-primary hidden md:inline-flex"
             style={{ padding: '10px 22px', fontSize: '0.85rem' }}>
            Hire Me
          </a>

          {/* Hamburger — mobile */}
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            className="md:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer',
                     display: 'flex', flexDirection: 'column', gap: 5, padding: 8 }}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', height: 1.5, borderRadius: 2,
                background: 'var(--ink)',
                width: i === 1 ? (open ? 0 : 20) : 24,
                transform: open && i === 0 ? 'rotate(45deg) translate(3px,4px)'
                         : open && i === 2 ? 'rotate(-45deg) translate(3px,-4px)' : 'none',
                opacity: open && i === 1 ? 0 : 1,
                transition: 'all 0.22s ease',
              }} />
            ))}
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div id="mobile-nav-panel"
               role="dialog"
               aria-label="Mobile navigation"
               style={{
            background: 'rgba(255,251,245,0.97)', backdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(0,0,0,0.06)', padding: '20px 24px 24px',
          }}>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                 aria-label="Mobile primary">
              {LINKS.map(({ label, href }) => (
                <a key={href} href={href} className="nav-link"
                   style={{ fontSize: '1rem' }}
                   onClick={() => setOpen(false)}>
                  {label}
                </a>
              ))}
              <a href="mailto:shimulc17@gmail.com"
                 className="btn-primary"
                 style={{ justifyContent: 'center', marginTop: 4 }}>
                Hire Me
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
