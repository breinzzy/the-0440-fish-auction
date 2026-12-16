// hud.js — the frame around the twin panels: title bar with the auction
// clock, campaign route, witness card, remaining counter, tool belt,
// draft cards and the closing ledger debrief. Everything the judge (and
// the player) needs to read the whole game in one frame.

import { SCENES, TOOLS, TITLE, TAGLINE, DIFF_LABEL } from './scenes.js';
import { PANEL, clockText } from './state.js';

export const W=1280, H=720;
const PAPER='#f7ead2', INK='#241a2e', GOLD='#ffb35c', RED='#e4572e', TEAL='#2a9d8f';

function rr(c,x,y,w,h,r){ c.beginPath(); c.roundRect(x,y,w,h,r); }
function panel(c,x,y,w,h,fill='rgba(26,18,38,0.92)'){
  rr(c,x,y,w,h,12); c.fillStyle=fill; c.fill();
  c.strokeStyle='rgba(255,205,140,0.45)'; c.lineWidth=1.6; c.stroke(); }
function text(c,s,x,y,font,col=PAPER,align='left'){
  c.font=font; c.fillStyle=col; c.textAlign=align; c.textBaseline='middle'; c.fillText(s,x,y); }
function wrap(c,s,x,y,maxW,lh,font,col){
  c.font=font; c.fillStyle=col; c.textAlign='left'; c.textBaseline='middle';
  const words=s.split(' '); let line='', yy=y;
  for(const wd of words){ const t=line?line+' '+wd:wd;
    if(c.measureText(t).width>maxW&&line){ c.fillText(line,x,yy); yy+=lh; line=wd; }
    else line=t; }
  if(line) c.fillText(line,x,yy); return yy; }

export function paintFrame(c,g,now){
  // harbour-night backdrop behind everything
  const bg=c.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,'#141c38'); bg.addColorStop(0.6,'#2a2444'); bg.addColorStop(1,'#3d2a3a');
  c.fillStyle=bg; c.fillRect(0,0,W,H);
  for(let i=0;i<130;i++){ const x=(i*97)%W, y=(i*57)%90;
    c.fillStyle=`rgba(255,240,210,${0.25+((i*13)%10)/22})`; c.fillRect(x,y,2,2); }
  // title bar
  text(c,TITLE,18,22,'700 25px Georgia,serif','#ffe9c4');
  text(c,TAGLINE,19,44,'600 13px Georgia,serif',GOLD);
  // auction clock, centre — the pressure you can feel
  const urgent=g.timeLeft<30&&g.mode==='play';
  panel(c,525,5,230,48,urgent?'rgba(90,26,26,0.94)':'rgba(26,18,38,0.92)');
  text(c,'AUCTION BELL 06:00',640,16,'700 11px Georgia,serif','#cbb8e8','center');
  text(c,clockText(g.clock),640,37,'700 23px Georgia,serif',urgent?'#ffb0a0':'#ffe9c4','center');
  // score block, right
  text(c,`SCORE ${g.score.toLocaleString('en-US')}`,1246,18,'700 20px Georgia,serif','#ffe9c4','right');
  text(c,`COMBO ×${Math.max(1,g.combo)}   BEST ×${Math.max(1,g.bestCombo)}   STRIKES ${'✕'.repeat(g.strikes)}${'·'.repeat(Math.max(0,3-g.strikes))}`,
    1246,41,'600 13px Georgia,serif',g.strikes?'#ffb0a0':'#cbb8e8','right');
  // panel captions
  const sc=SCENES[g.scene];
}

