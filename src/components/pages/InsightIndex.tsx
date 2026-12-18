'use client';

import { useState } from 'react';
import { insightCategories, insights } from '@/content/insights';
import type { InsightCategory } from '@/content/types';
import { TransitionLink } from '../chrome/TransitionLink';

const filters: ('all' | InsightCategory)[] = ['all', ...insightCategories];

export function InsightIndex() {
  const [filter, setFilter] = useState<'all' | InsightCategory>('all');
  return (
    <>
      <div className="tfilters fade-up">
        {filters.map(f => (
          <button key={f} type="button" data-active={f === filter} aria-pressed={f === filter} onClick={() => setFilter(f)}>
            {f === 'all' ? 'View all' : f}
          </button>
        ))}
      </div>
      <ul className="svc articles roles">
        {/* Hidden rather than unmounted, so rows keep their revealed state */}
        {insights.map(t => (
          <li key={t.slug} className="fade-up" style={{ display: filter === 'all' || filter === t.cat ? undefined : 'none' }}>
            <TransitionLink href={`/insight/${t.slug}`}>
              <span className="n">{t.date}</span><span className="t">{t.title}</span><span className="d"><b>{t.cat}</b>{t.summary}</span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </>
  );
}
