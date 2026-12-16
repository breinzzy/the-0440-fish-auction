// paint.js — every brush stroke: dawn skies, harbour backdrops and the
// twenty prop painters the twin panels are built from. Props are drawn
// with shade, outline and highlight so a difference hides in a busy,
// believable scene instead of floating on a flat card.

export function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0;
  let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t;
  return ((t^t>>>14)>>>0)/4294967296; }; }

const INK='rgba(24,16,28,0.85)';
function shade(hex,f){ const n=parseInt(hex.slice(1),16);
  const r=Math.min(255,((n>>16)&255)*f), g=Math.min(255,((n>>8)&255)*f), b=Math.min(255,(n&255)*f);
  return `rgb(${r|0},${g|0},${b|0})`; }
function rr(c,x,y,w,h,r){ c.beginPath(); c.roundRect(x,y,w,h,r); }
function poly(c,pts,fill,stroke=true){ c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));
  c.closePath(); c.fillStyle=fill; c.fill(); if(stroke){ c.strokeStyle=INK; c.lineWidth=1.6; c.stroke(); } }
function ell(c,x,y,rx,ry,fill){ c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fillStyle=fill; c.fill();
  c.strokeStyle=INK; c.lineWidth=1.4; c.stroke(); }
function shadow(c,x,y,w){ c.save(); c.fillStyle='rgba(10,8,20,0.35)';
  c.beginPath(); c.ellipse(x,y,w,w*0.22,0,0,7); c.fill(); c.restore(); }
function glow(c,x,y,r,col){ const g=c.createRadialGradient(x,y,2,x,y,r);
  g.addColorStop(0,col); g.addColorStop(1,'rgba(255,180,80,0)');
  c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }

export const PALETTES = [
  ['#e4572e','#f2a03d','#2a9d8f','#e9c46a','#457b9d'],
  ['#d1495b','#edae49','#00798c','#30638e','#f4f1de'],
  ['#ef476f','#ffd166','#06d6a0','#118ab2','#f78c6b'],
  ['#c1666b','#e4b363','#4281a4','#48a9a6','#d4b483'],
];

