'use client';

import Image from 'next/image';
import { useState } from 'react';
import { formatDate, insightCategories, insights } from '@/content/insights';
import type { InsightCategory } from '@/content/types';
import { TransitionLink } from '../chrome/TransitionLink';

const filters: ('all' | InsightCategory)[] = ['all', ...insightCategories];

/** News front page: the newest story leads, the next two sit side by side, older ones follow as compact rows. */
export function InsightIndex() {
  const [filter, setFilter] = useState<'all' | InsightCategory>('all');
  const visible = insights.filter(t => filter === 'all' || filter === t.cat);

  return (
    <section aria-label="Latest insights">
      <div className="news-bar">
        <div className="tfilters">
          {filters.map(f => (
            <button key={f} type="button" aria-pressed={f === filter} data-active={f === filter} onClick={() => setFilter(f)}>
              {f === 'all' ? 'Latest' : f}
            </button>
          ))}
        </div>
        <p>Updated <time dateTime={insights[0].date}>{formatDate(insights[0].date)}</time></p>
      </div>
      <div className="news">
        {/* Every story stays in the HTML; filtering only hides */}
        {insights.map(t => {
          const place = visible.indexOf(t);
          const slot = place === 0 ? 'lead' : place < 3 ? 'half' : 'row';
          return (
            <article key={t.slug} data-slot={slot} hidden={place < 0}>
              <TransitionLink href={`/insight/${t.slug}`}>
                <div className="news-photo">
                  <Image src={t.image} alt={t.alt} fill preload={t === insights[0]}
                    sizes={slot === 'lead' ? '(max-width:900px) 100vw, 62vw' : '(max-width:900px) 100vw, 31vw'} />
                </div>
                <div className="news-text">
                  <p className="news-meta"><b>{t.cat}</b><time dateTime={t.date}>{formatDate(t.date)}</time></p>
                  <h2>{t.title}</h2>
                  <p>{t.summary}</p>
                </div>
              </TransitionLink>
            </article>
          );
        })}
      </div>
    </section>
  );
}
