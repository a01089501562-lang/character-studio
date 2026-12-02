import React from 'react';
import {AbsoluteFill, Audio, Img, Series, Sequence, staticFile, useCurrentFrame} from 'remotion';
import scenes from './process-scenes.json';
import timing from './process-timing.json';

const teal = '#176c60';
const ink = '#182f36';
const durations = timing.map(([a, b]) => a + b + 22);
export const processFrames = durations.reduce((total, n) => total + n, 0);
const asset = (name) => staticFile('process/' + name);
const row = {display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24};
const rounded = {borderRadius: 20, backgroundColor: '#ffffff', overflow: 'hidden'};

function Art({file, width, height = 290}) {
  return <Img src={asset(file + '.svg')} style={{width, height, objectFit: 'contain'}} />;
}

function Card({label, children}) {
  return <div style={{...rounded, padding: '14px 25px', textAlign: 'center'}}>
    {children}<div style={{fontSize: 23, fontWeight: 700, color: teal}}>{label}</div>
  </div>;
}

function Flow({items, ending}) {
  return <div style={{...row, gap: 12}}>{items.map((item, i) =>
    <React.Fragment key={item}>
      {i > 0 && <span style={{fontSize: 40, color: teal}}>→</span>}
      <div style={{...rounded, width: 245, padding: '40px 16px', textAlign: 'center',
        backgroundColor: i === 2 && ending ? teal : '#fff', color: i === 2 && ending ? '#fff' : ink}}>
        <div style={{fontSize: 20, marginBottom: 15}}>0{i+1}</div>
        <strong style={{fontSize: 29}}>{item}</strong>
      </div>
    </React.Fragment>)}</div>;
}

function Visual({kind, second, frame}) {
  if (['compare','end'].includes(kind)) {
    const final = kind === 'end' || second;
    return <div style={{...row, gap: 40}}>
      <div style={{width: 330}}><div style={{fontSize: 21, color: teal, fontWeight: 700}}>{final ? '11월 29일 · 최종 화면' : '11월 5일 · 첫 커밋 화면'}</div>
      <div style={{fontSize: 41, fontWeight: 800, lineHeight: 1.4, marginTop: 16, whiteSpace: 'pre-line'}}>{final ? '기본형에서\n작품 제출까지' : '나의 캐릭터에\n움직임을 더하다.'}</div></div>
      <div style={{...rounded, width: 735, height: 350, border: '1px solid #cadbd4'}}>
      <Img src={asset(final ? 'final.png' : 'first.png')} style={{width:'100%', transform: 'translateY(-' + Math.min(frame/18, 20) + 'px)'}}/></div>
    </div>;
  }
  if(kind === 'sketch') return <div style={row}><Card label="구조 가이드"><Art file="base-guide" width={320}/></Card><b style={{fontSize:42}}>→</b><Card label="기본형 예시"><Art file="base" width={320}/></Card></div>;
  if (kind === 'palette') return <div style={row}><Card label="루미의 민트색 신발"><Art file="base" width={280}/></Card><div>{['기본형 그리기','3면도 그리기','응용 동작 그리기'].map(label=><div key={label} style={{margin:12,padding:'18px 52px',borderRadius:18,background:'#83d2be',fontSize:28,fontWeight:700}}>{label}</div>)}</div></div>;
  if (kind === 'label') return <div style={row}>{[['수정 전','기본\n형\n그리\n기'],['수정 후','기본형\n그리기']].map(([label,words],i)=><Card key={label} label={label}><div style={{width:230,height:240,display:'grid',placeItems:'center',opacity:i === Number(second) ? 1 : .6}}><b style={{whiteSpace:'pre-line',fontSize:30,background:'#83d2be',borderRadius:14,padding:'12px 18px'}}>{words}</b></div></Card>)}</div>;
  if(kind === 'gallery') return <div style={row}>{['run','jump','wave'].map((f,i)=><Card key={f} label={['달리기','점프','손 흔들기'][i]}><Art file={f} width={260}/></Card>)}</div>;
  if(kind === 'records') return <Flow items={['학급 만들기','코드로 참여','학습 기록 저장']} ending={second}/>;
  if(kind === 'sheet') return <div style={{...rounded,width:950,padding:30}}><div style={{fontSize:23,fontWeight:700,color:teal,marginBottom:24}}>학습 기록표 · 구성 예시</div>
    {[['학생','학습 기록',...(second ? ['작품 제출 현황'] : [])],['예시 학생','기본형 실습 완료',...(second ? ['제출 완료'] : [])]].map((cols,r)=><div key={r} style={{display:'flex'}}>{cols.map((v,i)=><div key={i} style={{flex:1,fontSize:26,padding:'24px 16px',backgroundColor:r===0 ? '#d9eee6' : '#f2f6f4',fontWeight:r===0?700:400}}>{v}</div>)}</div>)}
    <span style={{display:'inline-block',background:teal,color:'white',padding:'9px 22px',fontSize:20}}>학습 기록</span>{!second && <span style={{padding:16,fontSize:20}}>작품 제출 현황</span>}</div>;
  if(kind === 'layers') return <div style={row}><Art file="base-guide" width={290}/><div style={{width:550}}>{(second ? ['③  색과 세부 표현','②  캐릭터의 선','①  흐리게 놓은 밑그림'] : ['3단계  ·  완성 그림','2단계  ·  형태 다듬기','1단계  ·  도형으로 스케치']).map((s,i)=><div key={i} style={{...rounded,margin:'10px 0',marginLeft:(2-i)*20,padding:'17px 26px',fontSize:26,borderLeft:'8px solid '+['#176c60','#73b9a8','#b8dacf'][i]}}>{s}</div>)}</div></div>;
  return <Flow items={second ? ['체크리스트 완료','제출 성공 확인','팡파르'] : ['기본형','캐릭터 3면도','응용 동작']} ending={second}/>;
}