// ---- backdrop: sky, silhouettes, ground, grain -------------------------
export function paintBackdrop(c,sc,x,y,w,h,seed){
  const R=rng(seed);
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,sc.sky[0]); g.addColorStop(0.55,sc.sky[1]); g.addColorStop(0.78,sc.sky[2]);
  c.fillStyle=g; c.fillRect(x,y,w,h);
  // low sun + halo
  const sx=x+w*0.72, sy=y+h*0.66;
  glow(c,sx,sy,150,'rgba(255,190,110,0.55)');
  ell(c,sx,sy,34,34,'#ffd98a');
  // clouds: layered translucent puffs
  for(let i=0;i<9;i++){ const cx=x+R()*w, cy=y+18+R()*h*0.34, s=26+R()*54;
    c.fillStyle=`rgba(255,220,190,${0.10+R()*0.16})`;
    for(let j=0;j<5;j++){ c.beginPath();
      c.ellipse(cx+(j-2)*s*0.55,cy+Math.sin(j*2.1)*4,s*(0.55-j*0.06),s*0.24,0,0,7); c.fill(); } }
  // distant roofline / masts silhouette
  c.fillStyle='rgba(20,18,40,0.55)';
  let bx=x-10;
  while(bx<x+w){ const bw=34+R()*70, bh=h*(0.16+R()*0.22);
    c.fillRect(bx,y+h*0.72-bh,bw,bh);
    poly(c,[[bx-4,y+h*0.72-bh],[bx+bw/2,y+h*0.72-bh-16-R()*14],[bx+bw+4,y+h*0.72-bh]],'rgba(20,18,40,0.55)',false);
    for(let k=0;k<4;k++) if(R()<0.7){ c.fillStyle='rgba(255,205,120,0.85)';
      c.fillRect(bx+6+R()*(bw-14),y+h*0.72-bh+8+R()*(bh-20),4,5); c.fillStyle='rgba(20,18,40,0.55)'; }
    bx+=bw+4+R()*22; }
  for(let i=0;i<7;i++){ const mx=x+30+R()*(w-60), mh=h*(0.34+R()*0.3);
    c.strokeStyle='rgba(18,16,36,0.7)'; c.lineWidth=3;
    c.beginPath(); c.moveTo(mx,y+h*0.74); c.lineTo(mx,y+h*0.74-mh); c.stroke();
    c.lineWidth=1.2; c.beginPath(); c.moveTo(mx,y+h*0.74-mh);
    c.lineTo(mx-26-R()*20,y+h*0.74); c.moveTo(mx,y+h*0.74-mh);
    c.lineTo(mx+26+R()*20,y+h*0.74); c.stroke(); }
  if(sc.kind==='pier'||sc.kind==='harbor'){ // lighthouse
    const lx=x+w*0.86, ly=y+h*0.72;
    poly(c,[[lx-20,ly],[lx-11,ly-170],[lx+11,ly-170],[lx+20,ly]],'#e8e0d0');
    poly(c,[[lx-16,ly-52],[lx+16,ly-52],[lx+14,ly-88],[lx-14,ly-88]],'#c0392b');
    poly(c,[[lx-13,ly-118],[lx+13,ly-118],[lx+11,ly-150],[lx-11,ly-150]],'#c0392b');
    rr(c,lx-13,ly-192,26,24,3); c.fillStyle='#ffe9a8'; c.fill(); c.strokeStyle=INK; c.stroke();
    poly(c,[[lx-17,ly-192],[lx,ly-214],[lx+17,ly-192]],'#2c3e50');
    glow(c,lx,ly-180,64,'rgba(255,230,150,0.7)');
    c.save(); c.globalAlpha=0.20; poly(c,[[lx,ly-180],[x+w*0.2,ly-230],[x+w*0.2,ly-120]],'#ffeeb0',false); c.restore();
  }
  if(sc.kind==='hall'||sc.kind==='bell'||sc.kind==='cold'||sc.kind==='loft'){
    // interior: beams, hanging lamps, back wall panels
    c.fillStyle='rgba(24,14,26,0.35)'; c.fillRect(x,y,w,h*0.16);
    for(let i=0;i<6;i++){ const bx2=x+i*(w/5);
      poly(c,[[bx2,y],[bx2+16,y],[bx2+60,y+h*0.16],[bx2+44,y+h*0.16]],'rgba(30,18,22,0.8)',false); }
    for(let i=0;i<5;i++){ const lx=x+60+i*(w-120)/4;
      c.strokeStyle='rgba(20,14,20,0.8)'; c.lineWidth=2;
      c.beginPath(); c.moveTo(lx,y+6); c.lineTo(lx,y+52); c.stroke();
      glow(c,lx,y+66,52,'rgba(255,200,110,0.5)');
      poly(c,[[lx-17,y+66],[lx+17,y+66],[lx+8,y+48],[lx-8,y+48]],'#37474f');
      ell(c,lx,y+68,7,5,'#ffe6a8'); }
    c.strokeStyle='rgba(255,230,200,0.10)'; c.lineWidth=2;
    for(let i=1;i<5;i++){ c.beginPath(); c.moveTo(x+i*w/5,y+h*0.16); c.lineTo(x+i*w/5,y+h*0.74); c.stroke(); }
  }
  // sea / floor band with reflections and planks
  const gy=y+h*0.72;
  const gg=c.createLinearGradient(0,gy,0,y+h);
  gg.addColorStop(0,shade(sc.sea.startsWith('#')?sc.sea:'#24466e',1.25)); gg.addColorStop(1,sc.ground);
  c.fillStyle=gg; c.fillRect(x,gy,w,y+h-gy);
  for(let i=0;i<70;i++){ const rx=x+R()*w, ry=gy+4+R()*(h*0.26);
    c.strokeStyle=`rgba(255,210,150,${0.10+R()*0.30})`; c.lineWidth=1.6;
    c.beginPath(); c.moveTo(rx,ry); c.lineTo(rx+10+R()*36,ry); c.stroke(); }
  c.strokeStyle='rgba(15,10,18,0.35)'; c.lineWidth=2;
  for(let i=0;i<9;i++){ c.beginPath(); c.moveTo(x,gy+6+i*(h*0.28/8)); c.lineTo(x+w,gy+6+i*(h*0.28/8)); c.stroke(); }

  // kind set-pieces: each landing reads as its own place at a glance
  if(sc.kind==='hall'||sc.kind==='bell'){ // great auction bell + clock
    const bx=x+w*0.5, by=y+158;
    c.strokeStyle='rgba(20,14,24,0.85)'; c.lineWidth=5;
    c.beginPath(); c.moveTo(bx-70,by-46); c.lineTo(bx+70,by-46); c.stroke();
    c.beginPath(); c.moveTo(bx,by-46); c.lineTo(bx,by-26); c.stroke();
    c.beginPath(); c.moveTo(bx-34,by+34); c.quadraticCurveTo(bx-30,by-24,bx,by-26);
    c.quadraticCurveTo(bx+30,by-24,bx+34,by+34); c.closePath();
    const bg2=c.createLinearGradient(bx-34,0,bx+34,0);
    bg2.addColorStop(0,'#b8862e'); bg2.addColorStop(0.5,'#ffd98a'); bg2.addColorStop(1,'#9a6a24');
    c.fillStyle=bg2; c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke();
    ell(c,bx,by+40,9,9,'#7a5218');
    glow(c,bx,by,86,'rgba(255,210,130,0.4)');
    const cx2=x+w*0.13, cy2=y+92;
    ell(c,cx2,cy2,30,30,'#f7ead2'); ell(c,cx2,cy2,25,25,'#fffaf0');
    c.strokeStyle='#4a3428'; c.lineWidth=3; c.lineCap='round';
    c.beginPath(); c.moveTo(cx2,cy2); c.lineTo(cx2,cy2-17);
    c.moveTo(cx2,cy2); c.lineTo(cx2+12,cy2+6); c.stroke();
  }
  if(sc.kind==='cold'){ // frosty shelf racks with tagged crates
    for(const fx of [0.06,0.78]){ const rx=x+w*fx;
      c.fillStyle='rgba(16,34,48,0.75)'; c.fillRect(rx,y+h*0.2,w*0.17,h*0.52);
      c.strokeStyle='rgba(168,230,255,0.5)'; c.lineWidth=2;
      for(let i=0;i<4;i++){ const sy=y+h*0.2+i*h*0.13;
        c.beginPath(); c.moveTo(rx,sy); c.lineTo(rx+w*0.17,sy); c.stroke();
        for(let j=0;j<3;j++){ c.fillStyle=['#7fb8c9','#a8dcf2','#5e94ac'][(i+j)%3];
          c.fillRect(rx+8+j*w*0.052,sy+8,w*0.042,h*0.085); } } }
    for(let i=0;i<40;i++){ c.fillStyle=`rgba(220,245,255,${0.25+R()*0.5})`;
      c.fillRect(x+R()*w,y+R()*h*0.7,2.4,2.4); }
  }
  if(sc.kind==='loft'){ // nets hung to dry across the loft
    for(let i=0;i<3;i++){ const nx=x+w*(0.16+i*0.34), ny=y+h*0.3;
      c.save(); c.beginPath(); c.ellipse(nx,ny,w*0.115,h*0.135,0,0,7); c.clip();
      c.fillStyle='rgba(38,70,60,0.30)'; c.fillRect(nx-w*0.16,ny-h*0.18,w*0.32,h*0.36);
      c.strokeStyle='rgba(255,207,135,0.45)'; c.lineWidth=1.6;
      for(let k=-8;k<=8;k++){ c.beginPath(); c.moveTo(nx+k*16-h*0.17,ny-h*0.17);
          c.lineTo(nx+k*16+h*0.17,ny+h*0.17); c.stroke();
        c.beginPath(); c.moveTo(nx+k*16+h*0.17,ny-h*0.17);
          c.lineTo(nx+k*16-h*0.17,ny+h*0.17); c.stroke(); }
      c.restore();
      c.strokeStyle='rgba(30,20,16,0.8)'; c.lineWidth=3;
      c.beginPath(); c.moveTo(nx,ny-h*0.17); c.lineTo(nx,y+54); c.stroke(); }
  }
  if(sc.kind==='market'){ // striped stall awnings row
    for(let i=0;i<4;i++){ const ax=x+18+i*(w-36)/4, aw=(w-36)/4-10, ay=y+h*0.24;
      for(let j=0;j<6;j++){ poly(c,[[ax+j*aw/6,ay],[ax+(j+1)*aw/6,ay],
        [ax+(j+1)*aw/6+6,ay+34],[ax+j*aw/6+6,ay+34]],j%2?'#f4f1de':PALETTES[1][i%5]); }
      c.fillStyle='rgba(40,26,24,0.85)';
      c.fillRect(ax+4,ay+34,7,h*0.3); c.fillRect(ax+aw-4,ay+34,7,h*0.3); }
  }
  if(sc.kind==='dock'){ // harbour crane lifting an ice block
    const cx3=x+w*0.84, top=y+64;
    c.strokeStyle='rgba(24,30,44,0.9)'; c.lineWidth=9; c.lineCap='round';
    c.beginPath(); c.moveTo(cx3,y+h*0.72); c.lineTo(cx3,top);
    c.lineTo(x+w*0.42,top+16); c.stroke();
    c.lineWidth=3; c.beginPath(); c.moveTo(x+w*0.5,top+14);
    c.lineTo(x+w*0.5,top+96); c.stroke();
    poly(c,[[x+w*0.5-34,top+96],[x+w*0.5+34,top+96],[x+w*0.5+26,top+142],
      [x+w*0.5-26,top+142]],'#cfeefb');
    poly(c,[[x+w*0.5-34,top+96],[x+w*0.5,top+78],[x+w*0.5+34,top+96]],'#e6f7ff');
  }
  if(sc.kind==='harbor'||sc.kind==='pier'){ // big moored hull behind the jetty
    const hx=x+w*0.3, hy=y+h*0.7;
    poly(c,[[hx-w*0.3,hy],[hx+w*0.3,hy],[hx+w*0.22,hy+30],[hx-w*0.22,hy+30]],
      'rgba(24,30,52,0.82)',false);
    c.fillStyle='rgba(255,205,120,0.9)';
    for(let i=0;i<7;i++) c.fillRect(hx-w*0.24+i*w*0.075,hy+9,7,7);
  }

  // foreground depth: dark plank strip + dawn light wash
  const fg2=c.createLinearGradient(0,y+h*0.86,0,y+h);
  fg2.addColorStop(0,'rgba(16,10,22,0)'); fg2.addColorStop(1,'rgba(16,10,22,0.55)');
  c.fillStyle=fg2; c.fillRect(x,y+h*0.86,w,h*0.14);
  c.strokeStyle='rgba(255,220,170,0.14)'; c.lineWidth=2;
  for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(x,y+h*(0.885+i*0.018));
    c.lineTo(x+w,y+h*(0.885+i*0.018)); c.stroke(); }
  const wash=c.createRadialGradient(x+w*0.72,y+h*0.18,10,x+w*0.72,y+h*0.18,w*0.75);
  wash.addColorStop(0,'rgba(255,214,150,0.30)'); wash.addColorStop(1,'rgba(255,214,150,0)');
  c.fillStyle=wash; c.fillRect(x,y,w,h);
  // stall tables the props rest on (three depth shelves)
  for(const ty of [0.545,0.705,0.865]){
    const yy=y+h*ty;
    c.fillStyle='rgba(58,38,30,0.92)'; c.fillRect(x+14,yy,w-28,10);
    c.fillStyle='rgba(255,205,150,0.35)'; c.fillRect(x+14,yy,w-28,3);
    c.fillStyle='rgba(40,26,24,0.9)';
    for(let i=0;i<5;i++) c.fillRect(x+30+i*(w-70)/4,yy+10,9,h*0.09);
  }
  // big painted sign
  const sw=Math.min(w*0.62,340);
  rr(c,x+w/2-sw/2,y+16,sw,34,6); c.fillStyle='rgba(26,18,34,0.88)'; c.fill();
  c.strokeStyle=sc.accent; c.lineWidth=2; c.stroke();
  c.fillStyle='#ffe9c4'; c.font='700 19px Georgia,serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(sc.sign,x+w/2,y+34);
  // bunting string (outdoors only; interiors have hanging lamps)
  const indoor=['hall','bell','cold','loft'].includes(sc.kind);
  for(let s=0;s<(indoor?0:2);s++){ const y0=y+58+s*4;
    c.strokeStyle='rgba(20,14,24,0.6)'; c.lineWidth=1.6; c.beginPath();
    c.moveTo(x+6,y0); c.quadraticCurveTo(x+w/2,y0+34,x+w-6,y0); c.stroke();
    for(let i=0;i<13;i++){ const t=i/12, px=x+10+t*(w-20),
      py=y0+Math.sin(t*Math.PI)*30;
      poly(c,[[px-8,py],[px+8,py],[px,py+15]],PALETTES[s][i%5]); } }
  // grain
  for(let i=0;i<260;i++){ c.fillStyle=`rgba(${R()<0.5?'255,240,220':'10,8,20'},${0.05+R()*0.08})`;
    c.fillRect(x+R()*w,y+R()*h,2,2); }
}

