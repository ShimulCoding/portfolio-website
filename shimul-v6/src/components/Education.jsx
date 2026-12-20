import React, { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

// ─── Reusable 3D tilt card ──────────────────────────────────────────────────
// Same tilt logic as About.jsx — keeps the interaction consistent across sections.
const TiltCard = ({ children, style = {} }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r  = el.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width  - 0.5) * 5;
    const dy = ((e.clientY - r.top)  / r.height - 0.5) * -5;
    el.style.transform = `perspective(800px) rotateX(${dy}deg) rotateY(${dx}deg) translateY(-3px)`;
    el.style.boxShadow = '0 12px 40px rgba(0,0,0,0.09), 0 32px 56px rgba(0,0,0,0.07)';
  };
  const onLeave = () => {
    if (ref.current) { ref.current.style.transform = ''; ref.current.style.boxShadow = ''; }
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
         className="card-v6"
         style={{ transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease',
                  transformStyle: 'preserve-3d', ...style }}>
      {children}
    </div>
  );
};

// ─── Education timeline data ────────────────────────────────────────────────
const EDU = [
  {
    icon: '🎓',
    current: true,
    degree: 'Bachelor of Science in Computer Science & Engineering',
    inst: 'Metropolitan University, Sylhet, Bangladesh',
    period: '2023 – Present',
    gpa: '3.93 / 4.00',
    detail: 'Credits Completed: 139  ·  Vice Chancellor\'s Scholarship for Academic Excellence (2025, 2026)',
    dotColor: 'var(--teal)',
    chipCls: 'chip-teal',
  },
  {
    icon: '📘',
    current: false,
    degree: 'Higher Secondary Certificate (HSC)',
    inst: 'Shahid Syed Nazrul Islam College, Mymensingh, Bangladesh',
    period: '2019 – 2021',
    gpa: '5.00 / 5.00',
    detail: 'Science Group  ·  Total Marks: 1,159 out of 1,300',
    dotColor: 'var(--blue)',
    chipCls: 'chip-blue',
  },
  {
    icon: '📗',
    current: false,
    degree: 'Secondary School Certificate (SSC)',
    inst: 'Atharabari M.C. High School, Mymensingh, Bangladesh',
    period: '2018',
    gpa: '5.00 / 5.00',
    detail: 'Science Group  ·  Total Marks: 1,146 out of 1,300',
    dotColor: 'var(--green)',
    chipCls: 'chip-green',
  },
  {
    icon: '🏅',
    current: false,
    degree: 'Junior School Certificate (JSC)',
    inst: 'Atharabari M.C. High School, Mymensingh — Dhaka Board',
    period: '2016',
    gpa: '5.00 / 5.00',
    detail: 'Talentpool Scholarship  ·  Ranked 6th in Ishwarganj Upazilla',
    dotColor: 'var(--amber)',
    chipCls: 'chip-amber',
  },
];

// ─── Achievements data ──────────────────────────────────────────────────────
const AWARDS = [
  {
    icon: '🏆',
    chipCls: 'chip-amber',
    title: "Vice Chancellor's Scholarship",
    org: 'Metropolitan University · 2025, 2026',
    desc: 'Awarded in recognition of outstanding academic performance — CGPA of 3.93 out of 4.00 in the BSc CSE programme.',
  },
  {
    icon: '🥇',
    chipCls: 'chip-teal',
    title: 'Talentpool Scholarship',
    org: 'Dhaka Board (JSC) · 2016',
    desc: 'Government merit scholarship awarded for academic excellence. Ranked 6th position across all students in Ishwarganj Upazilla.',
  },
  {
    icon: '⚡',
    chipCls: 'chip-blue',
    title: '200+ Codeforces Problems',
    org: 'Competitive Programming · Ongoing',
    desc: 'Consistent algorithmic problem-solving record across data structures, dynamic programming, graph theory, and greedy algorithms.',
  },
];

// ─── Full-form activities (V5 bug: these were abbreviated) ──────────────────
const ACTIVITIES = [
  { icon: '🎙️', text: 'Campus Ambassador — ICT Olympiad (Season 3)' },
  { icon: '🏁',  text: 'Participant — ICT Olympiad Selection Round (Season 2)' },
  { icon: '🏏',  text: 'Volunteer — Bangladesh Premier League (BPL) 2024' },
  { icon: '🚨',  text: 'Volunteer — Metropolitan University Disaster Response Unit (MUDRU)' },
  { icon: '🔬',  text: 'Participant — Scientific Conference (Campus-based Academic Activity)' },
];

