import {lessons,artworks,selfChecks,turnaroundChecks} from './lesson-data.js';
'use strict';
let clickAudio;
const practiceVoice = new Audio(new URL('./assets/lets-go.wav', import.meta.url));
practiceVoice.preload = 'auto';
function showPartyPopper() {
  document.querySelector('.submission-popper')?.remove();
  const popper = document.createElement('span');
  popper.className = 'submission-popper';
  popper.setAttribute('aria-hidden', 'true');
  popper.textContent = '🎉';
  document.body.append(popper);
  setTimeout(() => popper.remove(), 900);
}

function playFanfare(audio) {
  const start = audio.currentTime;
  // Offset, length and pitches (bass, harmony, melody) for each brass hit.
  const score = [
    [0,    0.19, [130.81, 329.63, 523.25]],
    [0.25, 0.09, [130.81, 329.63, 523.25]],
    [0.38, 0.09, [164.81, 392.00, 659.25]],
    [0.51, 0.22, [98.00, 493.88, 783.99]],
    [0.81, 0.12, [98.00, 392.00, 587.33]],
    [0.98, 0.70, [130.81, 523.25, 659.25, 1046.50]],
  ];
  const brass = audio.createBiquadFilter();
  brass.type = 'lowpass';
  brass.frequency.value = 2400;
  brass.connect(audio.destination);
  for (const [offset, length, pitches] of score) {
    const onset = start + offset;
    const end = onset + length;
    for (const [voice, pitch] of pitches.entries()) {
      const note = audio.createOscillator();
      const gain = audio.createGain();
      note.type = voice === 0 ? 'triangle' : 'sawtooth';
      note.frequency.value = pitch;
      const level = voice === 0 ? 0.15 : 0.061;
      gain.gain.setValueAtTime(0.0001, onset);
      gain.gain.linearRampToValueAtTime(level, onset + 0.018);
      gain.gain.exponentialRampToValueAtTime(level * 0.64, end - 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      note.connect(gain);
      gain.connect(brass);
      note.start(onset);
      note.stop(end);
    }
  }
  for (const offset of [0, 0.51, 0.98]) {
    const onset = start + offset;
    const drum = audio.createOscillator();
    const gain = audio.createGain();
    drum.frequency.setValueAtTime(145, onset);
    drum.frequency.exponentialRampToValueAtTime(58, onset + 0.18);
    gain.gain.setValueAtTime(0, onset);
    gain.gain.linearRampToValueAtTime(0.20, onset + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, onset + 0.23);
    drum.connect(gain);
    gain.connect(audio.destination);
    drum.start(onset);
    drum.stop(onset + 0.23);
  }
}
async function enableAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  clickAudio ??= new Context();
  if (clickAudio.state !== 'running') await clickAudio.resume();
}
document.addEventListener('submit', event => {
  if (event.target.matches('.cs-submit')) enableAudio().catch(() => {});
}, true);
window.addEventListener('studio-submission-complete', () => {
  const checks = [...document.querySelectorAll('[data-check]')];
  if (!checks.length || !checks.every(check => check.checked)) return;
  showPartyPopper();
  enableAudio().then(() => { if (clickAudio) playFanfare(clickAudio); }).catch(() => {});
});
document.addEventListener('click', async event => {
  const button = event.target.closest?.('button, input[type="button"], input[type="submit"], [role="button"], .practice-start');
  if (!event.isTrusted || !button || button.matches(':disabled, [aria-disabled="true"]')) return;
  if (button.matches('.practice-start')) {
    practiceVoice.currentTime = 0;
    practiceVoice.play().catch(() => {});
    return;
  }
  if (button.matches('.cs-submit [type="submit"]')) return;
  try {
    await enableAudio();
    if (!clickAudio) return;
    const start = clickAudio.currentTime;
    const tone = clickAudio.createOscillator();
    const volume = clickAudio.createGain();
    tone.type = 'triangle';
    tone.frequency.setValueAtTime(1500, start);
    tone.frequency.exponentialRampToValueAtTime(340, start + 0.025);
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(0.09, start + 0.002);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.03);
    tone.connect(volume);
    volume.connect(clickAudio.destination);
    tone.start(start);
    tone.stop(start + 0.032);
  } catch {
    // Button actions also work when the browser blocks audio.
  }
}, true);
let state = {checks:{},notes:{}};
const storageKey='character-studio-v1';
try { const saved=JSON.parse(localStorage.getItem(storageKey)); if(saved && typeof saved.checks==='object' && saved.checks && typeof saved.notes==='object' && saved.notes) state=saved; } catch {}
function persist(){if(window.STUDIO_ONLINE_ACTIVE){window.dispatchEvent(new Event("studio-change"));return;}try{localStorage.setItem(storageKey,JSON.stringify(state));document.querySelector('#saveStatus').textContent='이 브라우저에 저장했어요. 선생님께 전송되지는 않습니다.';}catch{document.querySelector('#saveStatus').textContent='브라우저 저장을 사용할 수 없어요. 기획 노트를 별도로 기록하세요.';}}
function checkMarkup(id,label){return `<label class="check"><input type="checkbox" data-check="${id}"><span>${label}</span></label>`;}
lessons.forEach((steps,n)=>{document.querySelector(`#steps${n+1}`).innerHTML=steps.map((s,i)=>`<article class="step"><span class="step-number">${String(i+1).padStart(2,'0')}</span><div><div class="step-top"><h3>${s[0]}</h3><span class="time">${s[1]} MIN</span></div><p>${s[2]}</p>${checkMarkup(`lesson${n+1}-${i}`,s[3])}</div></article>`).join('');});
document.querySelector('#artCards').innerHTML=artworks.map(a=>`<article class="art-card"><button class="art-image" data-art="${a.id}" aria-label="${a.title} 예시 확대"><img src="assets/${a.id}.svg" alt="루미 ${a.title} 예시"><span class="zoom">확대 ↗</span></button><div class="art-body"><span class="mini-label">${a.tag}</span><h3>${a.title}</h3><p>${a.description}</p></div></article>`).join('');

