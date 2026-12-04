// Log handling accessories, each its own option on the page:
//   C  Log Loader: parbuckle straps, winch posts and log ramps
//   D  Log Turner: chains that use C's winch posts
//   E  Toe Boards: screw-raised bars that level a tapered log
// Every bunk is already built with the D-rings, guide sleeves and jack nut these
// kits use (provisions.js), so all three drop in or bolt on with no welding on the mill.
// Costs are kept out of the mill estimate and added to the header total.
// Uses R, C, LN, THICK (ipb.js), accFigure, LB_FT, PLATE_LB_FT2 (accessories.js),
// usd, TIER_IX (prices.js), PROV (provisions.js) and S.trailer (trailer.js).

const LOADER={yes:'Include Accessory B, Log Loader',no:'Leave out'};
const TURNER={yes:'Include Accessory C, Log Turner',no:'Leave out'};
const TOEBOARD={yes:'Include Accessory D, Toe Boards',no:'Leave out'};

const LH_LB_FT={rect3x2x316:5.59,round1:2.67,pipe050:0.85,chain38:1.5};
const lhPlate=a=>PLATE_LB_FT2['1/4']*a/144;
const lhTube=(k,inch)=>(LB_FT[k]||LH_LB_FT[k])*inch/12;
const lhOn=k=>S[k]!=='no';
const trailerWinches=()=>S.trailer!=='no';   // Accessory A's two hand winches move to the posts
const postLb=()=>lhTube('tube2x2x316',14)+2*lhTube('pipe050',2);

const LH_BUNKS='any two bunks about 9′ apart, such as section 1’s second bunk and section 3’s first';
const POST_TEXT='Winch post: 2×2×3/16 tube, 14″. 4″ drops into a log stop socket and 10″ stands above the bunk; it takes that bunk’s log stop place. The winch bolts through two 1/2″ pipe crush sleeves 6″ above the bunk, at the same spacing as the trailer’s winch masts';

// ---- Accessory B: Log Loader ----
function loaderParts(){
  const ramp=lhTube('tube3x3x316',95)+lhPlate(18);
  return[
    ['B1',POST_TEXT,2,postLb()],
    ['B2',trailerWinches()?'Hand winch, 1,500 lb, with strap: Accessory A’s two winches, moved from the masts with the same two bolts':'Hand winch, 1,500 lb, with strap, bolted to B1',2,9],
    ['B3','Parbuckle strap, 2″ × 30′: loop end on the bunk’s far-end D-ring, runs under and around the log, hook end to the winch strap',2,3],
    ['B4',trailerWinches()?'Log ramps: not needed, Accessory A’s tongue does the job':'Log ramp: 3×3×3/16 tube, 95″, with a 1/4″ hook plate that drops over the bunk end',trailerWinches()?0:2,ramp]
  ];
}
const POST_STEEL=[
  ['Winch post','Square tube 2×2×3/16',2,'14″','3′ piece'],
  ['Crush sleeve','Pipe 1/2″ sch 40',4,'2″','1′ piece']];
const LOADER_STEEL=()=>[...POST_STEEL,
  ...(trailerWinches()?[]:[
    ['Log ramp','Square tube 3×3×3/16',2,'95″','Offcuts of track sticks 5 and 6 (95.4″ each)'],
    ['Ramp hook plate','Plate 1/4″',2,'3″ × 6″','1/4″ plate offcut']])
];
const LOADER_PRICES=()=>[
  ['Hand winch, 1,500 lb, with strap',trailerWinches()?0:2,[30,45,75]],
  ['Parbuckle strap, 2″ × 30′, loop and hook',2,[18,28,45]],
  ['Steel: post tube, crush sleeves',1,[8,12,18]],
  ['Ramp hook plates and bolts',trailerWinches()?0:1,[5,8,12]]
];
const POST_WELD='Crush sleeves across the winch posts at the winch bolt holes. Fillet all around';
const LOADER_WELDS=()=>({35:POST_WELD+(trailerWinches()?'':'; hook plates to the ramp tops')});
const LOADER_ROWS=()=>[
  ['How it works','The strap’s loop end hooks to the D-ring on the bunk’s far end, runs down under the log, around its downhill side and back up to the winch. Cranking rolls the log up the ramps; the strap carries half the weight, so the winch pulls about a quarter of it'],
  ['Pull','About 225 lb per winch for a 2,000 lb log on a 13° ramp'],
  ['Where',`On ${LH_BUNKS}. Every bunk has the D-rings, so pick the pair that suits the log`],
  ['Sawing','The posts stand in for the log stops. Pull them, as you would the stops, before cutting lower than 10″ above the bunks']
];
const POST_DRAW=()=>R(280,116,6,32,'s-steel')+R(286,127,14,14,'s-part');
const BUNK_DRAW=floor=>R(68,160,8,16,'s-steel2')+R(292,160,8,16,'s-steel2')+R(74,148,222,12,'s-steel')
  +R(70,176,4,floor-176,'s-steel2')+R(294,176,4,floor-176,'s-steel2');