// ─── Education Component ────────────────────────────────────────────────────
const Education = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="s-edu" style={{ padding: '112px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>

          {/* Section header */}
          <div style={{ maxWidth: 640, marginBottom: 64 }}>
            <div className="section-eyebrow">
              <span className="t-label">Education & Achievements</span>
            </div>
            <h2 className="t-section">
              Academic record,{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--violet)' }}>
                consistently excellent.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* ── Timeline — 3 of 5 columns ─────────────────────── */}
            <div className="lg:col-span-3">
              {/* Visual explanation: we use padding-left to create room for
                  the timeline rail and dot on the left side. */}
              <div style={{ position: 'relative', paddingLeft: 40 }}>
                {/* Vertical gradient line */}
                <div className="timeline-rail" />

                <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                  {EDU.map((e, i) => (
                    <div key={i} style={{ position: 'relative' }}>
                      {/* Timeline dot — filled if current, outline if past */}
                      <div className="timeline-dot" style={{
                        background: e.current ? e.dotColor : '#FFFFFF',
                        border: `2.5px solid ${e.dotColor}`,
                        boxShadow: e.current ? `0 0 12px ${e.dotColor}66` : 'none',
                      }} />

                      <TiltCard style={{ padding: 22 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap',
                                       alignItems: 'flex-start', justifyContent: 'space-between',
                                       gap: 12 }}>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center',
                                           flexWrap: 'wrap', gap: 8, marginBottom: 5 }}>
                              <span style={{ fontSize: 18 }}>{e.icon}</span>
                              <span style={{ fontWeight: 600, color: 'var(--ink)',
                                              fontSize: '0.94rem', lineHeight: 1.3 }}>
                                {e.degree}
                              </span>
                              {e.current && (
                                <span className="chip chip-teal"
                                      style={{ fontSize: '0.62rem', padding: '2px 8px' }}>
                                  Current
                                </span>
                              )}
                            </div>
                            <p style={{ color: 'var(--muted)', fontSize: '0.83rem',
                                         marginBottom: 4 }}>
                              {e.inst}
                            </p>
                            <p style={{ color: 'var(--soft)',
                                         fontFamily: 'JetBrains Mono, monospace',
                                         fontSize: '0.72rem' }}>
                              {e.detail}
                            </p>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column',
                                         alignItems: 'flex-end', gap: 7, flexShrink: 0 }}>
                            <span className="chip chip-slate"
                                  style={{ fontFamily: 'JetBrains Mono, monospace',
                                           fontSize: '0.67rem' }}>
                              {e.period}
                            </span>
                            <span style={{ color: e.dotColor, fontWeight: 700,
                                            fontSize: '0.9rem' }}>
                              GPA {e.gpa}
                            </span>
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Awards + Activities — 2 of 5 columns ──────────── */}
            <div className="lg:col-span-2"
                 style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              <p className="t-label" style={{ color: 'var(--soft)', marginBottom: 4 }}>
                Honors & Recognition
              </p>

              {AWARDS.map(a => (
                <TiltCard key={a.title} style={{ padding: 20 }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 24, flexShrink: 0, lineHeight: 1 }}>{a.icon}</span>
                    <div>
                      <h4 style={{ fontWeight: 600, color: 'var(--ink)',
                                    fontSize: '0.9rem', marginBottom: 4 }}>
                        {a.title}
                      </h4>
                      <span className={`chip ${a.chipCls}`}
                            style={{ fontSize: '0.63rem', padding: '2px 8px',
                                     marginBottom: 8, display: 'inline-flex' }}>
                        {a.org}
                      </span>
                      <p style={{ color: 'var(--muted)', fontSize: '0.82rem',
                                   lineHeight: 1.7, marginTop: 4 }}>
                        {a.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              ))}

              {/* Full-form activities — V5 had these abbreviated, V6 writes them in full */}
              <TiltCard style={{ padding: 20 }}>
                <p className="t-label" style={{ marginBottom: 16, color: 'var(--soft)' }}>
                  Extracurricular & Leadership Activities
                </p>
                {ACTIVITIES.map(({ icon, text }) => (
                  <div key={text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start',
                                           marginBottom: 13, lineHeight: 1.55 }}>
                    <span style={{ fontSize: 15, flexShrink: 0, marginTop: 2 }}>{icon}</span>
                    <span style={{ color: 'var(--muted)', fontSize: '0.84rem' }}>{text}</span>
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

export default Education;
