'use client';

import { useEffect, useState } from 'react';
import type { Project } from '@/content/types';
import { TransitionLink } from '../chrome/TransitionLink';

/** Featured project on the home page, revealed by a curtain. */
export function Showreel({ project }: { project: Project }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setOn(true), 50);
    return () => clearTimeout(id);
  }, []);
  return (
    <div className={`showreel ${on ? 'on' : ''}`}>
      <div className="showreel-cluster">
        <div className="showreel-frame">
          {project.image ? <img src={project.image} alt="" decoding="async" /> : <div className="showreel-art" />}
          <div className="showreel-curtain" />
        </div>
        <span className="showreel-label">[FEATURED: {project.name.toUpperCase()}]</span>
      </div>
      <TransitionLink className="showreel-trigger" href={`/portfolio/${project.slug}`} aria-label={`Featured project: ${project.name}`} />
    </div>
  );
}