const LOADER_VIEW={name:'Loading: the strap rolls the log up the ramp',h:250,
  draw:()=>{
    let s=LN(0,230,380,230,'s-dim')+BUNK_DRAW(230);
    s+=LN(8,228,74,150,'s-steel',THICK)+C(32,168,20,'s-wood');
    s+=POST_DRAW()+C(292,162,3,'s-part');
    s+=`<path d="M292,162 L48,181 A20,20 0 1 1 32,148 L287,134" fill="none" stroke="var(--hi)" stroke-width="2"/>`;
    return s;
  },
  parts:[['B1',283,120],['B2',293,134],['B3',170,172],['B4',16,215]],
  welds:{35:[[286,130]]}};

// ---- Accessory C: Log Turner ----
function turnerParts(){
  const own=!lhOn('loader');
  return[
    ['C1','Turning chain, 3/8″ grade 70 × 10′, grab hook on one end, slip hook on the other; hooks to the D-ring on the bunk’s near end',2,LH_LB_FT.chain38*10+1],
    ['C2',own?POST_TEXT:'Winch posts: Accessory B’s B1',own?2:0,postLb()],
    ['C3',own&&!trailerWinches()?'Hand winch, 1,500 lb, with strap, bolted to C2':'Hand winches: '+(own?'Accessory A’s two, moved from the masts':'Accessory B’s B2'),own&&!trailerWinches()?2:0,9]
  ];
}
const TURNER_STEEL=()=>lhOn('loader')?[]:POST_STEEL;
const TURNER_PRICES=()=>{
  const own=!lhOn('loader');
  return[
    ['Chain, 3/8″ grade 70 × 10′, with hooks',2,[35,50,80]],
    ['Hand winch, 1,500 lb, with strap',own&&!trailerWinches()?2:0,[30,45,75]],
    ['Steel: post tube, crush sleeves',own?1:0,[8,12,18]]
  ];
};
const TURNER_WELDS=()=>lhOn('loader')?{}:{35:POST_WELD};
const TURNER_ROWS=()=>[
  ['How it works','Hook the chain to the D-ring on the bunk’s near end, lay it up over the log and hook it to the winch strap. Cranking pulls the top of the log toward the winch, so it rolls toward the posts. One pull turns it about a quarter; re-hook for a half turn. Square it to the posts with the mill’s cant hook'],
  ['Before turning','Head fully up, clutch out, gantry pinned with the lock pins, toe boards down'],
  ['Where',`On ${LH_BUNKS}${lhOn('loader')?', the same bunks as the loader':''}`],
  ['Winch posts',lhOn('loader')?'Shared with Accessory B':'Included here because Accessory B is left out']
];
const TURNER_VIEW={name:'Turning: the chain rolls the log toward the posts',h:230,
  draw:()=>{
    let s=LN(0,214,380,214,'s-dim')+BUNK_DRAW(214);
    s+=C(190,126,22,'s-wood')+C(78,164,3,'s-part')+POST_DRAW();
    s+=`<path d="M78,164 L168,124 A22,22 0 0 1 196,105 L287,134" fill="none" stroke="var(--hi)" stroke-width="2.5" stroke-dasharray="5 3"/>`;
    s+=`<path d="M160,96 A36,36 0 0 1 212,90" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M214,84 L216,96 L205,92 Z" fill="var(--ink)"/>`;
    return s;
  },
  get parts(){const own=!lhOn('loader');return[['C1',125,144],[own?'C2':'B1',283,120],[own?'C3':'B2',293,134]]},
  welds:{35:[[286,130]]}};

