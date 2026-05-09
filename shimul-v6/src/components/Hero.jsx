import React, { useState, useEffect } from 'react';
import profilePhoto from '../photo.js';
import { useReveal, useCounter } from '../hooks/useReveal';

/* ── Typewriter ─────────────────────────────────────────────────────── */
const ROLES = ['AI & ML Enthusiast', 'Competitive Programmer', 'CSE Researcher', 'Problem Solver'];

const useTypewriter = () => {
  const [idx, setIdx]     = useState(0);
  const [chars, setChars] = useState(0);
  const [del, setDel]     = useState(false);

  useEffect(() => {
    const role = ROLES[idx];
    const t = setTimeout(() => {
      if (!del) {
        if (chars < role.length) setChars(c => c + 1);
        else setTimeout(() => setDel(true), 1800);
      } else {
        if (chars > 0) setChars(c => c - 1);
        else { setDel(false); setIdx(i => (i + 1) % ROLES.length); }
      }
    }, del ? 42 : 68);
    return () => clearTimeout(t);
  }, [chars, del, idx]);

  return ROLES[idx].substring(0, chars);
};

/* ── Single Stat with counter animation ─────────────────────────────── */
const StatItem = ({ rawValue, label, suffix = '', color, triggerCount }) => {
  // Extract numeric part for animation; keep suffix separate
  const numericPart = parseFloat(String(rawValue).replace(/[^0-9.]/g, ''));
  const isFloat     = String(rawValue).includes('.');
  const counted     = useCounter(numericPart, 1600, triggerCount);
  const displayed   = triggerCount
    ? (isFloat ? counted.toFixed(2) : Math.floor(counted))
    : '—';

  return (
    <div>
      <p style={{
        fontFamily: 'Fraunces, serif', fontSize: '1.8rem', fontWeight: 800,
        color, lineHeight: 1, marginBottom: 5,
        animation: triggerCount ? 'countUp 0.4s ease forwards' : 'none',
      }}>
        {displayed}{suffix}
      </p>
      <p style={{
        fontFamily: 'JetBrains Mono, monospace', fontSize: '0.66rem',
        color: 'var(--soft)', letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        {label}
      </p>
    </div>
  );
};

/* ── Hero Component ──────────────────────────────────────────────────── */
const Hero = () => {
  const typed = useTypewriter();
  // Trigger stat counters after a short delay so they start after the hero animates in
  const [startCount, setStartCount] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setStartCount(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="s-hero" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      paddingTop: 80,
      position: 'relative', overflow: 'hidden',
    }}>

      {/* ── Ambient background ── */}
      {/* Slow-drifting radial blobs — creates life without distraction */}
      <div style={{
        position: 'absolute', width: 700, height: 700,
        top: '-20%', right: '-8%', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(13,148,136,0.10) 0%, transparent 65%)',
        animation: 'blobDrift 12s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: 500, height: 500,
        bottom: '-15%', left: '-10%', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,158,11,0.09) 0%, transparent 65%)',
        animation: 'blobDrift 14s ease-in-out infinite 3s',
        pointerEvents: 'none',
      }} />

      {/* ── Dot-grid texture ── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(13,148,136,0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />

      {/* ── Main grid ── */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px',
                    width: '100%', position: 'relative', zIndex: 1 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">

          {/* ── LEFT: Text ── */}
          <div>
            {/* Status badge */}
            <div className="hero-item hero-d1" style={{ marginBottom: 22 }}>
              <span className="chip chip-teal" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}>
                <span className="status-dot" />
                Open to research &amp; work opportunities
              </span>
            </div>

            {/* Hero heading */}
            <div className="hero-item hero-d2">
              <h1 className="t-hero" style={{ marginBottom: 12 }}>
                Hi, I'm{' '}
                <em style={{ fontStyle: 'italic', color: 'var(--teal)',
                              fontFamily: 'Fraunces, serif' }}>
                  Shimul
                </em>{' '}
                Chowdhury
              </h1>
            </div>

            {/* Typewriter */}
            <div className="hero-item hero-d3" style={{
              display: 'flex', alignItems: 'center', gap: 8,
              marginBottom: 22, minHeight: 36,
            }}>
              <span style={{ color: 'var(--soft)', fontFamily: 'JetBrains Mono, monospace',
                             fontSize: '1rem' }}>→</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--teal)',
                             fontSize: '1rem', fontWeight: 500 }}>
                {typed}
              </span>
              <span style={{
                display: 'inline-block', width: 2, height: 18,
                background: 'var(--amber)', borderRadius: 1,
                animation: 'cursorBlink 1s step-end infinite',
              }} />
            </div>

            {/* Description */}
            <div className="hero-item hero-d4">
              <p className="t-body" style={{ maxWidth: 490, marginBottom: 32, fontSize: '1.05rem' }}>
                CSE undergraduate at{' '}
                <strong style={{ color: 'var(--ink)' }}>Metropolitan University, Sylhet</strong>{' '}
                with a CGPA of{' '}
                <strong style={{ color: 'var(--teal)' }}>3.94 / 4.00</strong>.
                Passionate about AI, machine learning research, and building full-stack applications
                that solve real-world problems.
              </p>
            </div>

            {/* CTAs */}
            <div className="hero-item hero-d5"
                 style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 40 }}>
              <a href="#projects" className="btn-primary">
                View Projects
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <a href="#contact" className="btn-outline">Contact Me</a>
              <a href="https://github.com/ShimulCoding" target="_blank" rel="noopener noreferrer"
                 className="btn-outline" style={{ paddingLeft: 16, paddingRight: 16 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>

            {/* Stats row with counter animation */}
            <div className="hero-item hero-d6" style={{
              display: 'flex', gap: 32, paddingTop: 28,
              borderTop: '1px solid rgba(0,0,0,0.07)',
              flexWrap: 'wrap',
            }}>
              <StatItem rawValue="3.94" label="CGPA / 4.00"
                        color="var(--teal)"   suffix="" triggerCount={startCount} />
              <StatItem rawValue="200"  label="CF Problems"
                        color="var(--amber)"  suffix="+" triggerCount={startCount} />
              <StatItem rawValue="4"    label="Projects Built"
                        color="var(--violet)" suffix="+"  triggerCount={startCount} />
            </div>
          </div>

          {/* ── RIGHT: Photo ── */}
          <div className="hero-photo-anim flex justify-center lg:justify-end">
            <div className="photo-outer" style={{ width: 'min(320px, 85vw)' }}>
              {/* Ambient glow */}
              <div className="photo-glow" />
              {/* Corner accents */}
              <div className="corner corner-tl" />
              <div className="corner corner-br" />

              {/* Photo with subtle float animation */}
              <div style={{ position: 'relative', zIndex: 1,
                            animation: 'floatY 8s ease-in-out infinite' }}>
                <div style={{
                  position: 'relative',
                  borderRadius: 'var(--r-photo)',
                  overflow: 'hidden',
                  border: '3px solid rgba(255,255,255,0.9)',
                  boxShadow: '0 20px 64px rgba(13,148,136,0.14), 0 8px 24px rgba(0,0,0,0.09)',
                }}>
                  <img
                    src={profilePhoto}
                    alt="Shimul Chowdhury — CSE Student, AI Researcher"
                    loading="eager"
                    style={{
                      width: '100%', height: 400,
                      objectFit: 'cover', objectPosition: 'top center',
                    }}
                  />
                  {/* Cinematic gradient at bottom of photo */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, height: '28%',
                    background: 'linear-gradient(to top, rgba(255,251,245,0.45), transparent)',
                    borderRadius: '0 0 20px 20px',
                  }} />
                </div>

                {/* ── Mobile-safe badges: use percentage positioning, NOT negative px ── */}
                {/* V5 bug fix: negative left/right values caused overflow on mobile.
                    Now we clamp them inside the photo container. */}
                <div className="photo-badge" style={{
                  bottom: 16, left: 12,
                  display: 'flex', flexDirection: 'column', gap: 1,
                }}>
                  <p style={{ fontSize: '0.66rem', color: 'var(--soft)',
                               fontFamily: 'JetBrains Mono, monospace', marginBottom: 1 }}>
                    Academic Award
                  </p>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink)' }}>
                    🏆 VC's Scholarship 2025
                  </p>
                </div>

                <div className="photo-badge" style={{
                  top: 12, right: 12,
                  background: 'linear-gradient(135deg, var(--teal), #0A7B70)',
                  color: '#FFFFFF', border: 'none',
                }}>
                  <p style={{ fontSize: '0.66rem', opacity: 0.85,
                               fontFamily: 'JetBrains Mono, monospace', marginBottom: 1 }}>
                    Codeforces
                  </p>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600 }}>⚡ 200+ Solved</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
