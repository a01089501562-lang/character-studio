import React from 'react';
import {Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import durations from './narration-frames.json';

export function Narration({film, index, text}) {
  const frame = useCurrentFrame();
  const length = durations[film][index];
  const words = text.trim().split(/\s+/);
  const lines = [''];
  for (const word of words) {
    const last = lines.length - 1;
    if (lines[last].length + word.length > 31) lines.push(word);
    else lines[last] = [lines[last], word].filter(Boolean).join(' ');
  }
  const position = Math.min(1, frame / length) * lines.join('').length;
  let end = 0;
  const caption = lines.find(line => (end += line.length) > position);
  return <Sequence durationInFrames={length} layout="none">
    <Audio src={staticFile('narration/' + film + '-' + index + '.wav')}/>
    <span>{caption}</span>
  </Sequence>;
}
