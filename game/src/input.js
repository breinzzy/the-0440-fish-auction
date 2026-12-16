// input.js — mouse and keyboard, mapped into the 1280x720 stage.
// Clicks land in either twin panel; keys drive tools, draft and pause.
export function bindInput(canvas, handlers){
  function stagePos(e){
    const r=canvas.getBoundingClientRect();
    return { x:(e.clientX-r.left)/r.width*1280, y:(e.clientY-r.top)/r.height*720 };
  }
  canvas.addEventListener('pointerdown', e=>{ handlers.click(stagePos(e)); });
  window.addEventListener('keydown', e=>{
    const k=e.key.toLowerCase();
    if(k==='enter'||k===' ') handlers.confirm();
    else if(k==='1'||k==='2'||k==='3') handlers.draftPick(Number(k)-1);
    else if(k==='h') handlers.tool('lens');
    else if(k==='f') handlers.tool('bell');
    else if(k==='g') handlers.tool('whistle');
    else if(k==='p') handlers.pause();
    else if(k==='m') handlers.mute();
  });
}
