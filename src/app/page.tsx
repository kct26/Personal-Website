import Image from 'next/image';
import type { CSSProperties } from 'react';
import Demos from '@/components/Demos';
import Diagram, { THUMB_COLORS } from '@/components/diagrams';
import Reveal from '@/components/Reveal';
import { awards, certifications, education, experience, focusAreas, languages, profile, projects, skills } from '@/data/content';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'What I Do', href: '#focus' },
  { label: 'Demos', href: '#demos' },
  { label: 'Projects', href: '#projects' },
  { label: 'Background', href: '#background' },
];

const delay = (i: number): CSSProperties => ({ transitionDelay: `${i * 80}ms` });

const external = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});

const ICONS: Record<string, JSX.Element> = {
  Email: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#c0392b" strokeWidth="2">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M3.5 6.5l8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#0a66c2">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#151515">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.2-6.086 8.2-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
};

export default function Home() {
  return (
    <>
      <Reveal />

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="top-id">
            <Image src={profile.photo} alt={profile.fullName} width={72} height={72} className="top-photo" priority />
            <span className="top-name">{profile.name}</span>
          </a>

          <nav aria-label="Sections" className="top-nav">
            {NAV.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="top-right">
            <span className="top-status">
              <span className="pulse-dot" /> Open to co-op and internships
            </span>
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} {...external(l.href)} className="top-icon" aria-label={l.label} title={l.label}>
                {ICONS[l.label]}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main id="top" className="content">
        {/* About + live demos */}
        <section id="about" className="section">
          <div className="wrap about-grid">
            <div data-reveal>
              <h1 className="section-title">About Me</h1>
              <p className="lead">Welcome! I&apos;m Kyle.</p>
              {profile.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <dl className="skills">
                {skills.map((sk) => (
                  <div key={sk.label}>
                    <dt>{sk.label}</dt>
                    <dd>{sk.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div id="focus" className="focus-list">
              <h2 className="focus-heading" data-reveal>What I Do</h2>
              {focusAreas.map((f, i) => (
                <article key={f.title} className="card focus-card" data-reveal style={delay(i + 1)}>
                  <div className="thumb" style={{ background: THUMB_COLORS[f.diagram] }}>
                    <Diagram name={f.diagram} />
                  </div>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.description}</p>
                    <ul className="checks">
                      {f.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Demos */}
        <section id="demos" className="section">
          <div className="wrap">
            <h2 className="section-title" data-reveal>Try My Work</h2>
            <p className="section-intro" data-reveal>
              Small live versions of things I build and practice. Click around: everything is computed as you go.
            </p>
            <div className="demos-wrap" data-reveal>
              <Demos />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="wrap">
            <h2 className="section-title" data-reveal>Projects</h2>
            <div className="project-list">
              {projects.map((p, i) => (
                <article key={p.title} className="card project-card" data-reveal style={delay(i)}>
                  <div className="thumb" style={{ background: THUMB_COLORS[p.diagram] }}>
                    <Diagram name={p.diagram} />
                  </div>
                  <div className="project-body">
                    <div className="row-between">
                      <h3>{p.title}</h3>
                      <span className="muted small nowrap">{p.period}</span>
                    </div>
                    <p>{p.description}</p>
                    <ul className="bullets">
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <div className="project-foot">
                      <div className="tags">
                        {p.tags.map((t) => (
                          <span key={t} className="tag">{t}</span>
                        ))}
                      </div>
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} {...external(l.href)} className="arrow-link">
                          {l.label} <span aria-hidden="true">→</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Background: experience, awards and education together */}
        <section id="background" className="section">
          <div className="wrap">
            <h2 className="section-title" data-reveal>Background</h2>
            <div className="bg-grid">
              <div className="bg-col" data-reveal>
                <h3 className="bg-heading">Experience &amp; Leadership</h3>
                <ol className="timeline">
                  {experience.map((e) => (
                    <li key={e.role} className="timeline-item">
                      <h4>{e.role}</h4>
                      <p className="muted small">
                        {e.period} · {e.org} · {e.location}
                      </p>
                      {e.bullets.map((b) => (
                        <p key={b} className="timeline-text">{b}</p>
                      ))}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-col" data-reveal style={delay(1)}>
                <h3 className="bg-heading">Competitions &amp; Awards</h3>
                <ul className="awards">
                  {awards.map((a) => (
                    <li key={`${a.event}${a.date}`} className="award">
                      <div className="award-top">
                        <span className="award-result">{a.result}</span>
                        <span className="muted small nowrap">{a.date}</span>
                      </div>
                      <span className="award-event">{a.event}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="bg-heading bg-subheading">Certifications</h3>
                <ul className="awards">
                  {certifications.map((c) => (
                    <li key={c.title} className="award">
                      <div className="award-top">
                        <span className="award-result">{c.title}</span>
                        {c.date && <span className="muted small nowrap">{c.date}</span>}
                      </div>
                      <span className="award-event">{c.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-col" data-reveal style={delay(2)}>
                <h3 className="bg-heading">Education</h3>
                {education.map((ed) => (
                  <div key={ed.school} className="edu">
                    <h4>{ed.school}</h4>
                    <p className="edu-degree">{ed.degree}</p>
                    <p className="muted small">
                      {ed.period} · {ed.location}
                    </p>
                    <dl className="edu-details">
                      {ed.details.map((dd) => (
                        <div key={dd.label}>
                          <dt>{dd.label}</dt>
                          <dd>{dd.text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
                <p className="muted small languages">
                  <strong>Languages:</strong> {languages}
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="wrap row-between">
            <span>© 2026 {profile.name}</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </main>
    </>
  );
}