// ---- Accessory D: Toe Boards ----
function toeParts(){
  return[
    ['D1','Toe board: 3×2×3/16 tube, 30″, rides against the bunk face, top flush with the bunk when down. Two 1″ × 8″ guide pins under it drop into the bunk’s guide sleeves; a 1/4″ push tab sits over the jack nut',2,
      lhTube('rect3x2x316',30)+2*lhTube('round1',8)+lhPlate(12)],
    ['D2','Jack screw: 3/4″-10 grade 5, 12″, with a swivel pad on top and a hex head, threads up through the bunk’s weld nut; turned with a 1-1/8″ socket and ratchet. 6″ of travel. Comes out when not in use',2,1.6]
  ];
}
const TOE_STEEL=()=>[
  ['Toe board','Rect tube 3×2×3/16',2,'30″','5′ piece'],
  ['Guide pin','Round bar 1″',4,'8″','3′ piece'],
  ['Push tab','Plate 1/4″',2,'3″ × 4″','1/4″ plate offcut']];
const TOE_PRICES=()=>[
  ['Steel: tube, round bar, plate',1,[15,25,40]],
  ['Jack screw parts: screw, swivel pad',2,[10,16,26]]
];
const TOE_WELDS=()=>({36:'Guide pins and push tab under the toe board, square to it so it slides freely. Fillet all around'});
const TOE_ROWS=()=>[
  ['Where','Every bunk has the guide sleeves and jack nut, so use the two bunks nearest the log ends, whichever they are'],
  ['How much to raise','Half the taper levels the pith: 24″ butt and 20″ top is 4″ of taper, so 2″. Easier: measure bunk to pith at both ends and crank until they match'],
  ['When','First and third cuts, with a round side down. Lower it before every turn'],
  ['Travel','6″, enough for 12″ of taper']
];
const TOE_VIEW={name:'Toe board raised under the small end',h:220,
  draw:()=>{
    let s=LN(0,206,380,206,'s-dim')+BUNK_DRAW(206);
    s+=R(126,138,6,40,'s-steel2')+R(242,138,6,40,'s-steel2');
    s+=R(123,150,12,22,'s-part')+R(239,150,12,22,'s-part');
    s+=R(110,126,160,12,'s-steel')+R(160,138,10,6,'s-part');
    s+=R(163,144,4,40,'s-steel2')+R(155,164,20,8,'s-part')+R(159,184,12,7,'s-steel');
    s+=C(190,104,22,'s-wood');
    s+=LN(310,148,310,126,'s-dim')+LN(304,126,316,126,'s-dim')+LN(304,148,316,148,'s-dim');
    s+=`<text x="320" y="141" class="s-txt" font-size="11">up to 6″</text>`;
    return s;
  },
  parts:[['D1',230,132],['D2',165,180]],
  welds:{36:[[129,139]]}};

// ---- Rendering shared by C, D and E ----
const LH_NOTE='Every bunk is already built with the D-rings, guide sleeves and jack nut that Accessories B, C and D use, and the track has a gantry lock (see Gantry and track), so each can be added later with no welding on the mill. The loader and turner share winch posts.';
const LH_DEFS=[
  {key:'loader',letter:'B',title:'Log Loader',labels:LOADER,parts:loaderParts,steel:LOADER_STEEL,prices:LOADER_PRICES,welds:LOADER_WELDS,rows:LOADER_ROWS,view:LOADER_VIEW,
    gif:['log-loading.gif','Animation, end view: ramps hooked on, winch posts in, parbuckle strap around the log, log winched up the ramps and across the bunks to the posts.','Ramps and posts in, strap on, log rolled up onto the bunks.']},
  {key:'turner',letter:'C',title:'Log Turner',labels:TURNER,parts:turnerParts,steel:TURNER_STEEL,prices:TURNER_PRICES,welds:TURNER_WELDS,rows:TURNER_ROWS,view:TURNER_VIEW,
    gif:['log-turning.gif','Animation, end view: chain from the near D-ring over the log to the winch; cranking rolls the log a quarter turn so its flat face is against the posts.','Chain over the log, a quarter turn to the posts.']},
  {key:'toe',letter:'D',title:'Toe Boards',labels:TOEBOARD,parts:toeParts,steel:TOE_STEEL,prices:TOE_PRICES,welds:TOE_WELDS,rows:TOE_ROWS,view:TOE_VIEW}
];

