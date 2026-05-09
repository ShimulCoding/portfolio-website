import React, { useState, useEffect, useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

/* ── V6 Skill Bar (cleaner, thicker, with % label inside track) ──── */
const SkillBar = ({ name, level, animate, color = 'var(--teal)' }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between',
                   alignItems: 'center', marginBottom: 9 }}>
      <span style={{ fontWeight: 500, color: 'var(--ink)', fontSize: '0.88rem' }}>{name}</span>
      <span style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.78rem', fontWeight: 600,
        color: 'var(--soft)',
        background: 'rgba(0,0,0,0.04)',
        padding: '2px 8px', borderRadius: 99,
      }}>{level}%</span>
    </div>
    <div className="skill-track">
      <div className="skill-fill" style={{
        width: animate ? `${level}%` : '0%',
        background: `linear-gradient(90deg, ${color}, color-mix(in srgb, ${color} 70%, #F59E0B))`,
      }} />
    </div>
  </div>
);

const SKILL_GROUPS = [
  {
    icon: '💻', title: 'Programming Languages',
    chipCls: 'chip-teal', color: 'var(--teal)',
    skills: [
      { name: 'Python (Data & ML)', level: 88 },
      { name: 'C / C++',           level: 80 },
      { name: 'Java',              level: 65 },
      { name: 'PHP',               level: 70 },
    ],
  },
  {
    icon: '🤖', title: 'Machine Learning & AI',
    chipCls: 'chip-blue', color: 'var(--blue)',
    skills: [
      { name: 'Classification & Regression',    level: 82 },
      { name: 'Data Preprocessing',             level: 80 },
      { name: 'Model Evaluation (F1, PR, AUC)', level: 78 },
      { name: 'Feature Engineering',            level: 100 },
    ],
  },
  {
    icon: '🛠️', title: 'Tools & Technologies',
    chipCls: 'chip-amber', color: 'var(--amber)',
    skills: [
      { name: 'Google Colab',          level: 90 },
      { name: 'Scikit-learn / Pandas / NumPy', level: 83 },
      { name: 'MySQL',                 level: 75 },
      { name: 'GitHub',                level: 76 },
    ],
  },
];

/* ── Knowledge tags — visually richer than simple chips ─────────── */
const TAG_GROUPS = [
  {
    label: 'Core Academic Knowledge',
    icon: '📚', chipCls: 'chip-teal',
    items: ['Differential & Integral Calculus', 'Numerical Methods', 'Fourier Analysis',
            'Vector Analysis', 'Algorithm Design & Analysis', 'Object-Oriented Programming',
            'Operating Systems', 'Theory of Computation', 'Microprocessors', 'Data Structures'],
  },
  {
    label: 'Professional Soft Skills',
    icon: '🧠', chipCls: 'chip-violet',
    items: ['Research-Oriented Mindset', 'Team Leadership', 'Event Management',
            'Punctuality & Discipline', 'Integrity', 'Analytical Thinking',
            'Technical Communication', 'Independent Learning'],
  },
];

const Skills = () => {
  const { ref, isVisible } = useReveal();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const t = setTimeout(() => setAnimate(true), 350);
      return () => clearTimeout(t);
    }
  }, [isVisible]);

  return (
    <section id="skills" className="s-skills" style={{ padding: '112px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>

          <div style={{ maxWidth: 640, marginBottom: 64 }}>
            <div className="section-eyebrow">
              <span className="t-label">Skills</span>
            </div>
            <h2 className="t-section">
              Technical expertise,{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--amber)' }}>
                built methodically.
              </em>
            </h2>
          </div>

          {/* Skill bar cards — 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {SKILL_GROUPS.map(g => (
              <div key={g.title} className="card-v6" style={{ padding: 26 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                  <span style={{ fontSize: 22 }}>{g.icon}</span>
                  <span className={`chip ${g.chipCls}`} style={{ fontSize: '0.72rem' }}>
                    {g.title}
                  </span>
                </div>
                {g.skills.map(s => (
                  <SkillBar key={s.name} {...s} animate={animate} color={g.color} />
                ))}
              </div>
            ))}
          </div>

          {/* Knowledge & Soft Skills tag clouds */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TAG_GROUPS.map(g => (
              <div key={g.label} className="card-v6" style={{ padding: 26 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                  <span style={{ fontSize: 20 }}>{g.icon}</span>
                  <p className="t-label" style={{ color: 'var(--soft)' }}>{g.label}</p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {g.items.map(item => (
                    <span key={item} className={`chip ${g.chipCls}`}
                          style={{ fontSize: '0.72rem' }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