function Scene({index}) {
  const frame = useCurrentFrame();
  const [chapter, title, kind, a, b] = scenes[index];
  const switchAt = timing[index][0] + 12;
  const second = frame >= switchAt;
  return <AbsoluteFill style={{background:chapter === '기능' ? '#edf2fa' : '#eef5ef',color:ink,fontFamily:'Malgun Gothic, sans-serif',padding:'28px 54px'}}>
    <div style={{display:'flex',justifyContent:'space-between',color:teal,fontSize:19,fontWeight:700,letterSpacing:2}}><span>CHARACTER STUDIO　/　제작 기록</span><span>{chapter}　/　{index + 1}</span></div>
    <h1 style={{fontSize:49,margin:'15px 0 10px',letterSpacing:-2}}>{title}</h1>
    <div style={{...row,flex:1,opacity:Math.min(1,(frame+3)/10)}}><Visual kind={kind} second={second} frame={frame}/></div>
    <div style={{background:ink,borderRadius:18,height:135,boxSizing:'border-box',padding:'17px 36px',display:'flex',alignItems:'center',color:'white',fontSize:30,lineHeight:1.48,wordBreak:'keep-all'}}>{second ? b : a}</div>
    <div style={{display:'flex',gap:6,marginTop:16}}>{scenes.map((_,i)=><div key={i} style={{height:4,flex:1,background:i<=index ? teal : '#ccdad3'}}/>)}</div>
    <Sequence from={5} durationInFrames={timing[index][0]}><Audio src={asset(index+'-3.mp3')}/></Sequence>
    <Sequence from={switchAt} durationInFrames={timing[index][1]}><Audio src={asset(index+'-4.mp3')}/></Sequence>
  </AbsoluteFill>;
}

export function ProcessFilm() {
  return <Series>{scenes.map((scene,i)=><Series.Sequence key={scene[1]} durationInFrames={durations[i]}><Scene index={i}/></Series.Sequence>)}</Series>;
}