function lhCost(d,tier){
  const ix=TIER_IX[tier];
  return d.prices().filter(p=>p[1]).map(([n,q,p])=>({n,q,each:p[ix],tot:q*p[ix]}));
}
const lhSum=(d,tier)=>lhCost(d,tier).reduce((s,l)=>s+l.tot,0);
const lhGif=([src,alt,cap])=>`<figure style="margin:14px 0 0"><img src="${src}" width="640" height="360" loading="lazy" style="display:block;width:100%;max-width:640px;height:auto;border:1px solid #ccc;border-radius:6px;background:#faf9f6" alt="${alt}">
    <figcaption class="note">${cap} End view down the track; it loops. <a href="animations.html">All animations</a></figcaption></figure>`;

// Total for every log handling accessory that is switched on, for the page header.
function logHandlingTotal(tier){
  return LH_DEFS.reduce((s,d)=>s+(lhOn(d.key)?lhSum(d,tier):0),0);
}

function lhBlock(d,tier){
  const on=lhOn(d.key),parts=d.parts().filter(p=>p[2]);
  const kit=parts.reduce((s,p)=>s+p[2]*p[3],0),lines=lhCost(d,tier);
  const range=['budget','premium'].map(t=>lhSum(d,t)),steel=d.steel(),welds=Object.entries(d.welds());
  const view={...d.view,welds:Object.fromEntries(Object.entries(d.view.welds).filter(([w])=>d.welds()[w]))};
  const row=(k,x)=>`<dt>${k}</dt><dd>${x}</dd>`;
  return`
  <h3 style="margin-top:28px">Accessory ${d.letter}: ${d.title}</h3>
  <div class="field full"><label for="${d.key}Sel">Build it</label><div class="in"><select id="${d.key}Sel">${
    Object.entries(d.labels).map(([k,n])=>`<option value="${k}"${k===(S[d.key]||'yes')?' selected':''}>${n}</option>`).join('')}</select></div></div>
  <div class="big">
    <div><b>${on?usd(lhSum(d,tier)):'$0'}</b><span>accessory cost, ${tier} prices</span></div>
    <div><b>${Math.round(kit)} lb</b><span>whole kit</span></div>
  </div>
  <p class="note">${d.note||LH_NOTE}</p>
  <dl>${d.rows().map(([k,x])=>row(k,x)).join('')}</dl>
  ${d.gif?lhGif(d.gif):''}
  ${accFigure(view,true)}
  <h4 style="margin-top:14px">Parts</h4>
  <div class="tablebox"><table class="ktab"><thead><tr><th>No.</th><th>Part</th><th class="n">Qty</th><th class="n">Each</th></tr></thead><tbody>${
    d.parts().map(([n,t,q,w])=>`<tr><td>${n}</td><td>${t}</td><td class="n">${q}</td><td class="n">${q?w.toFixed(1)+' lb':'—'}</td></tr>`).join('')}</tbody></table></div>
  ${welds.length?`<table class="ktab"><thead><tr><th>Weld</th><th>Joint and weld type</th></tr></thead><tbody>${
    welds.map(([w,t])=>`<tr><td><span class="wtag">W${w}</span></td><td>${t}</td></tr>`).join('')}</tbody></table>`:''}
  ${steel.length?`<h4 style="margin-top:14px">Steel</h4>
  <div class="tablebox"><table><thead><tr><th>Part</th><th>Profile</th><th class="n">Qty</th><th class="n">Size</th><th>From</th></tr></thead><tbody>${
    steel.map(([p,pr,q,s,f])=>`<tr><td>${p}</td><td>${pr}</td><td class="n">${q}</td><td class="n">${s}</td><td>${f}</td></tr>`).join('')}</tbody></table></div>`:''}
  <h4 style="margin-top:14px">Cost</h4>
  <div class="tablebox"><table><thead><tr><th>Item</th><th class="n">Qty</th><th class="n">Each</th><th class="n">Total</th></tr></thead><tbody>${
    lines.map(l=>`<tr><td>${l.n}</td><td class="n">${l.q}</td><td class="n">${usd(l.each)}</td><td class="n">${usd(l.tot)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="3">Accessory ${d.letter}, ${usd(range[0])}–${usd(range[1])} across price lists. All prices are estimates</td><td class="n">${usd(lhSum(d,tier))}</td></tr></tfoot></table></div>`;
}

function logHandlingHTML(tier){
  return LH_DEFS.map(d=>lhBlock(d,tier)).join('');
}

function wireLogHandling(){
  LH_DEFS.forEach(d=>{const s=document.getElementById(d.key+'Sel');if(s)s.onchange=e=>{S[d.key]=e.target.value;update()}});
}
