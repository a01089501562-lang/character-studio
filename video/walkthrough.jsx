import {Narration} from './narration';
import durations from './narration-frames.json';
import React from 'react';
import {AbsoluteFill, Audio, Img, Loop, Sequence, Series, interpolate, staticFile, useCurrentFrame} from 'remotion';

const fps = 24;
const green = '#145b50';
const ink = '#192d31';
const scenes = [
  {title:'캐릭터 스튜디오를 만든 과정', before:'처음 만든 수업 페이지', after:'네 차시를 담은 수업 페이지', view:'home',
    request:'캐릭터 스튜디오를 만든 과정을 소개합니다. 원하는 이미지를 주고 웹 페이지의 디자인을 바꿔보았어요.',
    why:'학생이 첫 화면에서 수업의 흐름을 읽고 바로 그림을 시작할 수 있게 하고 싶었어요.'},
  {title:'색을 줄여 글을 읽기 쉽게', before:'미색 바탕과 보라색 강조', after:'밝은 바탕과 초록색 강조', view:'colors',
    request:null,
    why:'오래 보는 수업 화면이라 눈이 편한 바탕을 골랐어요. 초록색은 작은 제목과 차시 표시에 썼어요.'},
  {title:'루미를 감싸던 박스를 걷어내기', before:'오른쪽 카드 안의 루미', after:'제목 옆에 바로 놓인 루미', view:'hero',
    request:'과제 폴더에 있는 디자인 이미지를 참고해서 첫 화면을 바꿔보았어요.',
    why:'루미는 남기고 테두리와 설명 상자를 덜어냈어요. 수업 제목에 시선이 먼저 가길 바랐어요.'},
  {title:'실습의 시작을 주황색으로', before:'보랏빛 사각 버튼', after:'주황색 둥근 버튼', view:'button',
    request:'‘실습 시작하기’는 주황색으로, 글씨는 굵은 흰색으로 바꿨어요.',
    why:'학생이 처음 누를 버튼에 발랄한 인상을 주고 싶었어요. 둥근 모양과 따뜻한 색을 골랐어요.'},
  {title:'수업 사이에 숨어 있는 루미', before:'수업 제목만 표시', after:'빼꼼 루미와 발자국', view:'peek',
    request:'빼꼼히 보이는 루미를 넣고 수업 제목옆에 루미의 발자국도 넣어보았어요.',
    why:'수업 중간중간 루미의 흔적을 발견하는 재미를 주었어요.'},
  {title:'마지막 체크에 찍히는 도장', before:'항목을 하나씩 체크', after:'모두 끝내면 완성 도장', view:'stamp',
    request:'프로젝트 체크리스트를 끝내면 완료 도장이 보이게 했어요.',
    why:'학생이 끝낸 일을 눈으로 확인하고 성취감을 얻길 바랬어요.'},
  {title:'축하가 울리는 순간 정하기', before:'작품 제출', after:'완료 확인 뒤 팡파르', view:'submit',
    request:'체크리스트를 모두 마치고 파일 제출까지 완료하면 폭죽과 팡파르가 나오게 했어요.',
    why:'과제를 완수한 학생들을 축하해 주고 싶었어요.'},
  {title:'교사와 학생이 같은 학급으로', before:'학급 참여 기능 없음', after:'교사 인증과 학생 참여 코드', view:'login',
    request:'교사 계정으로 학급을 만들고, 학생이 참여 코드로 들어올 수 있게 했어요.',
    why:'누가 어느 학급에 참여했는지 확인하면, 교사가 학생의 작업을 학급별로 관리할 수 있어요.'},
  {title:'다음 수업까지 이어지는 기록', before:'기록 다운로드 기능 없음', after:'학습 기록과 제출 여부를 한 줄에', view:'records',
    request:'학생별 학급기록 과 제출현황을 엑셀파일로 한눈에 볼 수 있게 했어요.',
    why:'교사가 학생별로 진도를 확인하고 적절한 도움을 줄 수 있도록 했어요.'},
  {title:'수업에서 바로 그리기', before:'두 차시 · 캔버스 탭 없음', after:'네 차시 · 새캔버스 탭', view:'classroom',
    request:'두 차시였던 수업을 네 차시로 늘렸어요.',
    why:'새캔버스 탭을 열면 수업 설명을 읽은 자리에서 바로 그릴 수 있어요.'},
  {title:'밑그림부터 세 작품 제출까지', before:'기본 드로잉 · 파일 두 개', after:'레이어와 팔레트 · 파일 세 개', view:'artwork',
    request:'레이어로 밑그림과 채색을 나누고 사용한 색을 한눈에 볼 수 있게 했어요.',
    why:'수업이 늘면서 기본형, 삼면도, 응용 동작까지 세 파일을 함께 내도록 바꿨어요.'},
  {title:'학생에게는 축하를, 교사에게는 기록을', before:'효과음 없음', after:'제출 효과음과 학급별 기록', view:'feedback',
    request:'제출에 성공하면 팡파르가 울려 학생이 완성을 느낄 수 있어요.',
    why:'학습 메모와 완료 체크, 제출 기록을 데이터베이스에 저장해 교사가 진도를 확인해요.'},
];
const closingText = '지금까지 캐릭터 스튜디오 웹페이지를 만든 과정을 시청해 주셔서 감사합니다.';
const closingFrames = durations['making-of'][24];
const chapterTiming = scenes.map((scene, index) => {
  const audioFrames = durations['making-of'];
  const reasonStart = scene.request ? audioFrames[index * 2] + fps : 0;
  const length = reasonStart + audioFrames[index * 2 + 1] + 2 * fps;
  return {reasonStart, length};
});
export const walkthroughFrames = chapterTiming.reduce((total, chapter) => total + chapter.length, closingFrames);
const crop = {
  home:[[0,0,1440],[0,0,1440]], colors:[[96,674,940],[75,791,940]],
  hero:[[704,105,660],[705,164,660]], button:[[99,462,520],[69,561,520]],
};
function Capture({view, side}) {
  const frame = useCurrentFrame();
  const [x,y,width] = crop[view][side];
  const zoom = 564 / width;
  const top = view==='home' ? interpolate(frame,[0,345],[0,-58],{extrapolateRight:'clamp'}) : 0;
  return <Img src={staticFile('process/'+['first.png','final.png'][side])}
    style={{position:'absolute',width:1440*zoom,left:-x*zoom,top:-y*zoom+top}}/>;
}
const details = {
  classroom:['2차시','4차시'], artwork:['드로잉 도구','레이어 · 색상 팔레트'], feedback:['작품 제출','제출 성공 → 팡파르'],
  peek:['기본형 그리기','기본형 그리기'], stamp:['실습 체크리스트','완성!'],
  submit:['작품 제출하기','제출 성공!'], login:['학급 연결 전','교사 인증 → 학급 개설'],
  records:['학습 기록표 생성 전','학습 기록.xlsx'],
};
const notes = {
  classroom:['수업 안내 읽기','수업 안내 → 새캔버스 → 그리기'], artwork:['제출 파일 2개','기본형 ＋ 삼면도 ＋ 응용 동작'], feedback:['소리 안내 없음','학급별 DB · 메모 / 완료 체크 / 제출 기록'],
  peek:['수업 안내','루미와 함께하는 수업 안내'], stamp:['☑ 기본형　☑ 3면도　☐ 응용 동작','☑ 기본형　☑ 3면도　☑ 응용 동작'],
  submit:['작품 파일 선택 → 제출','체크 완료 → 제출 확인 → 축하'],
  login:['','학생 → 참여 코드 입력 → 학급 참여'], records:['','학생　　 진행 상황　　 제출 여부'],
};
const afterCaptures = {stamp: 'checklist-complete.png', login: 'class-record.png'};

