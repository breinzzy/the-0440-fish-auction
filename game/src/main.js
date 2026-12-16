// main.js — THE 04:40 FISH AUCTION game loop.
// 12 landings, 240 differences, 3 nets to draft, 1 forged ledger.
// Click a difference in either twin picture before the 06:00 bell.

import { SCENES, DIFF_LABEL } from './scenes.js';
import { paintBackdrop, paintProp } from './paint.js';
import { newGame, buildScene, draftOffer, PANEL, SCENE_SECONDS } from './state.js';
import { paintFrame, paintBottom, paintMarkers, paintDraft, paintTitle, paintDebrief, W, H } from './hud.js';
import { bindInput } from './input.js';
import { applyShot } from './shots.js';
import { unlockAudio, sfxFind, sfxMiss, sfxHint, sfxBell, sfxDraft } from './audio.js';

const canvas=document.getElementById('game');
canvas.width=W; canvas.height=H;
const c=canvas.getContext('2d');
let g=newGame();
let last=performance.now(), sceneElapsed=0, sceneScore=0;

const shotParam=new URLSearchParams(location.search).get('shot');
if(shotParam) applyShot(g, Number(shotParam));

function startScene(i){
  g.scene=i; g.built=buildScene(i); g.found=0; g.combo=0; g.strikes=0;
  g.timeLeft=SCENE_SECONDS[i]; g.hintDiff=null; g.quadrant=null;
  g.message=''; sceneElapsed=0; sceneScore=0; g.mode='play';
}
function startGame(){ const keep=g; g=newGame(); g.mode='play'; startScene(0); }

function panelAt(x,y){
  if(y<PANEL.y||y>PANEL.y+PANEL.h) return null;
  if(x>=PANEL.lx&&x<PANEL.lx+PANEL.w) return { side:'left', u:(x-PANEL.lx)/PANEL.w, v:(y-PANEL.y)/PANEL.h };
  if(x>=PANEL.rx&&x<PANEL.rx+PANEL.w) return { side:'right', u:(x-PANEL.rx)/PANEL.w, v:(y-PANEL.y)/PANEL.h };
  return null;
}

function clickAt({x,y}){
  unlockAudio();
  if(g.mode==='title'){ startGame(); return; }
  if(g.mode==='debrief'){ startGame(); return; }
  if(g.mode==='draft'){
    for(let i=0;i<3;i++){ const cx=282+i*252;
      if(x>=cx&&x<cx+228&&y>=258&&y<438) pickDraft(i); }
    return;
  }
  if(g.mode!=='play'||g.paused) return;
  const hit=panelAt(x,y); if(!hit) return;
  const px=hit.u*PANEL.w, py=hit.v*PANEL.h;
  let best=null, bestD=1e9;
  for(const d of g.built.diffs){ if(d.found) continue;
    const dist=Math.hypot(d.x*PANEL.w-px, d.y*PANEL.h-py);
    if(dist<Math.max(d.r,34)&&dist<bestD){ best=d; bestD=dist; } }
  if(best){
    best.found=true; g.found++; g.totalFound++; g.combo++;
    g.bestCombo=Math.max(g.bestCombo,g.combo);
    const pts=(100+g.combo*25)*(g.ribbon?2:1);
    g.score+=pts; sceneScore+=pts;
    g.flash={x,y,at:performance.now(),good:true};
    g.message=`“${DIFF_LABEL[best.kind]}” — chalked. +${pts} · ${15-g.found} to go.`;
    sfxFind(g.combo);
    if(g.found>=15) clearScene();
  } else {
    g.flash={x,y,at:performance.now(),good:false};
    if(g.forgive){ g.forgive=false; g.message='The chalk ring forgives that one.'; }
    else { g.strikes++; g.combo=0; g.ribbon=false; g.timeLeft=Math.max(0,g.timeLeft-8);
      g.message=`Not a difference. −8s · strike ${g.strikes} of 3.`; }
    sfxMiss();
    if(g.strikes>=3) failScene('Three strikes — the witness stops talking.');
  }
}

