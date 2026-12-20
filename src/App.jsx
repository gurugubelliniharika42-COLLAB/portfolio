import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Menu,
  Moon,
  Phone,
  Send,
  Sun,
  X,
} from 'lucide-react';
import HeroScene3D from './components/HeroScene3D';
import VetNetArch3D from './components/VetNetArch3D';
import TiltCard3D from './components/TiltCard3D';
import {
  ABOUT_INFO,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  OTHER_PROJECTS,
  PROFILE,
  SKILLS,
  VETNET_TABS,
} from './data/portfolioData';

const NAV_ITEMS = [
  { href: '#vetnet', label: 'VetNet' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('ng_studio_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [activeTab, setActiveTab] = useState(VETNET_TABS[0].id);
  const [showIframe, setShowIframe] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#111210' : '#f2eee6');
    try {
      localStorage.setItem('ng_studio_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formState.name}`);
    const body = encodeURIComponent(
      `${formState.message}\n\n${formState.name}\n${formState.email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3500);
  };

  const currentTab = VETNET_TABS.find((t) => t.id === activeTab) || VETNET_TABS[0];

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand" aria-label="Home">
            <span className="brand-dot" />
            <span>{PROFILE.name}</span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              className="btn btn-outline btn-sm hide-xs"
              href={PROFILE.resumeUrl}
              download="Niharika_Gurugubelli_Resume.pdf"
            >
              <Download size={14} />
              Resume
            </a>
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO: HUMAN EDITORIAL INTRO + HD 3D HARDWARE DIORAMA */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-left">
              <div className="identity-row">
                <img
                  src={PROFILE.portraitUrl}
                  alt="Niharika Gurugubelli"
                  className="portrait-avatar"
                />
                <div className="identity-meta">
                  <strong>{PROFILE.fullName}</strong>
                  <span>
                    {PROFILE.role} · {PROFILE.location}
                  </span>
                </div>
              </div>

              <h1 className="hero-headline">{PROFILE.headline}</h1>

              <p className="hero-body">{PROFILE.introLead}</p>
              <p className="hero-body secondary">{PROFILE.introSecond}</p>

              <div className="hero-actions">
                <a href="#vetnet" className="btn btn-solid">
                  Read VetNet Case Study
                  <ArrowDownRight size={16} />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Niharika_Gurugubelli_Resume.pdf"
                  className="btn btn-outline"
                >
                  <Download size={15} />
                  Resume PDF
                </a>
                <a href="#contact" className="btn btn-text">
                  Get in touch
                </a>
              </div>

              <div className="hero-contact-strip">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon size={15} />
                  GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon size={15} />
                  LinkedIn
                </a>
                <a href={PROFILE.emailHref}>
                  <Mail size={15} />
                  {PROFILE.email}
                </a>
                <a href={PROFILE.phoneHref}>
                  <Phone size={15} />
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="hero-right">
              <HeroScene3D theme={theme} />
            </div>
          </div>
        </section>

        {/* MAJOR PROJECT: VETNET */}
        <section id="vetnet" className="section border-top">
          <div className="container">
            <div className="section-head split-head">
              <div>
                <p className="kicker">Major Project · Full-Stack Web App &amp; PWA</p>
                <h2>VetNet — Veterinary Science, Made Easier</h2>
                <p className="lead-sub">
                  A study platform for B.V.Sc. &amp; A.H. students covering 18 subjects, 162 chapters,
                  and 741 topics—built with Node.js, Express, PostgreSQL, server-generated PDFs, and
                  offline PWA caching.
                </p>
              </div>
              <a
                href={PROFILE.vetnetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Visit vetnet-app.vercel.app
                <ExternalLink size={15} />
              </a>
            </div>

            <div className="spec-strip">
              <div>
                <strong>18 Subjects</strong>
                <span>162 chapters · 741 topics · 2,043 terms</span>
              </div>
              <div>
                <strong>12 Postgres Tables</strong>
                <span>35+ REST &amp; SSR routes on Neon</span>
              </div>
              <div>
                <strong>762 SEO Pages</strong>
                <span>Verified in Google Search Console</span>
              </div>
              <div>
                <strong>9 / 9 Tests</strong>
                <span>Automated integration suite via PGlite</span>
              </div>
            </div>

            <VetNetArch3D theme={theme} />

            <div className="vetnet-split">
              <div className="case-box">
                <div className="tab-strip" role="tablist" aria-label="VetNet engineering notes">
                  {VETNET_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="tab-body" role="tabpanel">
                  <h3>{currentTab.heading}</h3>
                  {currentTab.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <ul className="plain-list">
                    {currentTab.facts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="tech-tags">
                  <span>Node.js 20+</span>
                  <span>Express 4</span>
                  <span>PostgreSQL (Neon)</span>
                  <span>Service Worker (sw.js)</span>
                  <span>PDFKit + PDF.js</span>
                  <span>HMAC-SHA256 OTP</span>
                  <span>HttpOnly JWT</span>
                  <span>PGlite</span>
                </div>
              </div>

              <TiltCard3D className="browser-card" maxTilt={3.5}>
                <div className="browser-bar">
                  <div className="traffic-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <a
                    href={PROFILE.vetnetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="browser-url"
                  >
                    vetnet-app.vercel.app
                    <ExternalLink size={12} />
                  </a>
                </div>
                <div className="browser-viewport">
                  {showIframe ? (
                    <iframe
                      src={PROFILE.vetnetUrl}
                      title="VetNet Live Application"
                      loading="lazy"
                    />
                  ) : (
                    <div className="browser-placeholder">
                      <div className="vetnet-mark">VN</div>
                      <h4>VetNet Live App</h4>
                      <p>
                        Preview the live study platform right here or open it directly in a new tab.
                      </p>
                      <div className="placeholder-btns">
                        <button
                          type="button"
                          className="btn btn-solid btn-sm"
                          onClick={() => setShowIframe(true)}
                        >
                          Load Preview
                        </button>
                        <a
                          href={PROFILE.vetnetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          Open in New Tab
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </TiltCard3D>
            </div>
          </div>
        </section>

        {/* OTHER PROJECTS */}
        <section id="projects" className="section alt-bg">
          <div className="container">
            <div className="section-head">
              <p className="kicker">Other Work</p>
              <h2>Team builds from my internship</h2>
            </div>

            <div className="cards-2">
              {OTHER_PROJECTS.map((proj) => (
                <TiltCard3D key={proj.title} className="clean-card" maxTilt={4}>
                  <span className="card-kicker">{proj.tag}</span>
                  <h3>{proj.title}</h3>
                  <p className="card-copy">{proj.description}</p>
                  <div className="tech-tags">
                    {proj.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT & SKILLS */}
        <section id="about" className="section">
          <div className="container">
            <div className="about-layout">
              <div>
                <p className="kicker">About</p>
                <h2>Background &amp; how I work</h2>
                <div className="prose-stack">
                  {ABOUT_INFO.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <dl className="detail-table">
                  {ABOUT_INFO.details.map((d) => (
                    <div key={d.label}>
                      <dt>{d.label}</dt>
                      <dd>{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="skills-column">
                <p className="kicker">Stack</p>
                <h2>What I work with</h2>
                <div className="skills-stack">
                  {SKILLS.map((group) => (
                    <div key={group.group} className="skill-group">
                      <h3>{group.group}</h3>
                      <div className="tech-tags">
                        {group.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE, EDUCATION & CERTIFICATES */}
        <section id="experience" className="section alt-bg">
          <div className="container">
            <div className="section-head">
              <p className="kicker">Experience &amp; Education</p>
              <h2>Internship, hackathons &amp; coursework</h2>
            </div>

            <div className="cards-2 exp-row">
              {EXPERIENCE.map((item) => (
                <TiltCard3D key={item.title} className="clean-card" maxTilt={4}>
                  <div className="card-top-meta">
                    <span className="card-kicker">{item.org}</span>
                    <span className="mono-meta">{item.period}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="card-copy">{item.summary}</p>
                  <ul className="plain-list">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </TiltCard3D>
              ))}
            </div>

            <div className="edu-cert-grid">
              <div>
                <h3 className="sub-title">Education</h3>
                <div className="edu-list">
                  {EDUCATION.map((ed) => (
                    <div key={ed.degree} className="edu-row">
                      <span className="mono-meta">{ed.period}</span>
                      <strong>{ed.degree}</strong>
                      <span>{ed.school}</span>
                      <em>{ed.score}</em>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="sub-title">Certificates ({CERTIFICATIONS.length})</h3>
                <div className="cert-list">
                  {CERTIFICATIONS.map((c) => (
                    <div key={c.title} className="cert-row">
                      <strong>{c.title}</strong>
                      <span>{c.issuer}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-head">
              <p className="kicker">Contact</p>
              <h2>Reach out directly</h2>
              <p className="lead-sub">
                If you&apos;re hiring for a Full-Stack or Web Developer role or want to talk about
                VetNet, you can call, email, or message me below.
              </p>
            </div>

            <div className="contact-layout">
              <div className="contact-cards">
                <div className="contact-row">
                  <a href={PROFILE.emailHref} className="contact-main">
                    <Mail size={18} />
                    <div>
                      <small>Email</small>
                      <strong>{PROFILE.email}</strong>
                    </div>
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyValue('email', PROFILE.email)}
                    aria-label="Copy email"
                  >
                    {copiedKey === 'email' ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="contact-row">
                  <a href={PROFILE.phoneHref} className="contact-main">
                    <Phone size={18} />
                    <div>
                      <small>Phone</small>
                      <strong>{PROFILE.phone}</strong>
                    </div>
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyValue('phone', PROFILE.phone)}
                    aria-label="Copy phone number"
                  >
                    {copiedKey === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row"
                >
                  <div className="contact-main">
                    <LinkedInIcon size={18} />
                    <div>
                      <small>LinkedIn</small>
                      <strong>{PROFILE.linkedinLabel}</strong>
                    </div>
                  </div>
                  <ExternalLink size={15} className="ext-icon" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row"
                >
                  <div className="contact-main">
                    <GitHubIcon size={18} />
                    <div>
                      <small>GitHub</small>
                      <strong>{PROFILE.githubLabel}</strong>
                    </div>
                  </div>
                  <ExternalLink size={15} className="ext-icon" />
                </a>
              </div>

              <form onSubmit={handleFormSubmit} className="contact-form-box">
                <label>
                  Name
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </label>
                <label>
                  Message
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about the role or project"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </label>
                <button type="submit" className="btn btn-solid">
                  <Send size={15} />
                  Send Email
                </button>
                {sentNotice && (
                  <p className="sent-msg">Opening your email app addressed to {PROFILE.email}.</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="footer-links">
            <a href={PROFILE.vetnetUrl} target="_blank" rel="noopener noreferrer">
              VetNet
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <ArrowUp size={17} />
        </button>
      )}
    </div>
  );
}