function Illustration({view,side}) {
  const frame = useCurrentFrame();
  if (side && afterCaptures[view]) {
    return <Img src={staticFile('process/' + afterCaptures[view])}
      style={{width:'100%',height:'100%',objectFit:'contain'}}/>;
  }
  return <div style={{position:'absolute',inset:0,padding:36,display:'flex',flexDirection:'column',justifyContent:'center',background:side?'#e1f1e7':'#f0efec',color:side?green:'#63676a'}}>
    <small style={{fontSize:18,marginBottom:18}}>기능 설명도</small>
    <strong style={{fontSize:side && view==='stamp'?66:34}}>{details[view][side]}
      {side === 1 && view === 'peek' && <span aria-label="루미 발자국" role="img" style={{
        display:'inline-block', verticalAlign:'middle', marginLeft:14, width:20, height:38,
        borderRadius:'60% 48% 42% 46%', transform:'rotate(23deg)',
        background:'linear-gradient(to bottom, #8ed6bc 62%, transparent 62% 73%, #8ed6bc 73%)',
      }}/>}
    </strong>
    <div style={{fontSize:22,marginTop:18}}>{notes[view][side]}</div>
    {side===1 && view==='peek' && <Img src={staticFile('process/lumi-peek.svg')} style={{position:'absolute',right:10,bottom:-8,width:130}}/>}
    {side===1 && view==='submit' && Array.from({length:18},(_,i)=><i key={i} style={{position:'absolute',width:8,height:14,background:['#f99a43','#77bfac','#ba95d5'][i%3],left:12+i*30,top:((frame*0.8+i*41)%270)-12,transform:'rotate('+i*37+'deg)'}}/>)}
  </div>;
}
function Chapter({scene,index}) {
  const f = useCurrentFrame();
  const {reasonStart, length} = chapterTiming[index];
  const reason = f >= reasonStart;
  return <AbsoluteFill style={{padding:'30px 54px',fontFamily:'Malgun Gothic, sans-serif',color:ink,background:'#faf8f2'}}>
    <div style={{display:'flex',justifyContent:'space-between',fontSize:20,color:green,fontWeight:700}}><span>캐릭터 스튜디오　/　제작 노트</span><span>{index+1} / {scenes.length}</span></div>
    <h1 style={{fontSize:48,margin:'13px 0 20px',letterSpacing:-2}}>{scene.title}</h1>
    <div style={{display:'flex',gap:28}}>{[0,1].map(side=><div key={side} style={{width:572}}>
      <div style={{padding:'10px 16px',background:side?green:'#44434c',color:'white',fontSize:21,fontWeight:700,borderRadius:'13px 13px 0 0'}}>{side?'고친 후':'고치기 전'}　·　{crop[scene.view]?(side?'11월 29일':'11월 5일'):'기능 변화'}</div>
      <div style={{height:272,position:'relative',overflow:'hidden',background:'white',border:'1px solid #d4d9d3'}}>{crop[scene.view]?<Capture view={scene.view} side={side}/>:<Illustration view={scene.view} side={side}/>}</div>
      <div style={{fontSize:22,fontWeight:700,marginTop:10}}>{side?scene.after:scene.before}</div>
    </div>)}</div>
    {(reason || scene.request) && <div style={{position:'absolute',left:54,right:54,bottom:42,background:ink,color:'white',borderRadius:16,padding:'17px 24px',minHeight:133}}>
      <b style={{color:'#acdcca',fontSize:20}}>{reason?'바꾼 이유':'제작 과정'}</b>
      <div style={{marginTop:7,fontWeight:600,fontSize:28,lineHeight:1.47,wordBreak:'keep-all'}}>{scene.request && <Sequence durationInFrames={reasonStart} layout="none"><Narration film="making-of" index={index*2} text={scene.request}/></Sequence>}<Sequence from={reasonStart} layout="none"><Narration film="making-of" index={index*2+1} text={scene.why}/></Sequence></div>
    </div>}
    <div style={{position:'absolute',bottom:18,left:54,width:1172,height:4,background:'#dce4db'}}><div style={{height:4,width:100*(index+f/length)/scenes.length+'%',background:green}}/></div>
  </AbsoluteFill>;
}
export function Walkthrough() {
  return <><Loop durationInFrames={1440}><Audio src={staticFile('trailer-score.wav')} volume={f=>0.14*Math.min(1,(walkthroughFrames-f)/48)}/></Loop><Series>{scenes.map((s,i)=><Series.Sequence key={s.view} durationInFrames={chapterTiming[i].length}><Chapter scene={s} index={i}/></Series.Sequence>)}
    <Series.Sequence durationInFrames={closingFrames}>
      <AbsoluteFill style={{background:'#faf8f2', color:ink, alignItems:'center', justifyContent:'center', gap:32, fontFamily:'Malgun Gothic, sans-serif'}}>
        <Img src={staticFile('process/wave.svg')} style={{height:290}}/>
        <div style={{background:ink, color:'white', borderRadius:16, padding:'20px 32px'}}>
          <Narration film="making-of" index={24} text={closingText}/>
        </div>
      </AbsoluteFill>
    </Series.Sequence>
  </Series></>;
}
