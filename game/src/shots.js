// shots.js — deterministic screenshot states (?shot=1..4). Each one is a
// real moment of play: late campaign, mid hunt, a draft over a live
// landing, and the ledger debrief. Markers on, several still unfound,
// the remaining counter reading true.
import { buildScene, draftOffer, SCENE_SECONDS } from './state.js';
import { TOOLS } from './scenes.js';

export function applyShot(g, n){
  const setups={
    1:{ scene:7, found:9,  score:18450, combo:6, strikes:1, timeLeft:74,
        tools:['lens','bell','ribbon'], ledgerFill:7 },
    2:{ scene:2, found:6,  score:4320,  combo:4, strikes:0, timeLeft:131,
        tools:['lens'], ledgerFill:2 },
    3:{ scene:4, found:15, score:9870,  combo:8, strikes:1, timeLeft:38,
        tools:['lens','chalk'], draft:true, ledgerFill:4 },
    4:{ scene:7, found:15, score:24180, combo:9, strikes:1, timeLeft:52,
        tools:['lens','bell','ribbon','whistle'], debrief:true, ledgerFill:8 },
  };
  const s=setups[n]||setups[1];
  g.scene=s.scene; g.built=buildScene(s.scene);
  g.built.diffs.forEach((d,i)=>{ d.found=i<s.found; });
  g.found=s.found; g.totalFound=s.ledgerFill*15-(15-s.found);
  g.score=s.score; g.combo=s.combo; g.bestCombo=Math.max(s.combo,7);
  g.strikes=s.strikes; g.timeLeft=s.timeLeft;
  g.clock=280+s.scene*11+(210-s.timeLeft)/60;
  g.tools=s.tools.slice(); g.mode='play';
  g.ledger=Array.from({length:s.ledgerFill},(_,i)=>(
    { found:15, seconds:96+i*14, score:2100+i*340 }));
  if(s.draft){ g.mode='draft'; g.draft=draftOffer(s.scene,g.tools); }
  if(s.debrief){ g.mode='debrief'; g.won=true; g.totalFound=120; }
  g.message=s.found<15?`“${['repainted','vanished','extra stripe','turned around'][s.found%4]}” — chalked. ${15-s.found} to go.`:'';
  return g;
}
export { TOOLS, SCENE_SECONDS };
