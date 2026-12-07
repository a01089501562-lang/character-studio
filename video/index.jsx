import {Walkthrough, walkthroughFrames} from './walkthrough';
import {Trailer, trailerFrames} from './trailer';
import {ProcessFilm, processFrames} from './process-film';
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';

function Intro() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#def8ef', alignItems: 'center', justifyContent: 'center'}}>
      <h1 style={{fontFamily: 'sans-serif', fontSize: 72, opacity: Math.min(1, frame / 15)}}>
        캐릭터 스튜디오
      </h1>
    </AbsoluteFill>
  );
}

function Root() {
  return (
    <>
      <Composition id="MakingOf" component={Walkthrough} durationInFrames={walkthroughFrames} fps={24} width={1280} height={720} />
      <Composition id="Trailer" component={Trailer} durationInFrames={trailerFrames} fps={24} width={1280} height={720} />
      <Composition id="Intro" component={Intro} durationInFrames={60} fps={30} width={1280} height={720} />
      <Composition id="ProcessFilm" component={ProcessFilm} durationInFrames={processFrames} fps={24} width={1280} height={720} />
    </>
  );
}

registerRoot(Root);
