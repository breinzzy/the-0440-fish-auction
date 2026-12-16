// audio.js — harbour ambience and feedback, all synthesized with WebAudio:
// gulls, water, the auction bell, a chalk tick on a find, a dull thud on
// a miss. No audio files, no network.
let ctx=null, master=null;
export function unlockAudio(){
  if(ctx) { ctx.resume(); return; }
  try{ ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain(); master.gain.value=0.5; master.connect(ctx.destination);
    harbourLoop();
  }catch(e){ /* silent harbour is fine */ }
}
function tone(f,t0,dur,type='sine',vol=0.2,slideTo=null){
  if(!ctx) return; const o=ctx.createOscillator(), g=ctx.createGain();
  o.type=type; o.frequency.setValueAtTime(f,t0);
  if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t0+dur);
  g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+0.015);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0+dur+0.05);
}
export function sfxFind(combo){ if(!ctx)return; const t=ctx.currentTime;
  tone(880+combo*60,t,0.16,'triangle',0.25); tone(1320+combo*60,t+0.07,0.22,'sine',0.22);
  tone(1760,t+0.14,0.3,'sine',0.12); }
export function sfxMiss(){ if(!ctx)return; const t=ctx.currentTime;
  tone(160,t,0.25,'sine',0.3,90); tone(82,t,0.3,'triangle',0.2,60); }
export function sfxHint(){ if(!ctx)return; const t=ctx.currentTime;
  tone(1568,t,0.4,'sine',0.14); tone(2093,t+0.12,0.5,'sine',0.1); }
export function sfxBell(){ if(!ctx)return; const t=ctx.currentTime;
  for(const [f,v] of [[659,0.3],[988,0.18],[1318,0.12],[1975,0.06]])
    tone(f,t,2.4,'sine',v); }
export function sfxDraft(){ if(!ctx)return; const t=ctx.currentTime;
  [523,659,784].forEach((f,i)=>tone(f,t+i*0.09,0.35,'triangle',0.18)); }
function harbourLoop(){
  // water: filtered noise swell; gulls: occasional descending cries
  const len=ctx.sampleRate*3, buf=ctx.createBuffer(1,len,ctx.sampleRate);
  const d=buf.getChannelData(0); let last=0;
  for(let i=0;i<len;i++){ const w=Math.random()*2-1; last=(last+0.03*w)/1.03; d[i]=last*3.2; }
  const src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
  const filt=ctx.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=520;
  const g=ctx.createGain(); g.gain.value=0.05;
  const lfo=ctx.createOscillator(); lfo.frequency.value=0.09;
  const lfoG=ctx.createGain(); lfoG.gain.value=0.025;
  lfo.connect(lfoG); lfoG.connect(g.gain);
  src.connect(filt); filt.connect(g); g.connect(master); src.start(); lfo.start();
  (function gull(){ if(!ctx) return; const t=ctx.currentTime;
    tone(1450+Math.random()*400,t,0.32,'sine',0.035,950);
    setTimeout(gull, 5000+Math.random()*9000); })();
}