// ---- prop painters ------------------------------------------------------
// p: {type,x,y,s,col,seed,num} drawn centred on (x,y), s ~ half-width.
// mut: null | {kind} — the forged-ledger mutation for the right panel.
export function paintProp(c,p,mut){
  if(mut&&mut.kind==='missing') return;
  const s=p.s*(mut&&mut.kind==='grown'?1.38:1);
  const col=mut&&mut.kind==='colour'?p.alt:p.col;
  const flip=mut&&mut.kind==='flip'?-1:1;
  const R=rng(p.seed);
  c.save(); c.translate(p.x,p.y); c.scale(flip,1);
  shadow(c,0,s*0.92,s*0.95);
  const T=p.type;
  if(T==='crate'){ // slatted crate heaped with fish
    poly(c,[[-s,-s*0.55],[s,-s*0.55],[s*0.86,s*0.8],[-s*0.86,s*0.8]],shade(col,0.82));
    for(let i=0;i<3;i++){ const yy=-s*0.3+i*s*0.42;
      c.strokeStyle='rgba(30,18,14,0.55)'; c.lineWidth=2.4;
      c.beginPath(); c.moveTo(-s*0.95,yy); c.lineTo(s*0.95,yy); c.stroke(); }
    c.strokeStyle=INK; c.lineWidth=2; c.strokeRect(-s,-s*0.55,s*2,s*1.35);
    for(let i=0;i<4;i++) fish(c,-s*0.55+i*s*0.37,-s*0.72,R,mut);
    c.fillStyle='#fff6e0'; c.font=`700 ${Math.max(11,s*0.52)}px Georgia,serif`;
    c.textAlign='center'; c.textBaseline='middle';
    c.fillText(String(mut&&mut.kind==='number'?p.num+7:p.num),0,s*0.28);
  } else if(T==='fish'){ poly(c,[[-s*1.15,s*0.62],[s*1.15,s*0.62],[s*0.9,s*1.0],[-s*0.9,s*1.0]],'#cfeefb');
    fish(c,0,0,R,mut,s*0.82); fish(c,-s*0.35,s*0.42,R,mut,s*0.6); }
  else if(T==='lantern'){
    const dark=mut&&mut.kind==='dark';
    if(!dark) glow(c,0,0,s*2.1,'rgba(255,190,100,0.65)');
    c.strokeStyle=INK; c.lineWidth=2;
    c.beginPath(); c.moveTo(0,-s*1.5); c.lineTo(0,-s*0.85); c.stroke();
    rr(c,-s*0.62,-s*0.85,s*1.24,s*1.6,s*0.4);
    c.fillStyle=dark?'#3a3f4a':col; c.fill(); c.stroke();
    ell(c,0,0,s*0.34,s*0.55,dark?'#565d6b':'#ffe9a8');
    c.beginPath(); c.moveTo(-s*0.62,-s*0.2); c.lineTo(s*0.62,-s*0.2);
    c.moveTo(-s*0.62,s*0.35); c.lineTo(s*0.62,s*0.35); c.stroke();
    poly(c,[[-s*0.7,-s*0.85],[s*0.7,-s*0.85],[s*0.4,-s*1.12],[-s*0.4,-s*1.12]],'#37474f');
  } else if(T==='lamp'){
    const dark=mut&&mut.kind==='dark';
    c.strokeStyle='#263238'; c.lineWidth=s*0.16;
    c.beginPath(); c.moveTo(0,s); c.lineTo(0,-s*0.9); c.quadraticCurveTo(0,-s*1.25,s*0.55,-s*1.2); c.stroke();
    if(!dark) glow(c,s*0.62,-s*1.05,s*1.9,'rgba(255,220,150,0.7)');
    ell(c,s*0.62,-s*1.05,s*0.34,s*0.34,dark?'#4a5058':'#fff3c4');
    poly(c,[[s*0.28,-s*1.28],[s*0.96,-s*1.28],[s*0.78,-s*1.48],[s*0.46,-s*1.48]],col);
  } else if(T==='barrel'){
    poly(c,[[-s*0.72,-s],[s*0.72,-s],[s*0.86,s],[-s*0.86,s]],col);
    ell(c,0,-s,s*0.72,s*0.2,shade(col,1.25));
    for(const yy of[-0.55,0,0.55]){ c.strokeStyle='rgba(25,16,20,0.65)'; c.lineWidth=3.4;
      c.beginPath(); c.moveTo(-s*0.84,s*yy); c.quadraticCurveTo(0,s*yy+s*0.14,s*0.84,s*yy); c.stroke(); }
    c.strokeStyle='rgba(255,255,255,0.35)'; c.lineWidth=s*0.16;
    c.beginPath(); c.moveTo(-s*0.42,-s*0.85); c.lineTo(-s*0.5,s*0.8); c.stroke();
  } else if(T==='bucket'){
    poly(c,[[-s*0.8,-s*0.7],[s*0.8,-s*0.7],[s*0.58,s*0.85],[-s*0.58,s*0.85]],col);
    ell(c,0,-s*0.7,s*0.8,s*0.22,shade(col,1.3));
    ell(c,0,-s*0.72,s*0.62,s*0.15,'#bfe3f2');
    c.strokeStyle=INK; c.lineWidth=2.2; c.beginPath();
    c.arc(0,-s*0.7,s*0.78,Math.PI*1.08,Math.PI*1.92); c.stroke();
    fish(c,-s*0.25,-s*0.85,R,mut,s*0.55); fish(c,s*0.3,-s*0.8,R,mut,s*0.5);
  } else if(T==='person'){
    const skin=['#c68642','#8d5524','#e0ac69','#a0663a'][p.seed%4];
    poly(c,[[-s*0.34,s],[ -s*0.2,s*0.1],[s*0.05,s*0.1],[s*0.02,s]],'#37474f'); // legs
    poly(c,[[s*0.06,s],[s*0.14,s*0.1],[s*0.38,s*0.16],[s*0.44,s]],'#2c3a44');
    poly(c,[[-s*0.52,-s*0.72],[s*0.52,-s*0.72],[s*0.42,s*0.22],[-s*0.42,s*0.22]],col); // jacket
    poly(c,[[-s*0.52,-s*0.72],[-s*0.14,-s*0.72],[-s*0.2,s*0.22],[-s*0.42,s*0.22]],shade(col,1.22));
    c.strokeStyle=shade(col,0.8); c.lineWidth=s*0.3; c.lineCap='round';
    c.beginPath(); c.moveTo(-s*0.48,-s*0.6); c.lineTo(-s*0.78,s*0.05); c.stroke();
    c.beginPath(); c.moveTo(s*0.48,-s*0.6); c.lineTo(s*0.8,-s*0.15); c.stroke();
    ell(c,-s*0.8,s*0.1,s*0.15,s*0.15,skin); ell(c,s*0.82,-s*0.12,s*0.15,s*0.15,skin);
    ell(c,0,-s*1.02,s*0.36,s*0.42,skin); // head
    ell(c,-s*0.13,-s*1.05,s*0.05,s*0.07,'#241a20'); ell(c,s*0.14,-s*1.05,s*0.05,s*0.07,'#241a20');
    c.strokeStyle='#7a4a34'; c.lineWidth=2; c.beginPath();
    c.arc(0,-s*0.9,s*0.16,0.25,Math.PI-0.25); c.stroke();
    poly(c,[[-s*0.55,-s*1.28],[s*0.55,-s*1.28],[s*0.36,-s*1.58],[-s*0.36,-s*1.58]],p.alt); // hat
    rr(c,-s*0.3,-s*0.45,s*0.6,s*0.5,3); c.fillStyle='rgba(255,246,224,0.9)'; c.fill();
    c.strokeStyle=INK; c.lineWidth=1.4; c.stroke();
    c.fillStyle='#5a4632'; c.font=`700 ${Math.max(9,s*0.34)}px Georgia,serif`;
    c.textAlign='center'; c.textBaseline='middle';
    c.fillText(String(mut&&mut.kind==='number'?p.num+3:p.num),0,-s*0.2);
  } else if(T==='boat'){
    poly(c,[[-s*1.5,s*0.25],[s*1.5,s*0.25],[s*1.05,s*0.95],[-s*1.05,s*0.95]],col);
    poly(c,[[-s*1.5,s*0.25],[s*1.5,s*0.25],[s*1.34,s*0.52],[-s*1.34,s*0.52]],shade(col,1.3));
    rr(c,-s*0.55,-s*0.62,s*1.05,s*0.88,4); c.fillStyle='#f4ead8'; c.fill();
    c.strokeStyle=INK; c.lineWidth=2; c.stroke();
    rr(c,-s*0.4,-s*0.48,s*0.34,s*0.34,3); c.fillStyle='#ffe9a8'; c.fill(); c.stroke();
    rr(c,s*0.06,-s*0.48,s*0.34,s*0.34,3); c.fillStyle='#bfe3f2'; c.fill(); c.stroke();
    poly(c,[[-s*0.66,-s*0.62],[s*0.62,-s*0.62],[s*0.4,-s*0.92],[-s*0.44,-s*0.92]],p.alt);
    c.strokeStyle='#4a3428'; c.lineWidth=3.4;
    c.beginPath(); c.moveTo(s*0.78,s*0.25); c.lineTo(s*0.78,-s*1.9); c.stroke();
    poly(c,[[s*0.78,-s*1.9],[s*1.5,-s*1.62],[s*0.78,-s*1.34]],col);
    const dark=mut&&mut.kind==='dark';
    if(!dark) glow(c,s*0.78,-s*1.05,s*1.1,'rgba(255,200,110,0.65)');
    ell(c,s*0.78,-s*1.05,s*0.17,s*0.22,dark?'#454b55':'#ffe9a8');
    c.fillStyle='#fff6e0'; c.font=`700 ${Math.max(10,s*0.4)}px Georgia,serif`;
    c.textAlign='center'; c.textBaseline='middle';
    c.fillText('KM '+(mut&&mut.kind==='number'?p.num+11:p.num),-s*0.55,s*0.62);
    c.strokeStyle='rgba(255,220,170,0.5)'; c.lineWidth=2;
    for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-s*1.3+i*s*0.5,s*1.12+i*4);
      c.lineTo(-s*0.6+i*s*0.5,s*1.12+i*4); c.stroke(); }
  } else if(T==='buoy'){
    poly(c,[[-s*0.62,s*0.8],[s*0.62,s*0.8],[s*0.34,-s*0.55],[-s*0.34,-s*0.55]],col);
    poly(c,[[-s*0.5,s*0.18],[s*0.5,s*0.18],[s*0.42,-s*0.22],[-s*0.42,-s*0.22]],'#f4f1de');
    ell(c,0,-s*0.78,s*0.2,s*0.2,mut&&mut.kind==='dark'?'#454b55':'#ffe9a8');
    if(!(mut&&mut.kind==='dark')) glow(c,0,-s*0.78,s*1.2,'rgba(255,210,130,0.6)');
    c.strokeStyle='rgba(255,230,190,0.55)'; c.lineWidth=2;
    c.beginPath(); c.ellipse(0,s*0.95,s*0.95,s*0.2,0,0,7); c.stroke();
  } else if(T==='gull'){
    c.strokeStyle='#f4f1de'; c.lineWidth=s*0.34; c.lineCap='round';
    c.beginPath(); c.moveTo(-s,-s*0.35); c.quadraticCurveTo(-s*0.4,-s*0.85,0,-s*0.1);
    c.quadraticCurveTo(s*0.45,-s*0.9,s,-s*0.3); c.stroke();
    ell(c,0,0,s*0.52,s*0.3,'#ffffff');
    ell(c,s*0.55,-s*0.18,s*0.26,s*0.24,'#ffffff');
    poly(c,[[s*0.78,-s*0.2],[s*1.18,-s*0.08],[s*0.76,-s*0.02]],'#f2a03d');
    ell(c,s*0.6,-s*0.24,s*0.055,s*0.055,'#241a20');
    poly(c,[[-s*0.45,0],[-s*0.95,-s*0.22],[-s*0.9,s*0.2]],shade(col,1.1));
  } else if(T==='rope'){
    for(let i=0;i<3;i++){ c.strokeStyle=i%2?shade(col,0.85):col; c.lineWidth=s*0.3;
      c.beginPath(); c.ellipse(0,s*0.45-i*s*0.34,s*(0.92-i*0.16),s*0.34,0,0,7); c.stroke(); }
    c.strokeStyle=col; c.lineWidth=s*0.24; c.beginPath();
    c.moveTo(s*0.8,s*0.6); c.quadraticCurveTo(s*1.5,s*0.9,s*1.35,s*1.25); c.stroke();
  } else if(T==='flag'){
    c.strokeStyle='#4a3428'; c.lineWidth=3.4;
    c.beginPath(); c.moveTo(-s*0.7,s); c.lineTo(-s*0.7,-s*1.5); c.stroke();
    c.beginPath(); c.moveTo(-s*0.7,-s*1.5);
    c.quadraticCurveTo(s*0.2,-s*1.85,s*1.05,-s*1.35);
    c.quadraticCurveTo(s*0.2,-s*1.0,-s*0.7,-s*0.82); c.closePath();
    c.fillStyle=col; c.fill(); c.strokeStyle=INK; c.lineWidth=1.8; c.stroke();
    ell(c,s*0.05,-s*1.28,s*0.24,s*0.24,'#fff6e0');
    ell(c,-s*0.7,-s*1.58,s*0.12,s*0.12,'#ffd166');
  } else if(T==='net'){
    c.save(); c.beginPath(); c.ellipse(0,0,s*1.05,s*0.95,0,0,7); c.clip();
    c.fillStyle='rgba(38,70,60,0.35)'; c.fillRect(-s*1.1,-s,s*2.2,s*2);
    c.strokeStyle=col; c.lineWidth=1.8;
    for(let i=-6;i<=6;i++){ c.beginPath(); c.moveTo(i*s*0.3-s,-s); c.lineTo(i*s*0.3+s,s); c.stroke();
      c.beginPath(); c.moveTo(i*s*0.3+s,-s); c.lineTo(i*s*0.3-s,s); c.stroke(); }
    c.restore();
    c.strokeStyle=INK; c.lineWidth=2.4; c.beginPath(); c.ellipse(0,0,s*1.05,s*0.95,0,0,7); c.stroke();
    for(let i=0;i<7;i++){ const a=i/7*Math.PI*2;
      ell(c,Math.cos(a)*s*1.05,Math.sin(a)*s*0.95,s*0.14,s*0.14,p.alt); }
    fish(c,-s*0.3,s*0.15,R,mut,s*0.6); fish(c,s*0.42,-s*0.3,R,mut,s*0.5);
  } else if(T==='scale'){
    c.strokeStyle='#37474f'; c.lineWidth=s*0.16;
    c.beginPath(); c.moveTo(0,s*0.95); c.lineTo(0,-s*1.25); c.stroke();
    c.beginPath(); c.moveTo(-s*1.05,-s*1.05); c.lineTo(s*1.05,-s*1.05); c.stroke();
    for(const d of[-1,1]){ c.lineWidth=1.8; c.strokeStyle=INK;
      c.beginPath(); c.moveTo(d*s*1.0,-s*1.05); c.lineTo(d*s*0.72,-s*0.35);
      c.moveTo(d*s*1.0,-s*1.05); c.lineTo(d*s*1.28,-s*0.35); c.stroke();
      c.beginPath(); c.arc(d*s*1.0,-s*0.42,s*0.42,0.15*Math.PI,0.85*Math.PI);
      c.fillStyle=col; c.fill(); c.stroke(); }
    fish(c,-s*1.0,-s*0.5,R,mut,s*0.55);
    ell(c,s*1.0,-s*0.5,s*0.22,s*0.28,'#546e7a');
    poly(c,[[-s*0.5,s*0.95],[s*0.5,s*0.95],[s*0.3,s*0.6],[-s*0.3,s*0.6]],'#37474f');
    ell(c,0,-s*1.32,s*0.16,s*0.16,'#ffd166');
  } else if(T==='sign'){
    c.strokeStyle='#4a3428'; c.lineWidth=s*0.2;
    c.beginPath(); c.moveTo(-s*0.55,s); c.lineTo(-s*0.55,-s*0.4);
    c.moveTo(s*0.55,s); c.lineTo(s*0.55,-s*0.4); c.stroke();
    rr(c,-s*0.92,-s*1.1,s*1.84,s*0.95,6); c.fillStyle=col; c.fill();
    c.strokeStyle=INK; c.lineWidth=2.2; c.stroke();
    rr(c,-s*0.8,-s*0.98,s*1.6,s*0.7,4); c.strokeStyle='rgba(255,246,224,0.8)'; c.lineWidth=1.6; c.stroke();
    c.fillStyle='#fff6e0'; c.textAlign='center'; c.textBaseline='middle';
    c.font=`700 ${Math.max(12,s*0.62)}px Georgia,serif`;
    c.fillText((mut&&mut.kind==='number'?p.num+5:p.num)+' kg',0,-s*0.62);
  } else if(T==='sack'){
    c.beginPath(); c.moveTo(-s*0.72,s*0.9);
    c.quadraticCurveTo(-s*0.95,-s*0.3,-s*0.3,-s*0.72);
    c.lineTo(s*0.3,-s*0.72); c.quadraticCurveTo(s*0.95,-s*0.3,s*0.72,s*0.9);
    c.closePath(); c.fillStyle=col; c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke();
    poly(c,[[-s*0.3,-s*0.72],[s*0.3,-s*0.72],[s*0.16,-s*1.15],[-s*0.16,-s*1.15]],shade(col,0.85));
    c.strokeStyle='rgba(40,26,18,0.5)'; c.lineWidth=2;
    c.beginPath(); c.moveTo(-s*0.3,-s*0.66); c.lineTo(s*0.3,-s*0.66); c.stroke();
    ell(c,0,s*0.25,s*0.42,s*0.42,'rgba(255,246,224,0.85)');
    fish(c,0,s*0.25,R,mut,s*0.42);
  } else if(T==='ice'){
    poly(c,[[-s,-s*0.5],[s*0.2,-s*0.95],[s,-s*0.5],[s,s*0.75],[-s,s*0.75]],'#cfeefb');
    poly(c,[[-s,-s*0.5],[s*0.2,-s*0.95],[s*0.2,s*0.75],[-s,s*0.75]],'#a8dcf2');
    poly(c,[[s*0.2,-s*0.95],[s,-s*0.5],[s,s*0.75],[s*0.2,s*0.75]],'#e6f7ff');
    c.strokeStyle='rgba(255,255,255,0.9)'; c.lineWidth=2.4;
    c.beginPath(); c.moveTo(-s*0.7,-s*0.3); c.lineTo(-s*0.1,s*0.5);
    c.moveTo(s*0.55,-s*0.5); c.lineTo(s*0.4,s*0.45); c.stroke();
    fish(c,0,s*0.05,R,mut,s*0.62);
  } else if(T==='cart'){
    rr(c,-s*1.1,-s*0.75,s*2.2,s*0.95,5); c.fillStyle=col; c.fill();
    c.strokeStyle=INK; c.lineWidth=2.2; c.stroke();
    for(let i=0;i<4;i++) fish(c,-s*0.75+i*s*0.5,-s*0.92,R,mut,s*0.42);
    for(const d of[-0.72,0.72]){ ell(c,d*s,s*0.62,s*0.34,s*0.34,'#263238');
      ell(c,d*s,s*0.62,s*0.14,s*0.14,'#b0bec5'); }
    c.strokeStyle='#4a3428'; c.lineWidth=3.4; c.beginPath();
    c.moveTo(s*1.1,-s*0.4); c.lineTo(s*1.75,-s*0.95); c.stroke();
  } else if(T==='umbrella'){
    c.strokeStyle='#4a3428'; c.lineWidth=3.4;
    c.beginPath(); c.moveTo(0,s); c.lineTo(0,-s*0.5); c.stroke();
    for(let i=0;i<6;i++){ const a0=Math.PI+(i/6)*Math.PI, a1=Math.PI+((i+1)/6)*Math.PI;
      c.beginPath(); c.moveTo(0,-s*0.55);
      c.arc(0,-s*0.55,s*1.45,a0,a1); c.closePath();
      c.fillStyle=i%2?col:p.alt; c.fill(); c.strokeStyle=INK; c.lineWidth=1.6; c.stroke(); }
    ell(c,0,-s*2.02,s*0.1,s*0.14,'#ffd166');
    rr(c,-s*0.85,s*0.35,s*1.7,s*0.6,4); c.fillStyle=shade(col,0.8); c.fill(); c.stroke();
    for(let i=0;i<3;i++) fish(c,-s*0.5+i*s*0.5,s*0.3,R,mut,s*0.4);
  } else if(T==='chair'){
    rr(c,-s*0.62,-s*1.25,s*1.24,s*0.95,5); c.fillStyle=col; c.fill();
    c.strokeStyle=INK; c.lineWidth=2; c.stroke();
    for(let i=0;i<3;i++){ c.strokeStyle='rgba(30,18,14,0.5)'; c.lineWidth=2.4;
      c.beginPath(); c.moveTo(-s*0.5,-s*1.05+i*s*0.3); c.lineTo(s*0.5,-s*1.05+i*s*0.3); c.stroke(); }
    rr(c,-s*0.72,-s*0.22,s*1.44,s*0.3,4); c.fillStyle=shade(col,1.15); c.fill(); c.stroke();
    c.strokeStyle='#4a3428'; c.lineWidth=s*0.16;
    for(const d of[-0.58,0.58]){ c.beginPath(); c.moveTo(d*s,s*0.05); c.lineTo(d*s*1.12,s); c.stroke(); }
    fish(c,0,-s*0.42,R,mut,s*0.55);
  }
  if(mut&&mut.kind==='stripe'){ // forged extra stripe, painted over anything
    c.save(); c.rotate(-0.5); c.fillStyle='rgba(255,246,224,0.92)';
    c.fillRect(-s*1.15,-s*0.16,s*2.3,s*0.32);
    c.strokeStyle=INK; c.lineWidth=1.6; c.strokeRect(-s*1.15,-s*0.16,s*2.3,s*0.32); c.restore();
  }
  c.restore();
}

