import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Check,
  Cloud,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  FileSpreadsheet,
  FileText,
  Flame,
  Github,
  Globe,
  Linkedin,
  Mail,
  Moon,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { portfolioData } from './data/portfolioData';

const SKILL_ICONS = {
  hard: Briefcase,
  soft: Sparkles,
  tools: Wrench,
};

const TOOL_ICONS = {
  excel: FileSpreadsheet,
  tableau: BarChart3,
  streamlit: Flame,
  python: Code2,
  sql: Database,
  ml: Cpu,
  google: Cloud,
  github: Github,
};

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('salsa_lang');
      return saved === 'en' || saved === 'id' ? saved : 'id';
    } catch {
      return 'id';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('salsa_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [expFilter, setExpFilter] = useState('all');
  const [certFilter, setCertFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('salsa_theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('salsa_lang', lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const t = portfolioData[lang];
  const { meta } = portfolioData;

  const filteredExp = t.experience.items.filter((item) =>
    expFilter === 'all' ? true : item.type === expFilter
  );

  const filteredAwards = t.awards.items.filter((item) =>
    certFilter === 'all' ? true : item.category === certFilter
  );

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">{meta.monogram}</span>
            <span>{meta.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#about">{t.nav.about}</a>
            <a href="#skills">{t.nav.skills}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#awards">{t.nav.awards}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>

          <div className="topbar-controls">
            <button
              type="button"
              className="pill-btn"
              onClick={() => setLang((prev) => (prev === 'id' ? 'en' : 'id'))}
              aria-label="Toggle language"
            >
              <Globe size={14} />
              <span>{lang === 'id' ? 'ID' : 'EN'}</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label="Toggle color theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        {/* Hero / Profile */}
        <section id="about" className="hero">
          <div className="hero-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                <span>{t.hero.eyebrow}</span>
              </div>

              <h1 className="hero-title">
                {t.hero.titlePrefix}
                <mark className="hl-gold">{t.hero.titleHighlight}</mark>
                {t.hero.titleSuffix}
              </h1>

              <p className="hero-desc">{t.hero.desc}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn-primary">
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight size={16} />
                </a>
                <a href={meta.cvPath} target="_blank" rel="noreferrer" className="btn-secondary">
                  <Download size={16} />
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </div>

              <div className="hero-metrics">
                {t.hero.metrics.map((m) => (
                  <div key={m.label} className="metric-card">
                    <div className="metric-val">{m.value}</div>
                    <div className="metric-label">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="profile-card" aria-label="Profile Summary">
              <div className="profile-badge-row">
                <div className="profile-photo-wrap">
                  <img
                    src={meta.photoPath}
                    alt={meta.name}
                    className="profile-photo"
                  />
                </div>
                <span className="status-pill">{t.hero.profileCard.status}</span>
              </div>

              <h2 className="profile-name">{meta.name}</h2>
              <p className="profile-sub">
                {t.hero.profileCard.role} • {t.hero.profileCard.university}
              </p>

              <div className="profile-facts">
                {t.hero.profileCard.facts.map((fact) => (
                  <div key={fact.label} className="profile-fact">
                    <span>{fact.label}</span>
                    <span>{fact.value}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* Skills / Core Competencies */}
        <section id="skills" className="section-block">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t.skills.kicker}</span>
              <h2 className="section-title">{t.skills.title}</h2>
              <p className="section-sub">{t.skills.sub}</p>
            </div>
          </div>

          <div className="skills-3col">
            {t.skills.items.map((skill) => {
              const Icon = SKILL_ICONS[skill.id] || Briefcase;
              const topClass = skill.accent === 'gold' ? 'gold-top' : skill.accent === 'crimson' ? 'crimson-top' : '';
              return (
                <article key={skill.id} className={`skill-card ${topClass}`}>
                  <div className="skill-head">
                    <div className="skill-icon">
                      <Icon size={20} />
                    </div>
                    <h3 className="skill-title">{skill.title}</h3>
                  </div>
                  <p className="skill-desc">{skill.desc}</p>
                  <div className="chip-row">
                    {skill.tools
                      ? skill.tools.map((tool) => {
                          const ToolIcon = TOOL_ICONS[tool.icon] || Wrench;
                          return (
                            <span key={tool.name} className="chip">
                              <span
                                className="tool-logo"
                                style={{ background: tool.color, color: '#ffffff' }}
                                aria-hidden="true"
                              >
                                <ToolIcon size={11} />
                              </span>
                              <span>{tool.name}</span>
                            </span>
                          );
                        })
                      : skill.chips.map((chip) => (
                          <span key={chip} className="chip">
                            {chip}
                          </span>
                        ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Case Studies / Projects */}
        <section id="projects" className="section-block">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t.projects.kicker}</span>
              <h2 className="section-title">{t.projects.title}</h2>
              <p className="section-sub">{t.projects.sub}</p>
            </div>
          </div>

          <div className="projects-grid">
            {t.projects.items.map((proj) => (
              <article key={proj.id} className="project-card">
                <div>
                  <span className={`project-badge ${proj.gold ? 'gold' : ''}`}>
                    {proj.badge}
                  </span>
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-summary">{proj.summary}</p>
                </div>

                <div>
                  <div className="project-impact">{proj.impact}</div>
                  <div className="project-footer">
                    <button
                      type="button"
                      className="text-link-btn"
                      onClick={() => setActiveProject(proj)}
                    >
                      <span>{t.projects.viewDetail}</span>
                      <ArrowUpRight size={16} />
                    </button>

                    {proj.links && proj.links.length > 0 && (
                      <div className="project-proof-links">
                        {proj.links.map((lnk) => (
                          <a
                            key={lnk.url}
                            href={lnk.url}
                            target="_blank"
                            rel="noreferrer"
                            className="proof-pill"
                          >
                            {lnk.type === 'github' ? <Github size={12} /> : <ArrowUpRight size={12} />}
                            <span>{lnk.label}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section-block">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t.experience.kicker}</span>
              <h2 className="section-title">{t.experience.title}</h2>
              <p className="section-sub">{t.experience.sub}</p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Experience filter">
              {t.experience.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={expFilter === tab.id}
                  className={`filter-tab ${expFilter === tab.id ? 'active' : ''}`}
                  onClick={() => setExpFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="timeline">
            {filteredExp.map((item) => (
              <article key={`${item.role}-${item.org}`} className="exp-card">
                <div className="exp-top">
                  <div className="exp-org-wrap">
                    <div
                      className="org-logo-badge"
                      style={{ background: item.logoBg, color: item.logoColor }}
                      aria-hidden="true"
                    >
                      {item.logoText}
                    </div>
                    <div>
                      <h3 className="exp-role">{item.role}</h3>
                      <div className="exp-org">{item.org}</div>
                    </div>
                  </div>
                  <div className="project-proof-links">
                    <span className="exp-meta">{item.period}</span>
                    {item.certUrl && (
                      <a
                        href={item.certUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="proof-pill"
                      >
                        <span>{item.certLabel}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
                <ul className="exp-bullets">
                  {item.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Awards & Certifications */}
        <section id="awards" className="section-block">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t.awards.kicker}</span>
              <h2 className="section-title">{t.awards.title}</h2>
              <p className="section-sub">{t.awards.sub}</p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Certificate filter">
              {t.awards.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={certFilter === tab.id}
                  className={`filter-tab ${certFilter === tab.id ? 'active' : ''}`}
                  onClick={() => setCertFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="awards-grid">
            {filteredAwards.map((award) => (
              <div key={award.title} className="award-card">
                <div className="award-left">
                  <div className="award-icon">
                    <Award size={20} />
                  </div>
                  <div>
                    <div className="award-title">{award.title}</div>
                    <div className="award-meta">
                      {award.org} • {award.year}
                    </div>
                  </div>
                </div>
                {award.certUrl && (
                  <a
                    href={award.certUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="proof-pill"
                    style={{ flexShrink: 0 }}
                  >
                    <span>{t.awards.viewCert}</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-block">
          <div className="contact-box">
            <div>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.desc}</p>
            </div>

            <div className="contact-links">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${meta.email}`}
                target="_blank"
                rel="noreferrer"
                className="contact-link-card"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <Mail size={16} />
                  {t.contact.emailLabel}
                </span>
                <ArrowUpRight size={16} />
              </a>

              <button
                type="button"
                className="contact-link-card"
                style={{ width: '100%', textAlign: 'left' }}
                onClick={() => {
                  navigator.clipboard?.writeText(meta.email);
                  setCopiedEmail(true);
                  setTimeout(() => setCopiedEmail(false), 2000);
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                  {copiedEmail ? t.contact.copiedLabel : `${t.contact.copyLabel} (${meta.email})`}
                </span>
              </button>

              <a
                href={meta.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-link-card"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <Linkedin size={16} />
                  {t.contact.linkedinLabel}
                </span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={meta.github}
                target="_blank"
                rel="noreferrer"
                className="contact-link-card"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <Github size={16} />
                  {t.contact.githubLabel}
                </span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={meta.cvPath}
                target="_blank"
                rel="noreferrer"
                className="contact-link-card"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <FileText size={16} />
                  {t.contact.cvLabel}
                </span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>{t.footer.left}</span>
          <span>{t.footer.right}</span>
        </footer>
      </main>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className={`project-badge ${activeProject.gold ? 'gold' : ''}`}>
                  {activeProject.badge}
                </span>
                <h3 id="modal-project-title" className="project-title">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setActiveProject(null)}
                aria-label={t.projects.modalLabels.close}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-section" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
              <h4>{t.projects.modalLabels.problem}</h4>
              <p style={{ color: 'var(--muted)', fontSize: '0.93rem' }}>
                {activeProject.problem}
              </p>
            </div>

            <div className="modal-section">
              <h4>{t.projects.modalLabels.approach}</h4>
              <p style={{ color: 'var(--muted)', fontSize: '0.93rem' }}>
                {activeProject.approach}
              </p>
            </div>

            <div className="modal-section">
              <h4>{t.projects.modalLabels.impact}</h4>
              <p style={{ color: 'var(--fg)', fontSize: '0.93rem', fontWeight: 600 }}>
                {activeProject.impactDetail}
              </p>
            </div>

            <div className="modal-section">
              <h4>{t.projects.modalLabels.tools}</h4>
              <div className="chip-row" style={{ marginTop: 8 }}>
                {activeProject.tools.map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {activeProject.links && activeProject.links.length > 0 && (
              <div className="modal-section">
                <div className="project-proof-links">
                  {activeProject.links.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="proof-pill"
                    >
                      {lnk.type === 'github' ? <Github size={13} /> : <ArrowUpRight size={13} />}
                      <span>{lnk.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