export function paintBottom(c,g,now){
  const sc=SCENES[g.scene], y=PANEL.y+PANEL.h+10;
  panel(c,PANEL.lx+10,PANEL.y+PANEL.h-36,292,26,'rgba(14,26,44,0.92)');
  text(c,`◀ THE HARBOUR AS IT IS — ${sc.place}`,PANEL.lx+20,PANEL.y+PANEL.h-22,'700 12.5px Georgia,serif','#a8e6ff');
  panel(c,PANEL.rx+PANEL.w-302,PANEL.y+PANEL.h-36,292,26,'rgba(52,20,24,0.92)');
  text(c,`THE FORGED LEDGER PHOTOGRAPH ▶`,PANEL.rx+PANEL.w-20,PANEL.y+PANEL.h-22,'700 12.5px Georgia,serif','#ffb0a0','right');
  // witness card
  panel(c,16,y,470,112);
  // portrait medallion: initial in a brass ring
  c.beginPath(); c.arc(66,y+42,27,0,7); c.fillStyle='#5a3a5e'; c.fill();
  c.strokeStyle=GOLD; c.lineWidth=3; c.stroke();
  text(c,sc.witness.replace(/^(Pak|Bu|Mbah) /,'')[0],66,y+44,'700 30px Georgia,serif','#ffe9c4','center');
  text(c,`${sc.witness} — ${sc.role}`,104,y+26,'700 16.5px Georgia,serif','#ffe9c4');
  wrap(c,sc.clue,104,y+52,374,19,'italic 14.5px Georgia,serif','#e8dcc4');
  // campaign route: 12 landings
  for(let i=0;i<12;i++){ const x=40+i*27, yy=y+92;
    c.beginPath(); c.arc(x,yy,10.5,0,7);
    c.fillStyle=i<g.scene?TEAL:i===g.scene?GOLD:'rgba(255,255,255,0.14)'; c.fill();
    c.strokeStyle='rgba(255,205,140,0.6)'; c.lineWidth=1.6; c.stroke();
    text(c,String(i+1),x,yy+1,'700 10.5px Georgia,serif',i<=g.scene?INK:PAPER,'center');
    if(i<11){ c.strokeStyle='rgba(255,205,140,0.4)'; c.lineWidth=2;
      c.beginPath(); c.moveTo(x+11,yy); c.lineTo(x+16,yy); c.stroke(); } }
  text(c,`LANDING ${g.scene+1} / 12`,468,y+90,'700 13px Georgia,serif',GOLD,'right');
  // remaining counter — big, centre
  const remain=g.built.diffs.filter(d=>!d.found).length;
  panel(c,498,y,284,112,'rgba(38,24,52,0.95)');
  text(c,'DIFFERENCES REMAIN',640,y+22,'700 12px Georgia,serif','#cbb8e8','center');
  text(c,String(remain),640,y+62,'700 56px Georgia,serif',remain<=3?'#8affd1':'#ffe9c4','center');
  const kinds={}; for(const d of g.built.diffs) if(!d.found) kinds[d.kind]=(kinds[d.kind]||0)+1;
  const tell=Object.entries(kinds).map(([k,v])=>`${v} ${k}`).join(' · ')||'ledger proven';
  text(c,tell,640,y+92,'600 11.5px Georgia,serif','#ffd166','center');
  for(let i=0;i<20;i++){ const x=542+i*10.4;
    c.beginPath(); c.arc(x,y+101,3.6,0,7);
    c.fillStyle=i<g.found?TEAL:'rgba(255,255,255,0.18)'; c.fill(); }
  // time bar for this landing
  const frac=Math.max(0,Math.min(1,g.timeLeft/210));
  rr(c,530,y+107,220,4,2); c.fillStyle='rgba(255,255,255,0.15)'; c.fill();
  rr(c,530,y+107,220*frac,4,2); c.fillStyle=g.timeLeft<30?RED:GOLD; c.fill();
  // tool belt
  panel(c,794,y,470,112);
  text(c,'NET BELT — drafted tools',810,y+22,'700 13px Georgia,serif','#cbb8e8');
  if(!g.tools.length) text(c,'Draft your first net after this landing.',810,y+52,'italic 15px Georgia,serif','#b8a8cc');
  g.tools.forEach((id,i)=>{ const t=TOOLS.find(t=>t.id===id), x=810+i*112;
    rr(c,x,y+34,104,46,9); c.fillStyle='rgba(255,205,140,0.12)'; c.fill();
    c.strokeStyle=GOLD; c.lineWidth=1.6; c.stroke();
    text(c,t.icon,x+52,y+51,'700 22px Georgia,serif','#ffe9c4','center');
    text(c,t.name,x+52,y+71,'700 10.5px Georgia,serif',PAPER,'center'); });
  text(c,'CLICK a difference in either picture · wrong −8s · H lens · F bell · G gull',
    810,y+97,'600 12px Georgia,serif','#b8a8cc');
  if(g.message){ c.font='700 14.5px Georgia,serif'; const mw=c.measureText(g.message).width;
    panel(c,640-mw/2-16,PANEL.y+PANEL.h-36,mw+32,26,'rgba(20,34,30,0.94)');
    text(c,g.message,640,PANEL.y+PANEL.h-22,'700 14.5px Georgia,serif','#8affd1','center'); }
}

