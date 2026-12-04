import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import durations from './narration-frames.json';

export function Narration({film, index, text}) {
  const caption = text.replace(/\s+/g, ' ').trim();
  const fontSize = Math.min(film === 'trailer' ? 32 : 28, Math.floor(1110 / caption.length));
  return <Sequence durationInFrames={durations[film][index]} layout="none">
    <Audio src={staticFile('narration/' + film + '-' + index + '.wav')}/>
    <span style={{whiteSpace: 'nowrap', fontSize}}>{caption}</span>
  </Sequence>;
}
