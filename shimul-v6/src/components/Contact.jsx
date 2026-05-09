import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

// ─── Contact links data ──────────────────────────────────────────────────────
const CONTACT_LINKS = [
  {
    icon: '✉️', label: 'Email',
    value: 'shimulc17@gmail.com',
    href: 'mailto:shimulc17@gmail.com',
    chipCls: 'chip-teal', accentColor: 'var(--teal)',
  },
  {
    icon: '🐙', label: 'GitHub',
    value: 'github.com/ShimulCoding',
    href: 'https://github.com/ShimulCoding',
    chipCls: 'chip-slate', accentColor: 'var(--ink)',
  },
  {
    icon: '⚡', label: 'Codeforces',
    value: 'shimulc17',
    href: 'https://codeforces.com/profile/shimulc17',
    chipCls: 'chip-amber', accentColor: 'var(--amber)',
  },
  {
    icon: '📱', label: 'Phone',
    value: '+880 1990 019201',
    href: 'tel:+8801990019201',
    chipCls: 'chip-blue', accentColor: 'var(--blue)',
  },
];

// ─── Contact Component ───────────────────────────────────────────────────────
const Contact = () => {
  const { ref, isVisible } = useReveal();
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [msg, setMsg]         = useState('');
  const [sent, setSent]       = useState(false);

  // Opens mailto pre-filled, then shows a success confirmation in-page.
  // This zero-backend approach works reliably without any server setup.
  const handleSubmit = (e) => {
    e.preventDefault();
    const sub  = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
    window.location.href = `mailto:shimulc17@gmail.com?subject=${sub}&body=${body}`;
    setSent(true);
    setName(''); setEmail(''); setMsg('');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="s-contact" style={{ padding: '112px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>

          {/* Section header */}
          <div style={{ maxWidth: 640, marginBottom: 64 }}>
            <div className="section-eyebrow">
              <span className="t-label" style={{ color: 'var(--rose)' }}>Contact</span>
            </div>
            <h2 className="t-section">
              Let's start a{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>conversation.</em>
            </h2>
            <p className="t-body" style={{ marginTop: 14, maxWidth: 480 }}>
              Have a research opportunity, collaboration idea, project proposal, or just want
              to connect? I'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* ── Left: Contact link cards — 2 of 5 cols ─────── */}
            <div className="lg:col-span-2"
                 style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {CONTACT_LINKS.map(l => {
                const external = l.href.startsWith('http');
                return (
                <a key={l.label}
                   href={l.href}
                   target={external ? '_blank' : undefined}
                   rel={external ? 'noopener noreferrer' : undefined}
                   className="card-v6"
                   style={{ display: 'flex', alignItems: 'center', gap: 14,
                            padding: '14px 18px', textDecoration: 'none' }}>
                  {/* Icon box */}
                  <div style={{
                    width: 42, height: 42, borderRadius: 11, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, background: '#F8FAFC',
                    border: '1px solid rgba(0,0,0,0.06)',
                  }}>
                    {l.icon}
                  </div>
                  {/* Text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.66rem',
                                  color: 'var(--soft)', letterSpacing: '0.1em',
                                  textTransform: 'uppercase', marginBottom: 2 }}>
                      {l.label}
                    </p>
                    <p style={{ color: l.accentColor, fontWeight: 600, fontSize: '0.86rem',
                                  overflow: 'hidden', textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap' }}>
                      {l.value}
                    </p>
                  </div>
                  {/* Arrow */}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                       stroke="var(--soft)" strokeWidth="2" strokeLinecap="round"
                       strokeLinejoin="round" style={{ flexShrink: 0 }}>
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              );})}

              {/* Availability note */}
              <div style={{ marginTop: 8, padding: '16px 18px', borderRadius: 14,
                             background: 'rgba(13,148,136,0.06)',
                             border: '1px solid rgba(13,148,136,0.12)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span className="status-dot" />
                  <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--ink)' }}>
                    Currently Available
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                  Open to research positions, internships, thesis collaborations, and
                  full-stack development projects.
                </p>
              </div>
            </div>

            {/* ── Right: Message form — 3 of 5 cols ───────────── */}
            <div className="lg:col-span-3">
              <div className="card-v6" style={{ padding: 32 }}>

                {/* Success banner — shows after form submission */}
                {sent && (
                  <div className="form-success" style={{
                    background: 'rgba(13,148,136,0.08)',
                    border: '1px solid rgba(13,148,136,0.2)',
                    borderRadius: 12, padding: '14px 18px',
                    display: 'flex', alignItems: 'center', gap: 10,
                    marginBottom: 20,
                  }}>
                    <span style={{ fontSize: 20 }}>✅</span>
                    <div>
                      <p style={{ fontWeight: 600, color: 'var(--teal)',
                                   fontSize: '0.9rem', marginBottom: 2 }}>
                        Email client opened!
                      </p>
                      <p style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>
                        Your message is pre-filled. Just hit Send.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                       style={{ marginBottom: 18 }}>
                    <div>
                      <label htmlFor="contact-name" className="t-label"
                             style={{ display: 'block', marginBottom: 8, color: 'var(--soft)' }}>
                        Your Name
                      </label>
                      <input id="contact-name" name="name" autoComplete="name"
                             className="input-v6" type="text" placeholder="John Doe"
                             value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="t-label"
                             style={{ display: 'block', marginBottom: 8, color: 'var(--soft)' }}>
                        Your Email
                      </label>
                      <input id="contact-email" name="email" autoComplete="email"
                             className="input-v6" type="email"
                             placeholder="john@university.edu"
                             value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <label htmlFor="contact-message" className="t-label"
                           style={{ display: 'block', marginBottom: 8, color: 'var(--soft)' }}>
                      Message
                    </label>
                    <textarea id="contact-message" name="message" rows={5}
                              className="input-v6"
                              style={{ resize: 'vertical', minHeight: 120 }}
                              placeholder="Tell me about your opportunity, research topic, or project idea..."
                              value={msg} onChange={e => setMsg(e.target.value)} required />
                  </div>

                  <button type="submit" className="btn-primary"
                          style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                         strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Footer ──────────────────────────────────────────────────────────────────
export const Footer = () => (
  <footer style={{
    background: 'var(--c-footer)',
    borderTop: '1px solid rgba(0,0,0,0.06)',
    padding: '32px 24px',
  }}>
    <div style={{
      maxWidth: 1100, margin: '0 auto',
      display: 'flex', flexWrap: 'wrap',
      justifyContent: 'space-between', alignItems: 'center', gap: 12,
    }}>
      {/* Left: name + copyright */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700,
                        fontSize: '1.1rem', color: 'var(--ink)' }}>Shimul</span>
        <span style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic',
                        fontWeight: 500, fontSize: '1.1rem', color: 'var(--teal)' }}>Chowdhury.</span>
        <span style={{ color: 'var(--soft)', fontSize: '0.82rem', marginLeft: 4 }}>
          © {new Date().getFullYear()} · All rights reserved
        </span>
      </div>

      {/* Right: tech stack credit */}
      <p style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.68rem', color: 'var(--soft)',
        letterSpacing: '0.05em',
      }}>
        Crafted with React · Vite · Tailwind CSS
      </p>
    </div>
  </footer>
);

export default Contact;