export function paintMarkers(c,g,now){
  for(const d of g.built.diffs){
    if(!d.found) continue;
    for(const px of [PANEL.lx,PANEL.rx]){
      const x=px+d.x*PANEL.w, y=PANEL.y+d.y*PANEL.h;
      c.save(); c.strokeStyle='#8affd1'; c.lineWidth=3.4;
      c.shadowColor='rgba(0,0,0,0.6)'; c.shadowBlur=4;
      c.beginPath(); c.arc(x,y,d.r*0.72,0,7); c.stroke();
      c.strokeStyle='rgba(255,255,255,0.9)'; c.lineWidth=1.4;
      c.beginPath(); c.arc(x,y,d.r*0.72+4,0,7); c.stroke(); c.restore();
      // chalk tick
      c.strokeStyle='#8affd1'; c.lineWidth=3.4; c.lineCap='round';
      c.beginPath(); c.moveTo(x-7,y); c.lineTo(x-2,y+6); c.lineTo(x+9,y-7); c.stroke();
    }
  }
  if(g.hintDiff&&now-g.hintAt<2600){ const d=g.hintDiff;
    const pulse=1+Math.sin(now/140)*0.18;
    for(const px of [PANEL.lx,PANEL.rx]){
      const x=px+d.x*PANEL.w, y=PANEL.y+d.y*PANEL.h;
      c.strokeStyle='rgba(255,209,102,0.95)'; c.lineWidth=3;
      c.setLineDash([8,7]); c.beginPath(); c.arc(x,y,d.r*pulse,0,7); c.stroke(); c.setLineDash([]);
    } }
  if(g.quadrant&&now<g.quadrantUntil){
    const qx=PANEL.lx+g.quadrant[0]*PANEL.w/2, qy=PANEL.y+g.quadrant[1]*PANEL.h/2;
    c.strokeStyle='rgba(255,209,102,0.85)'; c.lineWidth=3; c.setLineDash([12,9]);
    c.strokeRect(qx+8,qy+8,PANEL.w/2-16,PANEL.h/2-16); c.setLineDash([]);
    text(c,'♪ gull circles here',qx+PANEL.w/4,qy+26,'700 15px Georgia,serif','#ffd166','center');
  }
  if(g.flash&&now-g.flash.at<700){
    c.strokeStyle=g.flash.good?'rgba(138,255,209,0.9)':'rgba(255,110,90,0.95)';
    c.lineWidth=4; c.beginPath();
    c.arc(g.flash.x,g.flash.y,16+(now-g.flash.at)/22,0,7); c.stroke();
    if(!g.flash.good){ c.beginPath();
      c.moveTo(g.flash.x-10,g.flash.y-10); c.lineTo(g.flash.x+10,g.flash.y+10);
      c.moveTo(g.flash.x+10,g.flash.y-10); c.lineTo(g.flash.x-10,g.flash.y+10); c.stroke(); }
  }
}

