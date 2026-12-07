import {Narration} from './narration';
import durations from './narration-frames.json';
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';

const scenes = [
  ['캐릭터 스튜디오', '학생은 캐릭터를 그리고,\n교사는 성장을 봐요.', '캐릭터 스튜디오에 오신걸 환영합니다. 함께 보실까요?', 'wave', 9],
  ['기본형', '첫 선은 루미와 함께', '학생은 얼굴과 몸의 비율을 살펴보고\n안내선을 따라 기본형을 그려요.', 'base-guide', 9],
  ['턴어라운드', '옆에서 보면\n어떤 모습일까요?', '같은 캐릭터를 여러 방향에서 그리며\n입체적인 모양을 익혀요.', 'turnaround', 9],
  ['동작 연습', '같은 루미, 다른 몸짓', '팔과 다리의 방향을 바꿔\n인사하고 달리고 뛰는 모습을 표현해요.', 'poses', 8],
  ['작품 제출', '내 손으로 완성!', '완성한 작품을 제출하면 팡파레가 울려요.', 'jump', 8],
  ['학습 기록', '오늘 어디까지 했을까?', '교사는 학생의 진행 상황을 확인하고\n학습 기록을 엑셀로 내려받을 수 있어요.', 'record', 6.5],
  ['캐릭터 스튜디오', '나만의 캐릭터를\n그려 볼까요?', '첫 화면에서 ‘실습 시작하기’를 눌러 보세요.', 'final', 10],
];
const fps = 24;
export const trailerFrames = scenes.reduce((total, scene) => total + scene[4] * fps, 0);
const green = '#104c38';
const orange = '#ffae60';
function Art({name, style}) {
  return <Img src={staticFile('process/' + name + '.svg')} style={{width:'100%', height:'100%', objectFit:'contain', ...style}}/>;
}
function Scene({scene, index}) {
  const f = useCurrentFrame();
  const [label,title,copy,art,seconds] = scene;
  const dark = [0,4,6].includes(index);
  const ink = dark ? '#fff7e8' : green;
  const enter = Math.min(1,f/12);
  const pose = ['wave','run','jump'][Math.floor(f/80)%3];
  return <AbsoluteFill style={{background:dark?green:'#fbf6e9',color:ink,fontFamily:'Malgun Gothic, sans-serif',padding:60}}>
    <div style={{display:'flex',justifyContent:'space-between',fontWeight:700,fontSize:23,letterSpacing:2}}><span>캐릭터 스튜디오</span><span>CHARACTER STUDIO</span></div>
    <div style={{position:'absolute',left:60,top:185,width:635,transform:'translateY('+((1-enter)*14)+'px)'}}>
      <span style={{display:'inline-block',borderRadius:22,padding:'6px 18px',background:orange,color:green,fontSize:23,fontWeight:800}}>{label}</span>
      <h1 style={{whiteSpace:'pre-line',fontSize:53,lineHeight:1.33,letterSpacing:-3,margin:'23px 0'}}>{title}</h1>
    </div>
    <div style={{position:'absolute',right:55,top:135,width:500,height:425,borderRadius:36,backgroundColor:'#e5f2d9',backgroundImage:'radial-gradient(#b7d4b6 2px, transparent 2px)',backgroundSize:'22px 22px',overflow:'hidden',display:'flex',alignItems:'center',justifyContent:'center'}}>
      {art==='final'?<Img src={staticFile('process/final.png')} style={{width:'95%',borderRadius:8}}/>:
       art==='record'?<div style={{width:'82%',background:'white',borderRadius:20,padding:25,color:green}}><strong style={{fontSize:28}}>내 학습 기록</strong>{['기본형','턴어라운드','동작 연습'].map((s,i)=><div key={s} style={{marginTop:20,fontSize:23}}>{s}<div style={{height:9,background:'#dce9df',borderRadius:6,marginTop:5}}><div style={{height:'100%',borderRadius:6,width:Math.min(100,Math.max(0,(f-i*15)*3))+'%',background:'#429269'}}/></div></div>)}</div>:
       <Art name={art==='poses'?pose:art} style={{width:'94%',height:'95%',transform:'translateY('+Math.sin(f/16)*4+'px)'}}/>}
    </div>
    <div style={{position:'absolute',top:art==='final'?564:586,left:60,right:60,textAlign:'center',fontWeight:700,fontSize:32}}><Sequence from={0} layout="none"><Narration film="trailer" index={index} text={copy}/></Sequence>
      {art === 'final' && <Sequence from={durations.trailer[index]} layout="none">
        <Audio src={staticFile('narration/trailer-7.wav')}/>
        <span style={{fontSize:30,lineHeight:1.35}}>캐릭터 스튜디오는 교사와 학생이 함께 작품을 공유하고<br/>활동할 수 있는 웹페이지에요.</span>
      </Sequence>}
    </div>
    <div style={{position:'absolute',left:60,right:60,bottom:50,display:'flex',gap:9}}>{scenes.map((s,i)=><div key={i} style={{height:6,flex:s[4],background:dark?'#42745d':'#d5decf',borderRadius:4,overflow:'hidden'}}><div style={{background:dark?orange:green,height:'100%',width:(i<index?100:i===index?100*f/(seconds*fps-1):0)+'%'}}/></div>)}</div>
  </AbsoluteFill>;
}
export function Trailer() {
  let start = 0;
  return <AbsoluteFill><Audio src={staticFile('trailer-score.wav')} volume={0.16}/>{scenes.map((scene,index)=>{
    const from = start;
    start += scene[4]*fps;
    return <Sequence key={index} from={from} durationInFrames={scene[4]*fps}><Scene scene={scene} index={index}/></Sequence>;
  })}</AbsoluteFill>;
}