document.querySelector('#selfChecks').innerHTML=selfChecks.map((s,i)=>checkMarkup(`self-${i}`,s)).join('');
document.querySelector('#turnChecks').innerHTML=turnaroundChecks.map(c=>checkMarkup(c.id,c.label)).join('');
function updateProgress(){const all=[...document.querySelectorAll('[data-check]')];const count=all.filter(el=>el.checked).length;document.querySelector('#progress').max=all.length;document.querySelector('#progress').value=count;document.querySelector('#progress').textContent=`${Math.round(count/all.length*100)}%`;document.querySelector('#progressText').textContent=`${count} / ${all.length}`;}
document.querySelectorAll('[data-check]').forEach(el=>{el.checked=state.checks[el.dataset.check]===true;el.addEventListener('change',()=>{state.checks[el.dataset.check]=el.checked;persist();updateProgress();});});
['characterName','personality','features'].forEach(id=>{const el=document.getElementById(id);el.value=typeof state.notes[id]==='string'?state.notes[id]:'';el.addEventListener('input',()=>{state.notes[id]=el.value;persist();});});
updateProgress();
const guideToggle=document.querySelector('#guideToggle');
const dialog=document.querySelector('#artDialog');
function assetFor(id){return `assets/${id}${guideToggle.checked?'-guide':''}.svg`;}
guideToggle.addEventListener('change',()=>{document.querySelectorAll('[data-art]').forEach(btn=>{btn.querySelector('img').src=assetFor(btn.dataset.art);});});
document.querySelectorAll('[data-art]').forEach(btn=>btn.addEventListener('click',()=>{const a=artworks.find(a=>a.id===btn.dataset.art);document.querySelector('#dialogTitle').textContent=a.title;document.querySelector('#dialogImage').src=assetFor(a.id);document.querySelector('#dialogImage').alt=`루미 ${a.title}${guideToggle.checked?' 구조 가이드':''}`;document.querySelector('#dialogDescription').textContent=a.description;dialog.showModal();}));
document.querySelector('#closeDialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelector('#printButton').addEventListener('click',()=>window.print());
document.querySelector('#resetButton').addEventListener('click',()=>{if(!confirm('이 기기에 저장된 기획 메모와 체크리스트를 초기화할까요?'))return;state={checks:{},notes:{}};document.querySelectorAll('[data-check]').forEach(el=>el.checked=false);document.querySelectorAll('.notebook input,.notebook textarea').forEach(el=>el.value='');persist();updateProgress();});
const config=window.STUDIO_CONFIG||{};let url;try{url=new URL(config.submissionUrl);if(!['https:','mailto:'].includes(url.protocol))url=null;}catch{url=null;}
const submissionArea=document.querySelector('#submissionArea');
if(url){const link=document.createElement('a');link.href=url.href;if(url.protocol==='https:'){link.target='_blank';link.rel='noopener noreferrer';}link.className='button primary';link.textContent=config.submissionLabel||'작품 제출하기';const note=document.createElement('p');note.textContent=config.submissionNote||'외부 제출처의 안내에 따라 제출하세요.';submissionArea.append(link,note);}else{submissionArea.innerHTML='<div class="submission-wait"><strong>제출처 준비 중</strong>작품을 저장하고 선생님의 안내를 기다리세요.</div>';}

window.STUDIO_STATE={get:()=>JSON.parse(JSON.stringify(state)),set:(value)=>{state=value;document.querySelectorAll("[data-check]").forEach(el=>el.checked=state.checks[el.dataset.check]===true);["characterName","personality","features"].forEach(id=>document.getElementById(id).value=state.notes[id]||"");updateProgress();}};