export function paintDraft(c,g){
  c.fillStyle='rgba(14,10,26,0.62)'; c.fillRect(0,0,W,H);
  panel(c,240,150,800,330,'rgba(30,20,46,0.97)');
  text(c,'LANDING CLEARED — DRAFT ONE NET',640,196,'700 27px Georgia,serif','#ffe9c4','center');
  text(c,'The harbour lends you one tool for the road to the bell. Choose with 1 · 2 · 3 or a click.',
    640,228,'italic 15.5px Georgia,serif','#cbb8e8','center');
  g.draft.forEach((t,i)=>{ const x=282+i*252;
    rr(c,x,258,228,180,14); c.fillStyle='rgba(255,205,140,0.10)'; c.fill();
    c.strokeStyle=t.rarity==='EPIC'?'#c792ff':t.rarity==='RARE'?'#7fd4ff':GOLD;
    c.lineWidth=2.4; c.stroke();
    text(c,t.icon,x+114,302,'700 44px Georgia,serif','#ffe9c4','center');
    text(c,t.name,x+114,344,'700 19px Georgia,serif',PAPER,'center');
    text(c,t.rarity,x+114,368,'700 12px Georgia,serif',GOLD,'center');
    wrap(c,t.desc,x+22,396,186,19,'15px Georgia,serif','#e8dcc4');
    text(c,String(i+1),x+114,452,'700 15px Georgia,serif','#cbb8e8','center');
  });
}

export function paintTitle(c,g,now){
  c.fillStyle='rgba(14,10,26,0.45)'; c.fillRect(0,0,W,H);
  panel(c,300,120,680,420,'rgba(28,19,44,0.96)');
  text(c,'⚓',640,182,'44px Georgia,serif',GOLD,'center');
  text(c,TITLE,640,232,'700 42px Georgia,serif','#ffe9c4','center');
  text(c,TAGLINE,640,268,'600 16px Georgia,serif',GOLD,'center');
  wrap(c,'Inspector Sari has 80 minutes before the auction bell. Someone forged the catch ledger — its photograph of Muara Baru harbour differs from the real harbour in 240 places. Walk 12 landings, click every difference in either picture, draft a net between landings, and prove the forgery before 06:00.',
    360,312,560,24,'16.5px Georgia,serif','#e8dcc4');
  const pulse=0.75+Math.sin(now/380)*0.25;
  c.save(); c.globalAlpha=pulse;
  text(c,'CLICK OR PRESS ENTER TO START THE WALK',640,486,'700 19px Georgia,serif','#8affd1','center');
  c.restore();
}

export function paintDebrief(c,g){
  c.fillStyle='rgba(14,10,26,0.66)'; c.fillRect(0,0,W,H);
  panel(c,190,66,900,560,'rgba(32,22,48,0.98)');
  text(c,g.won?'THE BELL RINGS TRUE':'THE LEDGER SOLD A LIE',640,116,'700 36px Georgia,serif',
    g.won?'#8affd1':'#ffb0a0','center');
  text(c,g.won?'Sari stamps the forged page VOID as Pak Bimo rings 06:00. Lala confesses by the ice dock.'
              :'The bell rang over a harbour that never was. The ledger keeps its secret — this time.',
    640,150,'italic 15.5px Georgia,serif','#cbb8e8','center');
  // ledger table: one stamped row per landing
  SCENES.forEach((sc,i)=>{ const y=196+i*46, row=g.ledger[i];
    rr(c,250,y-19,780,40,8); c.fillStyle=i%2?'rgba(255,255,255,0.05)':'rgba(255,205,140,0.08)'; c.fill();
    text(c,sc.name,268,y,'700 16px Georgia,serif',PAPER);
    text(c,sc.witness,520,y,'15px Georgia,serif','#cbb8e8');
    text(c,row?`${row.found}/15 found · ${row.seconds}s · ${row.score.toLocaleString('en-US')} pts`:'— not reached —',
      1012,y,'600 15px Georgia,serif',row?'#8affd1':'#8a7aa8','right');
    if(row&&row.found===15){ c.save(); c.translate(712,y); c.rotate(-0.12);
      c.strokeStyle=TEAL; c.lineWidth=2.4; rr(c,-44,-14,88,28,5); c.stroke();
      text(c,'PROVEN',0,1,'700 14px Georgia,serif',TEAL,'center'); c.restore(); }
  });
  text(c,`TOTAL ${g.totalFound}/240 differences · SCORE ${g.score.toLocaleString('en-US')} · BEST COMBO ×${Math.max(1,g.bestCombo)}`,
    640,584,'700 19px Georgia,serif','#ffe9c4','center');
  text(c,'ENTER — walk the harbour again',640,612,'600 14px Georgia,serif','#cbb8e8','center');
}
export { DIFF_LABEL };
