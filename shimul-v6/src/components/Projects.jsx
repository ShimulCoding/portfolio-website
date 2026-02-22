import React, { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

// ── V5 Bug Fix: Earthquake and Club Management had the SAME topColor (#0D9488).
// V6 Fix: Every project has a genuinely unique color identity.
const PROJECTS = [
  {
    emoji: '🌍',
    category: 'Machine Learning',
    chipCls: 'chip-blue',
    title: 'Earthquake Prediction System',
    desc: 'A two-stage ML pipeline trained on official U.S. Geological Survey datasets. Stage 1 predicts whether an earthquake will occur (classification); Stage 2 estimates its magnitude (regression). Built end-to-end from data collection to model evaluation.',
    highlights: [
      'Binary classification — Logistic Regression & Random Forest Classifier',
      'Magnitude estimation — Linear Regression & Random Forest Regressor',
      'Metrics — Precision, Recall, F1-Score, and Accuracy across all models',
      'Complete pipeline: data acquisition → preprocessing → feature analysis → modeling',
    ],
    tools: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Google Colab'],
    links: [
      { label: 'Open in Colab', href: 'https://colab.research.google.com/drive/1N6O5hMw-Ag-MAEJ9J4VD0VNeMZ16W1TA?usp=sharing', icon: '📓', style: 'primary' },
    ],
    topColor: '#1D4ED8',   // blue — unique to this project
    bgAccent:  'rgba(29,78,216,0.04)',
  },
  {
    emoji: '🔬',
    category: 'Computational Physics',
    chipCls: 'chip-violet',
    title: 'Computational Diffraction Analysis',
    desc: 'A numerical methods tool that simulates single-slit diffraction and diffraction grating problems computationally, allowing direct comparison with classical analytical solutions. Demonstrates the practical application of numerical analysis.',
    highlights: [
      'Numerical simulation of single-slit diffraction intensity patterns',
      'Diffraction grating analysis using iterative computational methods',
      'Side-by-side comparison of analytical vs. numerical solutions',
    ],
    tools: ['Python', 'NumPy', 'Matplotlib', 'GitHub'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/ShimulCoding', icon: '🐙', style: 'outline' },
    ],
    topColor: '#7C3AED',   // violet
    bgAccent:  'rgba(124,58,237,0.04)',
  },
  {
    emoji: '🏫',
    category: 'Full-Stack Web Application',
    chipCls: 'chip-teal',
    title: 'University Club Management System',
    desc: 'A production-ready club management portal with a full Admin Dashboard. Built with PHP and MySQL, it handles the complete lifecycle of a university club — members, committees, events, finances, and meeting records — with a 3NF normalized database schema.',
    highlights: [
      'Member Management — Add, edit, and delete members with photo upload',
      'Executive Committee — Role-based committee assignment and management',
      'Event Management — Create, track, and manage club events and activities',
      'Finance Module — Budget allocation and expense tracking',
      'Meeting Records — Attendance logging and meeting documentation',
      'Database — 3NF normalized MySQL schema with full foreign key constraints',
    ],
    tools: ['PHP', 'MySQL', 'TailwindCSS', 'HTML', 'CSS'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/ShimulCoding/university-club-management', icon: '🐙', style: 'primary' },
    ],
    topColor: '#0D9488',   // teal — unique to this project
    bgAccent:  'rgba(13,148,136,0.04)',
  },
  {
    emoji: '🎮',
    category: 'OOP — Game Development',
    chipCls: 'chip-amber',
    title: 'Pacman Game',
    desc: 'A classic Pacman clone built from scratch using Object-Oriented Programming principles. Demonstrates clean architecture through modular class design, a 60 FPS game loop, intelligent ghost AI movement, and real-time scoring.',
    highlights: [
      'Player Movement — Arrow key controls with full tile-based collision detection',
      'Ghost AI — Intelligent pathfinding enemy movement patterns',
      'Score System — Real-time scoring with persistent high score tracking',
      'Game Loop — Smooth 60 FPS gameplay with sprite animation',
      'Architecture — Separate OOP classes for Player, Ghost, Board, and ScoreManager',
    ],
    tools: ['OOP Design', 'Game Loop', 'Sprite Animation', 'GitHub'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/ShimulCoding/pacman-game', icon: '🐙', style: 'primary' },
    ],
    topColor: '#D97706',   // amber — unique to this project
    bgAccent:  'rgba(217,119,6,0.04)',
  },
];

/* ── Project Card with subtle 3D tilt on hover ───────────────── */
const ProjectCard = ({ p }) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width  - 0.5) * 6;
    const dy = ((e.clientY - r.top)  / r.height - 0.5) * -6;
    el.style.transform = `perspective(900px) rotateX(${dy}deg) rotateY(${dx}deg) translateY(-4px)`;
    el.style.boxShadow = `0 12px 32px rgba(0,0,0,0.09), 0 40px 72px rgba(0,0,0,0.08)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = '';
      ref.current.style.boxShadow = '';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        background: '#FFFFFF',
        borderRadius: 18,
        border: '1px solid rgba(0,0,0,0.06)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 6px 24px rgba(0,0,0,0.06)',
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {/* Colored top strip — each project has its unique identity color */}
      <div style={{ height: 4, background: p.topColor, flexShrink: 0 }} />

      {/* Subtle background tint matching the project color */}
      <div style={{ padding: '24px 26px 0', background: p.bgAccent }}>
        <div style={{ display: 'flex', justifyContent: 'space-between',
                       alignItems: 'flex-start', marginBottom: 14 }}>
          <span className={`chip ${p.chipCls}`}>{p.category}</span>
          <span style={{ fontSize: 28 }}>{p.emoji}</span>
        </div>
        <h3 style={{
          fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '1.18rem',
          color: 'var(--ink)', lineHeight: 1.3, marginBottom: 10,
        }}>
          {p.title}
        </h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.86rem', lineHeight: 1.8,
                     marginBottom: 16, paddingBottom: 16,
                     borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          {p.desc}
        </p>
      </div>

      <div style={{ padding: '0 26px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Highlights */}
        <ul style={{ listStyle: 'none', flex: 1, marginBottom: 18, paddingTop: 14 }}>
          {p.highlights.map((h, i) => (
            <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start',
                                  marginBottom: 8, fontSize: '0.83rem', color: 'var(--muted)' }}>
              <span style={{ color: p.topColor, fontWeight: 700, marginTop: 2,
                              flexShrink: 0, fontSize: '0.65rem' }}>▸</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16,
                       paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          {p.tools.map(t => (
            <span key={t} className="chip chip-slate"
                  style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem' }}>
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {p.links.map(link => (
            <a key={link.label} href={link.href}
               target="_blank" rel="noopener noreferrer"
               className={link.style === 'primary' ? 'btn-primary' : 'btn-outline'}
               style={{ fontSize: '0.82rem', padding: '9px 18px' }}>
              <span>{link.icon}</span>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="projects" className="s-proj" style={{ padding: '112px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>

          <div style={{ maxWidth: 640, marginBottom: 64 }}>
            <div className="section-eyebrow">
              <span className="t-label">Projects</span>
            </div>
            <h2 className="t-section">
              From idea to{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>working solution.</em>
            </h2>
          </div>

          {/* 2×2 grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {PROJECTS.map(p => <ProjectCard key={p.title} p={p} />)}
          </div>

          {/* Competitive programming highlight */}
          <div className="card-v6" style={{ padding: '26px 30px' }}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 50, height: 50, borderRadius: 14, flexShrink: 0,
                               background: 'var(--amber-light)', display: 'flex',
                               alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
                  ⚡
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700,
                                fontSize: '1.1rem', color: 'var(--ink)', marginBottom: 7 }}>
                    Competitive Programming — Codeforces
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.87rem',
                               lineHeight: 1.75, maxWidth: 540 }}>
                    Solved over{' '}
                    <strong style={{ color: 'var(--amber)' }}>200 problems</strong>{' '}
                    on Codeforces (handle:{' '}
                    <a href="https://codeforces.com/profile/shimulc17"
                       target="_blank" rel="noopener noreferrer"
                       style={{ color: 'var(--teal)', fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '0.88em', fontWeight: 600 }}>
                      shimulc17
                    </a>
                    ). Topics span dynamic programming, graph theory, greedy algorithms, and
                    binary search — disciplines that directly sharpen machine learning reasoning.
                  </p>
                </div>
              </div>
              <a href="https://codeforces.com/profile/shimulc17"
                 target="_blank" rel="noopener noreferrer"
                 className="btn-outline"
                 style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                View Profile →
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