function fish(c,x,y,R,mut,s=26){
  const col=mut&&mut.kind==='colour'?'#e4572e':'#7fb8c9';
  c.save(); c.translate(x,y); c.rotate((R()-0.5)*0.35);
  c.beginPath(); c.ellipse(0,0,s,s*0.42,0,0,7);
  const g=c.createLinearGradient(0,-s*0.4,0,s*0.4);
  g.addColorStop(0,shade(col,1.35)); g.addColorStop(0.55,col); g.addColorStop(1,shade(col,0.7));
  c.fillStyle=g; c.fill(); c.strokeStyle=INK; c.lineWidth=1.5; c.stroke();
  poly(c,[[-s*0.85,0],[-s*1.45,-s*0.5],[-s*1.45,s*0.5]],shade(col,0.85));
  poly(c,[[-s*0.1,-s*0.38],[s*0.35,-s*0.38],[s*0.1,-s*0.72]],shade(col,0.8));
  c.strokeStyle='rgba(20,30,44,0.55)'; c.lineWidth=1.6;
  for(let i=0;i<3;i++){ c.beginPath(); c.arc(s*(0.45-i*0.3),0,s*0.3,-1.1,1.1); c.stroke(); }
  ell(c,s*0.62,-s*0.1,s*0.09,s*0.09,'#16202c');
  ell(c,s*0.65,-s*0.14,s*0.03,s*0.03,'#ffffff');
  c.restore();
}
