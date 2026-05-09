import React from 'react';
import { useReveal } from '../hooks/useReveal';

// ─── Numerical Methods slide decks ──────────────────────────────────────────
const SLIDES = [
  {
    icon: '📐', color: 'var(--violet)',
    chipCls: 'chip-violet', chipLabel: 'Root Finding',
    title: 'Newton-Raphson Method',
    desc: 'Covers the Newton-Raphson iterative technique — one of the fastest converging root-finding algorithms, using first-order derivative information to approach the root quadratically.',
    href: 'https://docs.google.com/presentation/d/13YqU0_A7OupknJ7j8vJYg3YQrDvmiCDYV9VW8KgITus/edit?usp=sharing',
  },
  {
    icon: '✂️', color: 'var(--teal)',
    chipCls: 'chip-teal', chipLabel: 'Bracketing Method',
    title: 'Bisection Method',
    desc: 'Presents the Bisection bracketing method — a guaranteed-convergence algorithm that repeatedly halves an interval where a sign change (and root) exists.',
    href: 'https://docs.google.com/presentation/d/1Cl0RMn9Cq40pEFprlN9HtJQrucKzaE9P1bvpg40V5sI/edit?usp=sharing',
  },
  {
    icon: '🔁', color: 'var(--blue)',
    chipCls: 'chip-blue', chipLabel: 'Iterative Method',
    title: 'Fixed Point Iterative Method',
    desc: 'Explains Fixed Point Iteration for solving equations of the form x = g(x) by iterating from an initial guess until the sequence converges.',
    href: 'https://docs.google.com/presentation/d/1i9jxc2E_vhzFtnJ6IVEi8IMel5vR65hmzRDaFUqCo3E/edit?usp=sharing',
  },
  {
    icon: '📏', color: 'var(--amber)',
    chipCls: 'chip-amber', chipLabel: 'False Position',
    title: 'Regula Falsi Method',
    desc: 'Covers the Regula Falsi (False Position) technique — a hybrid that improves Bisection by using linear interpolation to estimate the root location more efficiently.',
    href: 'https://docs.google.com/presentation/d/1r5OxcWZyK5us-9dNTl5Umbujev78xVsPlRyhVSVaXog/edit?usp=sharing',
  },
];

// ─── External icon SVG ───────────────────────────────────────────────────────
const ExternalIcon = ({ color }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
       stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

// ─── Presentations Component ─────────────────────────────────────────────────
const Presentations = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="presentations" className="s-slides" style={{ padding: '112px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>

          {/* Section header */}
          <div style={{ maxWidth: 680, marginBottom: 64 }}>
            <div className="section-eyebrow">
              <span className="t-label" style={{ color: 'var(--amber)' }}>
                Presentations & Slides
              </span>
            </div>
            <h2 className="t-section">
              Ideas clearly{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--amber)' }}>communicated.</em>
            </h2>
            <p className="t-body" style={{ marginTop: 16, maxWidth: 540 }}>
              These slide decks were created independently for Numerical Methods coursework,
              demonstrating both mathematical depth and the ability to explain complex algorithms
              clearly and visually to an audience.
            </p>
          </div>

          {/* 2×2 grid — Numerical Methods slides */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {SLIDES.map(s => (
              <a key={s.title}
                 href={s.href}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="slide-card"
                 aria-label={`${s.title} — open presentation (new tab)`}
                 style={{ textDecoration: 'none', color: 'inherit' }}>

                {/* Icon + chip */}
                <div style={{ display: 'flex', justifyContent: 'space-between',
                               alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 28 }}>{s.icon}</span>
                  <span className={`chip ${s.chipCls}`}
                        style={{ fontSize: '0.63rem', padding: '2px 8px' }}>
                    {s.chipLabel}
                  </span>
                </div>

                {/* Accent line */}
                <div style={{ width: 32, height: 2.5, background: s.color, borderRadius: 2 }} />

                {/* Title */}
                <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700,
                              fontSize: '1rem', color: 'var(--ink)', lineHeight: 1.3 }}>
                  {s.title}
                </h3>

                {/* Description */}
                <p style={{ color: 'var(--muted)', fontSize: '0.8rem',
                             lineHeight: 1.7, flex: 1 }}>
                  {s.desc}
                </p>

                {/* Open link */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600,
                                  color: s.color, fontFamily: 'Outfit, sans-serif' }}>
                    Open Slides
                  </span>
                  <ExternalIcon color={s.color} />
                </div>
              </a>
            ))}
          </div>

          {/* General academic slide — full-width card */}
          <div className="card-v6" style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center',
                           justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flex: 1 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                               background: 'var(--amber-light)', display: 'flex',
                               alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
                  🗂️
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700,
                                  fontSize: '1.05rem', color: 'var(--ink)' }}>
                      General Academic Presentation
                    </h3>
                    <span className="chip chip-teal"
                          style={{ fontSize: '0.63rem', padding: '2px 8px' }}>
                      Academic
                    </span>
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.86rem',
                               lineHeight: 1.75, maxWidth: 560 }}>
                    A structured academic slide deck created as part of coursework, demonstrating
                    clear technical communication and the ability to present complex ideas in a
                    well-organized visual format.
                  </p>
                </div>
              </div>
              <a href="https://docs.google.com/presentation/d/1_5P-0IH_1YH53O3t2ifAqJLmW1ky2JLL4fIMcqgbboY/edit?usp=sharing"
                 target="_blank" rel="noopener noreferrer"
                 className="btn-outline"
                 style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                🗂️ Open Slides →
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Presentations;
