import React, { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

// ── 3D Tilt Card ─────────────────────────────────────────────────────────────
// On mousemove, we compute how far the cursor is from the card's center,
// then apply a subtle CSS perspective rotation. This gives the "alive" feeling
// that separates premium UI from flat design. Max tilt is ±6° so it stays subtle.
const TiltCard = ({ children, style = {}, className = '' }) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const maxTilt = 5;
    card.style.transform = `perspective(800px) rotateX(${-dy * maxTilt}deg) rotateY(${dx * maxTilt}deg) translateY(-3px)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'none';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`card-v6 ${className}`}
      style={{ transition: 'box-shadow 0.28s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.28s ease', ...style }}
    >
      {children}
    </div>
  );
};

/* ── About Component ──────────────────────────────────────────────────────── */
const About = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="s-about" style={{ padding: '112px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>

          {/* Section header */}
          <div style={{ maxWidth: 680, marginBottom: 64 }}>
            <div className="section-eyebrow">
              <span className="t-label">About Me</span>
            </div>
            <h2 className="t-section">
              A researcher at heart,{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>
                a builder by practice.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* ── Narrative — 2 cols ─────────────────────────── */}
            <div className="lg:col-span-2">
              {/* V6 upgrade: Each paragraph has a purpose.
                  Para 1 → Identity.  Para 2 → Drive + proof.
                  Para 3 → Technical credibility.  Para 4 → What I want next. */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18,
                             color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem' }}>
                <p>
                  I'm <strong style={{ color: 'var(--ink)' }}>Shimul Chowdhury</strong>, a
                  Computer Science &amp; Engineering undergraduate at{' '}
                  <strong style={{ color: 'var(--ink)' }}>Metropolitan University, Sylhet</strong>.
                  My work spans machine learning research, full-stack web development, and the
                  kind of algorithmic thinking that comes from years of competitive programming.
                  I don't just learn technology — I apply it to build things that matter.
                </p>
                <p>
                  Maintaining a CGPA of{' '}
                  <strong style={{ color: 'var(--teal)' }}>3.93 / 4.00</strong>{' '}
                  — earning the Vice Chancellor's Scholarship in 2025 and 2026 — reflects the same
                  discipline I bring to every project: structured thinking, thorough execution,
                  and a refusal to ship something I'm not proud of. My earthquake prediction
                  project isn't just a class exercise; it's a two-stage ML pipeline built on
                  real government seismic data.
                </p>
                <p>
                  I've also built production-quality systems — a complete{' '}
                  <strong style={{ color: 'var(--ink)' }}>University Club Management Portal</strong>{' '}
                  using PHP, MySQL, and TailwindCSS, with a 3NF normalized database and full admin
                  dashboard. That's the kind of work that teaches you how real software is built,
                  not just how it's theorized.
                </p>
                <p>
                  On top of that, I've solved{' '}
                  <strong style={{ color: 'var(--amber)' }}>200+ competitive programming problems</strong>{' '}
                  on Codeforces — dynamic programming, graph theory, greedy, binary search. That
                  discipline sharpens ML intuition in ways no textbook can. I'm now actively
                  seeking a{' '}
                  <strong style={{ color: 'var(--ink)' }}>thesis or research opportunity</strong>{' '}
                  to push this further.
                </p>
              </div>

              {/* Social / contact links */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>
                {[
                  { icon: '✉️', label: 'shimulc17@gmail.com',       href: 'mailto:shimulc17@gmail.com' },
                  { icon: '🐙', label: 'github.com/ShimulCoding',    href: 'https://github.com/ShimulCoding' },
                  { icon: '⚡', label: 'codeforces/shimulc17',       href: 'https://codeforces.com/profile/shimulc17' },
                ].map(({ icon, label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                     className="social-link">
                    <span>{icon}</span>
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* ── Sidebar — 1 col ──────────────────────────────── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Quick facts — tilt card */}
              <TiltCard style={{ padding: 24 }}>
                <p className="t-label" style={{ marginBottom: 18, color: 'var(--soft)' }}>
                  Quick Facts
                </p>
                {[
                  { k: 'University', v: 'Metropolitan University' },
                  { k: 'Degree',     v: 'BSc in CSE' },
                  { k: 'Status',     v: '2023 – Present' },
                  { k: 'CGPA',       v: '3.93 / 4.00' },
                  { k: 'Focus',      v: 'AI, ML & Web Dev' },
                  { k: 'Location',   v: 'Sylhet, Bangladesh 🇧🇩' },
                ].map(({ k, v }) => (
                  <div key={k} style={{
                    display: 'flex', justifyContent: 'space-between', gap: 12,
                    padding: '9px 0', borderBottom: '1px solid rgba(0,0,0,0.05)',
                  }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--soft)',
                                    fontFamily: 'JetBrains Mono, monospace' }}>{k}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--ink)',
                                    fontWeight: 500, textAlign: 'right' }}>{v}</span>
                  </div>
                ))}
              </TiltCard>

              {/* Languages */}
              <TiltCard style={{ padding: 24 }}>
                <p className="t-label" style={{ marginBottom: 16, color: 'var(--soft)' }}>Languages</p>
                {[
                  { l: 'Bangla',  lv: 'Native',        cls: 'chip-teal' },
                  { l: 'English', lv: 'Professional',   cls: 'chip-blue' },
                  { l: 'Hindi',   lv: 'Conversational', cls: 'chip-amber' },
                ].map(({ l, lv, cls }) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between',
                                         alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontWeight: 600, color: 'var(--ink)', fontSize: '0.9rem' }}>{l}</span>
                    <span className={`chip ${cls}`} style={{ fontSize: '0.72rem' }}>{lv}</span>
                  </div>
                ))}
              </TiltCard>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
