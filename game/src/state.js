// state.js — campaign state and the seeded scene builder.
// Every landing lays out ~56 harbour props on depth rows; 20 of them are
// chosen, spread across the panel, as the forged differences. The same
// seed always builds the same landing, so a click can be judged fairly.

import { SCENES, TOOLS, DIFFS_PER_SCENE, DIFF_KINDS } from './scenes.js';
import { rng, PALETTES } from './paint.js';

export const PANEL = { w:612, h:516, y:58, lx:16, rx:652 };
export const SCENE_SECONDS = [240,235,230,225,220,215,210,205,200,195,190,185];

export function buildScene(index){
  const sc=SCENES[index], R=rng(90210+index*7717);
  const pal=PALETTES[index%PALETTES.length];
  const props=[];
  // depth rows: small & high at the back, large & low at the front
  const rows=[{y:0.29,s:15,n:9},{y:0.43,s:19,n:9},{y:0.57,s:24,n:8},
              {y:0.71,s:30,n:8},{y:0.86,s:38,n:7}];
  let id=0;
  for(const row of rows){
    for(let i=0;i<row.n;i++){
      const type=sc.props[(R()*sc.props.length)|0];
      const big=(type==='boat'||type==='umbrella'||type==='scale')?1.25:1;
      props.push({ id:id++, type,
        x:0.06+ (i+0.15+R()*0.7)/row.n*0.88,
        y:row.y+(R()-0.5)*0.045,
        s:row.s*big*(0.88+R()*0.28),
        col:pal[(R()*pal.length)|0], alt:pal[(R()*pal.length)|0],
        seed:(R()*1e9)|0, num:2+((R()*46)|0) });
    }
  }
  // a few heroes: named-scale set pieces the eye lands on first
  const heroes=[['boat',0.20,0.40,38],['person',0.82,0.82,40],['lantern',0.50,0.26,26],
                ['crate',0.13,0.88,40],['scale',0.89,0.54,33]];
  for(const [type,x,y,s] of heroes)
    if(sc.props.includes(type)||type==='person')
      props.push({ id:id++, type, x, y, s, col:pal[id%pal.length],
        alt:pal[(id+2)%pal.length], seed:1234+id*991, num:3+(id*7)%38 });
  props.sort((a,b)=>a.y-b.y);
  // choose 20 differences, spread out: one per cell of a 5x4 grid
  const diffs=[];
  for(let gy=0;gy<4;gy++) for(let gx=0;gx<5;gx++){
    const cell=props.filter(p=>p.x>=gx/5&&p.x<(gx+1)/5&&p.y>=0.16+gy*0.21&&p.y<0.37+gy*0.21);
    const pool=cell.length?cell:props;
    let pick=pool[(R()*pool.length)|0], guard=0;
    while(diffs.some(d=>d.propId===pick.id)&&guard++<40) pick=pool[(R()*pool.length)|0];
    let kind=DIFF_KINDS[(R()*DIFF_KINDS.length)|0];
    if(kind==='dark'&&!['lantern','lamp','boat','buoy'].includes(pick.type)) kind='colour';
    if(kind==='number'&&!['crate','person','boat','sign'].includes(pick.type)) kind='stripe';
    if(kind==='missing'&&(pick.type==='boat'||pick.type==='person')) kind='flip';
    if(pick.alt===pick.col) pick.alt=pal[(pal.indexOf(pick.col)+2)%pal.length];
    diffs.push({ propId:pick.id, kind, found:false, x:pick.x, y:pick.y, r:Math.max(30,pick.s*1.25) });
  }
  return { sc, props, diffs };
}

export function newGame(){
  return { mode:'title', scene:0, built:buildScene(0), found:0, totalFound:0,
    score:0, combo:0, bestCombo:0, strikes:0, timeLeft:SCENE_SECONDS[0],
    clock:4*60+40, tools:[], draft:null, hintAt:0, hintDiff:null,
    quadrantUntil:0, quadrant:null, freezeUntil:0, forgive:false, ribbon:false,
    flash:null, message:'', ledger:[], startedAt:0, paused:false };
}

export function draftOffer(sceneIndex, owned){
  const R=rng(555+sceneIndex*131);
  const pool=TOOLS.filter(t=>!owned.includes(t.id));
  const offer=[];
  while(offer.length<3&&pool.length) offer.push(pool.splice((R()*pool.length)|0,1)[0]);
  return offer;
}

export function clockText(minutes){
  const m=Math.floor(minutes), s=Math.floor((minutes-m)*60);
  return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export { SCENES, TOOLS, DIFFS_PER_SCENE };
