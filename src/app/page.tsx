import Image from 'next/image';
import type { CSSProperties } from 'react';
import Diagram, { THUMB_COLORS } from '@/components/diagrams';
import Reveal from '@/components/Reveal';
import {
  awards,
  education,
  experience,
  focusAreas,
  heroFigures,
  languages,
  profile,
  projects,
  stats,
} from '@/data/content';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'What I do', href: '#focus' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
];

const delay = (i: number): CSSProperties => ({ transitionDelay: `${i * 90}ms` });

function isExternal(href: string) {
  return href.startsWith('http');
}

export default function Home() {
  return (
    <>
      <Reveal />

      <nav className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="nav-name">{profile.name}</a>
          <ul className="nav-links">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <header className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="eyebrow" data-reveal style={delay(0)}>
                <span className="pulse-dot" /> {profile.location} · Open to co-op and internships
              </p>
              <h1 className="hero-title" data-reveal style={delay(1)}>
                {profile.name}
              </h1>
              <p className="hero-headline" data-reveal style={delay(2)}>
                {profile.headline}
              </p>
              <p className="hero-tagline" data-reveal style={delay(3)}>
                {profile.tagline}
              </p>
              <div className="hero-actions" data-reveal style={delay(4)}>
                {profile.links.map((l, i) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className={i === 0 ? 'btn btn-primary' : 'btn'}
                    {...(isExternal(l.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-photo" data-reveal style={delay(2)}>
              <Image
                src={profile.photo}
                alt={profile.fullName}
                width={420}
                height={630}
                priority
                sizes="(max-width: 860px) 60vw, 340px"
              />
              <div className="photo-badge">
                <strong>37th</strong> ICPC North America Mid-Atlantic Regional
              </div>
            </div>
          </div>

          <div className="wrap">
            <dl className="stats" data-reveal>
              {stats.map((s) => {
                const n = parseInt(s.value, 10);
                const suffix = s.value.replace(String(n), '');
                return (
                  <div key={s.label} className="stat">
                    <dt className="stat-value" data-count={n} data-suffix={suffix}>
                      {s.value}
                    </dt>
                    <dd className="stat-label">{s.label}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </header>

        {/* ---------- About ---------- */}
        <section id="about" className="section">
          <div className="wrap about-grid">
            <div className="about-text" data-reveal>
              <h2 className="section-title">About Me</h2>
              <p className="lead">Welcome! I&apos;m Kyle, also known as Khoa.</p>
              {profile.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="about-figs">
              {heroFigures.map((f, i) => (
                <figure key={f.diagram} className="fig" data-reveal style={delay(i)}>
                  <div className="fig-frame">
                    <Diagram name={f.diagram} />
                  </div>
                  <figcaption>{f.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- What I do ---------- */}
        <section id="focus" className="section section-tint">
          <div className="wrap">
            <h2 className="section-title" data-reveal>What I Do</h2>
            <div className="focus-grid">
              {focusAreas.map((f, i) => (
                <article key={f.title} className="card focus-card" data-reveal style={delay(i)}>
                  <div className="thumb" style={{ background: THUMB_COLORS[f.diagram] }}>
                    <Diagram name={f.diagram} />
                  </div>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="section">
          <div className="wrap">
            <h2 className="section-title" data-reveal>Projects</h2>
            <div className="project-list">
              {projects.map((p, i) => (
                <article key={p.title} className="card project-card" data-reveal style={delay(i)}>
                  <div className="thumb thumb-lg" style={{ background: THUMB_COLORS[p.diagram] }}>
                    <Diagram name={p.diagram} />
                  </div>
                  <div className="project-body">
                    <div className="row-between">
                      <h3>{p.title}</h3>
                      <span className="muted small">{p.period}</span>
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
                      {p.links.length > 0 && (
                        <div className="project-links">
                          {p.links.map((l) => (
                            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="arrow-link">
                              {l.label} <span aria-hidden="true">→</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section id="experience" className="section section-tint">
          <div className="wrap">
            <h2 className="section-title" data-reveal>Experience &amp; Leadership</h2>
            <ol className="timeline">
              {experience.map((e, i) => (
                <li key={e.role} className="timeline-item" data-reveal style={delay(i)}>
                  <div className="row-between">
                    <h3>{e.role}</h3>
                    <span className="muted small nowrap">{e.period}</span>
                  </div>
                  <p className="muted">
                    {e.org} · {e.location}
                  </p>
                  <ul className="bullets">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Awards ---------- */}
        <section id="awards" className="section">
          <div className="wrap">
            <h2 className="section-title" data-reveal>Competitions &amp; Awards</h2>
            <ul className="awards">
              {awards.map((a, i) => (
                <li key={`${a.event}${a.date}`} className="award" data-reveal style={delay(i % 4)}>
                  <span className="award-result">{a.result}</span>
                  <span className="award-event">{a.event}</span>
                  <span className="muted small nowrap">{a.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Education ---------- */}
        <section id="education" className="section section-tint">
          <div className="wrap">
            <h2 className="section-title" data-reveal>Education</h2>
            <div className="edu-grid">
              {education.map((ed, i) => (
                <article key={ed.school} className="card edu-card" data-reveal style={delay(i)}>
                  <p className="muted small">{ed.period}</p>
                  <h3>{ed.school}</h3>
                  <p className="edu-degree">{ed.degree}</p>
                  <p className="muted small">{ed.location}</p>
                  <dl className="edu-details">
                    {ed.details.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
            <p className="muted languages" data-reveal>
              <strong>Languages:</strong> {languages}
            </p>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="section contact">
          <div className="wrap" data-reveal>
            <h2 className="contact-title">Let&apos;s talk.</h2>
            <p className="contact-text">
              I&apos;m looking for co-op and internship opportunities. The best way to reach me is email.
            </p>
            <div className="hero-actions">
              {profile.links.map((l, i) => (
                <a
                  key={l.label}
                  href={l.href}
                  className={i === 0 ? 'btn btn-primary' : 'btn'}
                  {...(isExternal(l.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap row-between">
          <span>© 2026 {profile.name}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