function clearScene(){
  g.ledger[g.scene]={ found:20, seconds:Math.round(sceneElapsed), score:sceneScore };
  const bonus=Math.round(g.timeLeft)*5; g.score+=bonus;
  if(g.scene>=7){ g.mode='debrief'; g.won=true; sfxBell(); return; }
  if(g.tools.length<3 && g.scene%3===2){ g.draft=draftOffer(g.scene,g.tools); g.mode='draft'; sfxDraft(); }
  else startScene(g.scene+1);
}
function failScene(why){
  g.ledger[g.scene]={ found:g.found, seconds:Math.round(sceneElapsed), score:sceneScore };
  g.message=why;
  if(g.scene>=7){ g.mode='debrief'; g.won=false; return; }
  startScene(g.scene+1);
}
function pickDraft(i){
  const t=g.draft&&g.draft[i]; if(!t) return;
  g.tools.push(t.id);
  if(t.id==='chalk') g.forgive=true;
  if(t.id==='ribbon') g.ribbon=true;
  if(t.id==='coffee') g.timeLeft+=45;
  g.draft=null; sfxDraft(); startScene(g.scene+1);
  if(t.id==='coffee') g.timeLeft+=45;
  g.message=`${t.name} drafted — ${t.desc}`;
}
function useTool(id){
  if(g.mode!=='play') return;
  if(!g.tools.includes(id)){ g.message='You have not drafted that net yet.'; return; }
  const open=g.built.diffs.filter(d=>!d.found); if(!open.length) return;
  if(id==='lens'){ g.hintDiff=open[(Math.random()*open.length)|0];
    g.hintAt=performance.now(); g.score=Math.max(0,g.score-150); sfxHint();
    g.message='The brass lens pulses on one forgery. −150'; }
  if(id==='bell'){ g.freezeUntil=performance.now()+20000; sfxBell();
    g.message='The ice bell freezes the clock for 20 seconds.'; }
  if(id==='whistle'){ const d=open[(Math.random()*open.length)|0];
    g.quadrant=[d.x<0.5?0:1, d.y<0.5?0:1];
    g.quadrantUntil=performance.now()+6000; sfxHint();
    g.message='A gull circles the quadrant that hides a forgery.'; }
}

bindInput(canvas,{
  click:clickAt,
  confirm(){ unlockAudio();
    if(g.mode==='title'||g.mode==='debrief') startGame(); },
  draftPick(i){ if(g.mode==='draft') pickDraft(i); },
  tool:useTool,
  pause(){ if(g.mode==='play') g.paused=!g.paused; },
  mute(){},
});

function update(dt,now){
  if(g.mode!=='play'||g.paused||shotParam) return;
  sceneElapsed+=dt;
  if(now>g.freezeUntil){ g.timeLeft-=dt; g.clock+=dt/60* (80/ (SCENE_SECONDS.reduce((a,b)=>a+b,0)/60)) /60*60/60; }
  g.clock=Math.min(360, 280 + g.scene*7 + sceneElapsed/18);
  if(g.timeLeft<=0) failScene('Time — the landing moves on without you.');
}

function render(now){
  paintFrame(c,g,now);
  const sc=SCENES[g.scene];
  for(const [px,mutated] of [[PANEL.lx,false],[PANEL.rx,true]]){
    c.save(); c.beginPath(); c.roundRect(px,PANEL.y,PANEL.w,PANEL.h,14); c.clip();
    paintBackdrop(c,sc,px,PANEL.y,PANEL.w,PANEL.h,4242+g.scene*17);
    const byId=new Map(g.built.diffs.map(d=>[d.propId,d]));
    for(const p of g.built.props){
      const d=byId.get(p.id);
      paintProp(c,{...p,x:px+p.x*PANEL.w,y:PANEL.y+p.y*PANEL.h},
        mutated&&d?{kind:d.kind}:null);
    }
    // vignette
    const v=c.createRadialGradient(px+PANEL.w/2,PANEL.y+PANEL.h/2,PANEL.h*0.42,
      px+PANEL.w/2,PANEL.y+PANEL.h/2,PANEL.w*0.72);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(10,6,20,0.38)');
    c.fillStyle=v; c.fillRect(px,PANEL.y,PANEL.w,PANEL.h);
    c.restore();
    c.beginPath(); c.roundRect(px,PANEL.y,PANEL.w,PANEL.h,14);
    c.strokeStyle=mutated?'rgba(255,150,120,0.75)':'rgba(140,220,255,0.75)';
    c.lineWidth=2.6; c.stroke();
  }
  paintMarkers(c,g,now);
  paintBottom(c,g,now);
  if(g.mode==='title') paintTitle(c,g,now);
  if(g.mode==='draft') paintDraft(c,g);
  if(g.mode==='debrief') paintDebrief(c,g);
  if(g.paused){ c.fillStyle='rgba(14,10,26,0.55)'; c.fillRect(0,0,W,H);
    c.font='700 40px Georgia,serif'; c.fillStyle='#ffe9c4'; c.textAlign='center';
    c.fillText('PAUSED — the harbour holds its breath',W/2,H/2); }
  const status=document.getElementById('status');
  if(status) status.textContent=
    `${sc.name}: ${g.found} of 20 differences found, ${20-g.found} remain. Score ${g.score}.`;
}

function frame(now){
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  update(dt,now); render(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// test hooks (develop-web-game skill)
window.render_game_to_text=()=>JSON.stringify({
  title:'THE 04:40 FISH AUCTION', mode:g.mode, scene:g.scene+1,
  sceneName:SCENES[g.scene].name, found:g.found, remain:15-g.found,
  totalFound:g.totalFound, score:g.score, combo:g.combo, strikes:g.strikes,
  timeLeft:Math.round(g.timeLeft), tools:g.tools,
  diffs:g.built.diffs.map(d=>({x:+d.x.toFixed(3),y:+d.y.toFixed(3),kind:d.kind,found:d.found})),
  note:'click either twin panel at a diff x,y (panel fractions) to chalk it',
});
window.advanceTime=(ms)=>{ update(ms/1000,performance.now()); render(performance.now()); };
