// scenes.js — the twelve landings of the 04:40 fish auction campaign.
// Inspector Sari walks Muara Baru harbour before the 06:00 auction bell,
// comparing the harbour as it is (left) against the forged ledger's
// photograph of it (right). 12 landings x 20 differences = 240 to find.

export const TITLE = 'THE 04:40 FISH AUCTION';
export const TAGLINE = '12 landings · 240 differences · 3 nets to draft · 1 forged ledger';
export const DIFFS_PER_SCENE = 20;

export const SCENES = [
  { id:'jetty', name:'1 · BLUE JETTY', place:'Muara Baru, 04:40', kind:'harbor',
    sky:['#16264d','#3a5a8c','#e8906a'], sea:'#1d3a5f', ground:'#4a3a30', accent:'#ffb35c',
    sign:'PELABUHAN MUARA BARU', witness:'Kapten Yusuf', role:'skipper, KM Sinar Pagi',
    clue:'“My boat came in with 41 crates, Sari. The ledger photograph shows a harbour that never was.”',
    props:['boat','lantern','crate','buoy','person','gull','barrel','rope','flag','bucket','net','lamp'] },
  { id:'hall', name:'2 · AUCTION HALL', place:'Balai Lelang, 04:55', kind:'hall',
    sky:['#2b1d3a','#5a3350','#c96a4a'], sea:'#3a2438', ground:'#5c4033', accent:'#ffd166',
    sign:'LELANG IKAN · 06:00', witness:'Pak Bimo', role:'auctioneer, 31 years at the bell',
    clue:'“I ring that bell at six sharp. Someone repainted my hall in the ledger — find what they moved.”',
    props:['crate','scale','person','lantern','sign','barrel','bucket','fish','lamp','sack','chair','flag'] },
  { id:'ice', name:'3 · ICE DOCK', place:'Dermaga Es, 05:08', kind:'dock',
    sky:['#1b3550','#4a7a9c','#f2b880'], sea:'#27506e', ground:'#6b7c8c', accent:'#bfe8ff',
    sign:'ES BALOK · BU TINI', witness:'Bu Tini', role:'ice seller since 1998',
    clue:'“Ice does not lie, nak. It melts honest. Count my blocks — the photograph counts them wrong.”',
    props:['ice','crate','person','barrel','bucket','rope','lantern','fish','cart','sack','gull','lamp'] },
  { id:'cold', name:'4 · COLD STORE', place:'Gudang Dingin, 05:21', kind:'cold',
    sky:['#10202e','#1e4258','#7fb8c9'], sea:'#16303f', ground:'#33505e', accent:'#a8e6ff',
    sign:'COLD STORE No.4', witness:'Dedi', role:'porter, night shift',
    clue:'“Cold room, warm hands, miss. Every crate I stacked is tagged. The ledger tags say otherwise.”',
    props:['crate','ice','fish','barrel','sack','lamp','sign','bucket','scale','person','rope','lantern'] },
  { id:'netloft', name:'5 · NET LOFT', place:'Loteng Jaring, 05:33', kind:'loft',
    sky:['#33241a','#6e4a2e','#e8a86a'], sea:'#4a3220', ground:'#6e5136', accent:'#ffcf87',
    sign:'JARING MBAH GONDO', witness:'Mbah Gondo', role:'net mender, age 78',
    clue:'“A net remembers every knot, Sari. Whoever forged that page never mended one in his life.”',
    props:['net','buoy','rope','lantern','person','barrel','bucket','flag','chair','sack','gull','lamp'] },
  { id:'market', name:'6 · DAWN MARKET', place:'Pasar Subuh, 05:42', kind:'market',
    sky:['#3a2340','#8c4a5e','#ffb37a'], sea:'#54304a', ground:'#7a5240', accent:'#ffe08a',
    sign:'PASAR SUBUH', witness:'Rina', role:'fishmonger, stall 17',
    clue:'“My stall, my scales, my prices chalked by my own hand. That photograph chalks them for me.”',
    props:['umbrella','crate','fish','person','scale','lantern','sign','bucket','sack','chair','barrel','flag'] },
  { id:'lighthouse', name:'7 · LIGHTHOUSE PIER', place:'Mercusuar, 05:51', kind:'pier',
    sky:['#1c2a52','#54689c','#f7c873'], sea:'#24466e', ground:'#54453a', accent:'#fff0b3',
    sign:'MERCUSUAR · 1879', witness:'Pak Wiryo', role:'lighthouse keeper',
    clue:'“The lamp turned all night, inspector. If the ledger shows it dark, the ledger is the liar.”',
    props:['boat','buoy','lantern','person','gull','rope','barrel','flag','crate','lamp','bucket','net'] },
  { id:'salt', name:'8 · SALT WAREHOUSE', place:'Gudang Garam, 05:05', kind:'cold',
    sky:['#1c2438','#3a4a6e','#8aa8c8'], sea:'#24344e', ground:'#4e4638', accent:'#f0ead8',
    sign:'GUDANG GARAM', witness:'Pak Haji', role:'salt keeper',
    clue:'“Salt keeps everything honest, Inspector. Everything except that photograph.”',
    props:['sack','barrel','crate','scale','lamp','sign','bucket','rope','chair','person','ice','lantern'] },
  { id:'ferry', name:'9 · FERRY STEPS', place:'Dermaga Feri, 05:18', kind:'pier',
    sky:['#10283e','#2a5a7a','#f2b880'], sea:'#1d4258', ground:'#4a3e34', accent:'#7fe0d0',
    sign:'FERI PERTAMA 05:30', witness:'Nia', role:'ferry conductor',
    clue:'“First ferry leaves at half past. Whatever the ledger hid, it hid it before then.”',
    props:['boat','buoy','person','flag','lantern','crate','gull','rope','sign','bucket','umbrella','barrel'] },
  { id:'smoke', name:'10 · SMOKEHOUSE ROW', place:'Pengasapan Ikan, 05:31', kind:'market',
    sky:['#2e1a2e','#7a3a3a','#f0a868'], sea:'#4a2a30', ground:'#5e4034', accent:'#ffb37a',
    sign:'IKAN ASAP · SEJAK 1962', witness:'Om Bram', role:'smokehouse master',
    clue:'“Smoke never lies about what burned. Photographs, apparently, do.”',
    props:['fish','crate','barrel','umbrella','person','sign','bucket','lantern','sack','chair','fishice','scale'] },
  { id:'office', name:'11 · HARBOUR OFFICE', place:'Kantor Syahbandar, 05:47', kind:'hall',
    sky:['#1a2440','#44548a','#c8a878'], sea:'#2c3860', ground:'#554636', accent:'#a8c4ff',
    sign:'KANTOR SYAHBANDAR', witness:'Bu Ratna', role:'harbour master',
    clue:'“Every landing tonight is stamped in my book. Compare it with your photograph, Inspector.”',
    props:['sign','person','chair','lamp','crate','scale','flag','sack','bucket','rope','lantern','crate'] },
  { id:'bell', name:'12 · THE AUCTION BELL', place:'Balai Lelang, 05:58', kind:'bell',
    sky:['#40264a','#a85a4e','#ffd98a'], sea:'#5e3a4a', ground:'#6e4a38', accent:'#ffe9a8',
    sign:'LELANG DIMULAI · 06:00', witness:'Lala', role:'ledger clerk — and prime suspect',
    clue:'“Two minutes to the bell, Sari. Prove the page is forged, or my ledger sells a harbour that never was.”',
    props:['crate','person','scale','lantern','sign','fish','flag','barrel','bucket','sack','lamp','chair'] },
];

// Draft pool: pick 1 of 3 between landings. Each is a real, usable tool.
export const TOOLS = [
  { id:'lens',   name:'BRASS LENS',    icon:'◎', desc:'H — pulse one unfound difference', rarity:'COMMON' },
  { id:'bell',   name:'ICE BELL',      icon:'◔', desc:'F — freeze the clock 20 seconds', rarity:'RARE' },
  { id:'chalk',  name:'CHALK RING',    icon:'○', desc:'forgive your next wrong click', rarity:'COMMON' },
  { id:'coffee', name:'DAWN COFFEE',   icon:'☕', desc:'+45 seconds on this landing', rarity:'COMMON' },
  { id:'ribbon', name:'LEDGER RIBBON', icon:'≋', desc:'combo pays double until a miss', rarity:'RARE' },
  { id:'whistle',name:'GULL WHISTLE',  icon:'♪', desc:'G — a gull circles the right quadrant', rarity:'EPIC' },
];

export const DIFF_KINDS = ['colour','missing','stripe','flip','grown','number','dark'];
export const DIFF_LABEL = {
  colour:'repainted', missing:'vanished', stripe:'extra stripe', flip:'turned around',
  grown:'swollen', number:'renumbered', dark:'lamp doused',
};
