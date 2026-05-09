import React from 'react';
import Navbar        from './components/Navbar';
import Hero          from './components/Hero';
import About         from './components/About';
import Skills        from './components/Skills';
import Projects      from './components/Projects';
import Education     from './components/Education';
import Presentations from './components/Presentations';
import Contact, { Footer } from './components/Contact';

/**
 * App — Root Component (Version 6)
 *
 * ┌─────────────────────────────────────────────────────────────────┐
 * │  Section         Background       Primary Accent                │
 * ├─────────────────────────────────────────────────────────────────┤
 * │  Hero            Warm Cream       Teal + Amber blobs            │
 * │  About           Soft Mint        Teal highlights               │
 * │  Skills          Warm Amber       Teal / Blue / Amber bars      │
 * │  Projects        Sky Blue         4 unique project colors       │
 * │  Education       Soft Lavender    Violet / Teal / Blue dots     │
 * │  Presentations   Warm Peach       Amber + Violet                │
 * │  Contact         Soft Rose        Rose + Teal                   │
 * │  Footer          Neutral          Minimal                       │
 * └─────────────────────────────────────────────────────────────────┘
 *
 * Psychological scroll flow (Identity → Capability → Proof → Track
 * Record → Communication → Action) is intentional. Each section
 * answers the next unspoken question in the visitor's mind.
 */
const App = () => (
  <div>
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
    <Navbar />
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Presentations />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default App;
