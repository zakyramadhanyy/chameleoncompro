'use client';

import { useState, type CSSProperties } from 'react';
import { Art } from './Art';

/** Large media block. There is no film yet, so "Play Video" only animates the still. */
export function Media({ art, image, label, style }: { art: string; image?: string; label?: string; style?: CSSProperties }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div style={style}>
      <div className="media fade-up" data-playing={playing}>
        <Art art={art} image={image} />
        {label && (
          <div className="play">
            <button type="button" onClick={() => setPlaying(p => !p)}>{playing ? 'Pause' : 'Play Video'}</button>
            <small>{label}</small>
          </div>
        )}
      </div>
    </div>
  );
}
