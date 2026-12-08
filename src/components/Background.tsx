'use client';

import { useState } from 'react';
import {
  awardsTimeline,
  educationTimeline,
  experienceTimeline,
  languages,
  type TimelineGroup,
} from '@/data/content';
import { tidy } from '@/lib/tidy';

const TABS = [
  { id: 'experience', label: 'Experience', groups: experienceTimeline },
  { id: 'awards', label: 'Awards', groups: awardsTimeline },
  { id: 'education', label: 'Education', groups: educationTimeline },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function Background() {
  const [tab, setTab] = useState<TabId>('experience');
  const index = TABS.findIndex((t) => t.id === tab);
  const current = TABS[index];

  return (
    <div className="bgx">
      <div className="bgx-tabs" role="tablist" aria-label="Background">
        <span
          className="bgx-indicator"
          style={{ width: `calc((100% - 8px) / ${TABS.length})`, transform: `translateX(${index * 100}%)` }}
          aria-hidden="true"
        />
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? 'bgx-tab active' : 'bgx-tab'}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bgx-card" role="tabpanel" key={tab}>
        {current.groups.map((g) => (
          <Group key={g.org} group={g} />
        ))}
        {tab === 'education' && (
          <p className="bgx-note">
            <strong>Languages:</strong> {tidy(languages)}
          </p>
        )}
      </div>
    </div>
  );
}

function Group({ group }: { group: TimelineGroup }) {
  return (
    <section className="tl-group">
      {group.logo ? (
        <span className={group.logoFit === 'cover' ? 'tl-mark logo cover' : 'tl-mark logo'} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={group.logo} alt="" width={46} height={46} loading="lazy" />
        </span>
      ) : (
        <span className="tl-mark" style={{ background: group.color }} aria-hidden="true">
          {group.mark}
        </span>
      )}
      <div className="tl-body">
        <h4 className="tl-org">{tidy(group.org)}</h4>
        {group.location && <p className="tl-loc">{group.location}</p>}
        {group.roles.map((r) => (
          <div key={r.title} className="tl-role">
            <div className="tl-role-head">
              <span className="tl-title">{tidy(r.title)}</span>
              <span className="tl-date">{r.date}</span>
            </div>
            {r.bullets && (
              <ul className="tl-bullets">
                {r.bullets.map((b) => (
                  <li key={b}>{tidy(b)}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
