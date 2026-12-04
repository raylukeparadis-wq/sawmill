// Accessories: their own section of the page, with drawings, parts, steel and
// cost. Accessory costs are kept out of the mill cost estimate.
// Uses R, C, LN, THICK, ipbStack (ipb.js), sectionWeights (sections.js),
// costLines, usd, PRICE_SOURCES, TIER_IX (prices.js).

const LB_FT={tube2x2x18:3.05,tube15x15x18:2.27,tube2x2x316:4.32,tube3x3x316:6.87,pipe1:1.68,round58:1.04};
const PLATE_LB_FT2={'1/4':10.2,'14ga':3.13};

// Accessory E: Track Section Mover, portable version.
// [no, name, qty, lb each]. Weights are worked out from the steel below.
function moverParts(){
  const plate=(t,a)=>PLATE_LB_FT2[t]*a/144,tube=(k,inch)=>LB_FT[k]*inch/12;
  const axle=plate('1/4',30)+tube('tube3x3x316',8)+tube('tube2x2x18',38)+2*tube('round58',4);
  const disc=plate('1/4',Math.PI*16);
  return[
    ['E1','Rear axle: mount plate with two welded 1/2″ nuts, 3″ riser, 38″ axle bar, two 5/8″ stub axles',1,axle],
    ['E2','Steering axle: as A1, plus an 8″ turntable on a 3/4″ kingpin and hinge ears for the tongue',1,axle+2*disc+2*plate('1/4',6)+0.6],
    ['E3','Tongue in two 27″ halves joined by a 6″ sleeve and hitch pin, with an 18″ T-grip',1,tube('tube15x15x18',54)+tube('tube2x2x316',6)+tube('pipe1',18)],
    ['E4','Steadying handle: clamp plate, 18″ grip, two square U-bolts for 3″ tube, star knobs',1,plate('1/4',24)+tube('pipe1',18)+1],
    ['E5','Ratchet strap, 1″ × 20′, 1,500 lb',2,2],
    ['E6','T-handle bolt, 1/2″-13 × 2-3/4″ grade 5, with washer: threads into the welded nuts by hand',4,0.25],
    ['E7','Tray, 14 ga sheet 12″ × 36″ with 1″ lips, pins across the steering axle bar',1,plate('14ga',12*36)+0.8],
    ['E8','Pin set: 4 lynch pins (wheels), 3 hitch pins (sleeve, tray), clevis pin and clip (hinge)',1,1],
    ['E9','Wheel, 10″ pneumatic, 4.10/3.50-4, 5/8″ ball bearing, on a lynch pin',4,5.5]
  ];
}

// [part, profile, qty, length or size, where it comes from]
const MOVER_STEEL=[
  ['Axle bar','Square tube 2×2×1/8',2,'38″','8′ piece'],
  ['Riser','Square tube 3×3×3/16',2,'8″','Offcut of track stick 7'],
  ['Tongue half','Square tube 1½×1½×1/8',2,'27″','6′ piece'],
  ['Tongue sleeve','Square tube 2×2×3/16',1,'6″','Offcut of the log stop stick'],
  ['Mount plate','Plate 1/4″',2,'3″ × 10″','12″ × 24″ plate'],
  ['Turntable disc','Plate 1/4″',2,'8″ round','12″ × 24″ plate'],
  ['Hinge ear','Plate 1/4″',2,'2″ × 3″','12″ × 24″ plate'],
  ['Clamp plate','Plate 1/4″',1,'4″ × 6″','12″ × 24″ plate'],
  ['Tray','Sheet 14 ga',1,'12″ × 36″','12″ × 36″ sheet'],
  ['Grip','Pipe 1″ sch 40',2,'18″','4′ piece'],
  ['Stub axle','Cold-rolled round 5/8″',4,'4″','2′ piece']
];

// [group, item, qty, [budget, typical, premium] each, sources per tier]
const MOVER_PRICES=[
  ['Wheels','10″ pneumatic wheels, 5/8″ ball bearing',4,[13,32.5,50.79],[null,'s38','s39']],
  ['Steel','Tubes, plate, sheet, pipe and round bar',1,[45,70,100]],
  ['Hardware','Kingpin, thrust washer, spacers and nuts',1,[15,25,40]],
  ['Hardware','T-handle bolts, 1/2″-13 grade 5',4,[4,6,9]],
  ['Hardware','Pin set: lynch, hitch and clevis pins',1,[10,16,25]],
  ['Hardware','Square U-bolts and star knobs',1,[10,15,24]],
  ['Hardware','Ratchet straps, 1″ × 20′',2,[8,14,25]]
];

const MOVER_WELDS={
  22:'Mount plate to riser, riser to axle bar; 1/2″ nuts welded under the plate first',
  23:'Stub axles into the axle bar ends; hinge ears to the steering axle bar',
  24:'Turntable discs, one to the steering riser and one to the steering axle bar',
  25:'T-grip to the front tongue half; sleeve to the rear tongue half; grip pipe to the clamp plate'
};

const MOVER_VIEWS={
  use:{name:'In use: a section on edge on the two axles',h:250,
    draw:()=>{
      let s=R(85,35.3,5.4,188.2,'s-steel2')+R(147.2,35.3,5.4,188.2,'s-steel2');
      s+=LN(90.4,42.4,147.2,216.4,'s-steel',THICK);
      s+=R(85,38.8,129.6,3.6,'s-steel')+R(85,216.4,129.6,3.6,'s-steel');
      s+=LN(10,238,345,238,'s-dim');
      s+=LN(96,42.4,96,220,'s-dim','stroke-dasharray="4 3"')+LN(204,42.4,204,220,'s-dim','stroke-dasharray="4 3"');
      s+=R(85,220,14.4,5.4,'s-part')+R(200.2,220,14.4,5.4,'s-part');
      s+=C(92.2,229,9,'s-part')+C(207.4,229,9,'s-part');
      s+=LN(207.4,229,288,175,'s-steel',THICK)+LN(243.7,204.7,251.7,199.3,'s-steel','style="stroke:var(--steel);stroke-width:7"')+C(288,175,4,'s-part');
      s+=LN(82,173,49.6,173,'s-steel',THICK)+R(82,166,11.4,14,'s-part');
      return s;
    },
    parts:[['E1',92,225],['E2',207,225],['E3',262,193],['E4',60,173],['E5',204,120],['E6',212,218],['E9',92,236]],
    welds:{22:[[92,221]],23:[[207,229]],24:[[207,220]],25:[[288,175],[248,202]]}},
  cart:{name:'Packed: the steering axle rolls the whole kit',h:150,
    draw:()=>{
      let s=LN(20,135,240,135,'s-dim');
      s+=LN(86,120,218.6,27,'s-steel',THICK)+LN(145.7,78.2,159,68.9,'s-steel','style="stroke:var(--steel);stroke-width:7"');
      s+=C(218.6,27,4,'s-part')+C(80,120,15,'s-part');
      s+=R(77,117,6,6,'s-steel')+R(62,110,36,3,'s-steel')+R(62,104,2,6,'s-steel')+R(96,104,2,6,'s-steel');
      s+=R(65,98,30,12,'s-part','rx="3"')+R(65,86,30,12,'s-part','rx="3"')+R(77,80,6,6,'s-steel');
      s+=LN(284,40,316,40,'s-steel',THICK)+LN(300,40,300,86,'s-steel','style="stroke:var(--steel);stroke-width:2.5"');
      s+=R(282,58,36,10,'s-steel2')+R(282,68,36,5,'s-steel')+R(292,73,16,7,'s-part');
      return s;
    },
    parts:[['E2',80,124],['E7',96,111],['E1',80,82],['E9',72,92],['E3',176,57],['E6',300,46]],
    welds:{}}
};

function accFigure(V,show){
  const items=[];
  V.parts.forEach(([n,x,y])=>items.push({kind:'p',label:n,tx:x,ty:y}));
  if(show)Object.entries(V.welds).forEach(([w,pts])=>items.push({kind:'w',label:'W'+w,tx:pts[0][0],ty:pts[0][1]}));
  const left=items.filter(i=>i.tx<190),right=items.filter(i=>i.tx>=190);
  ipbStack(left,V.h);ipbStack(right,V.h);left.forEach(i=>i.x=14);right.forEach(i=>i.x=366);
  let lead='',ball='',dots='';
  items.forEach(i=>{
    lead+=LN(i.x<190?i.x+10:i.x-10,i.y,i.tx,i.ty,'s-lead');
    ball+=i.kind==='p'?C(i.x,i.y,9,'s-ball')+`<text x="${i.x}" y="${i.y}" class="s-btxt" text-anchor="middle" dominant-baseline="central">${i.label}</text>`
      :R(i.x-11,i.y-7,22,14,'s-wball','rx="7"')+`<text x="${i.x}" y="${i.y}" class="s-btxt s-wtxt" text-anchor="middle" dominant-baseline="central">${i.label}</text>`;
  });
  if(show)Object.values(V.welds).forEach(pts=>pts.forEach(([x,y])=>dots+=C(x,y,3.2,'s-weld')));
  return`<h4 style="margin-top:14px">${V.name}</h4><svg viewBox="0 0 380 ${V.h}" role="img" aria-label="${V.name}" style="width:100%;height:auto;border:1px solid var(--line);border-radius:6px">${V.draw()+lead+dots+ball}</svg>`;
}

function moverCost(tier){
  const ix=TIER_IX[tier];
  return MOVER_PRICES.map(([g,n,q,p,src])=>({g,n,q,each:p[ix],tot:q*p[ix],src:src?src[ix]:null}));
}

function renderAccessories(v,r){
  const box=document.getElementById('accessories');if(!box)return;
  const tier=S.priceList||'typical',on=S.mover!=='no';
  const parts=moverParts(),kit=parts.reduce((s,p)=>s+p[2]*p[3],0);
  const steer=parts[1][3]+2*parts[8][3];
  const lines=moverCost(tier),acc=lines.reduce((s,l)=>s+l.tot,0);
  const range=['budget','premium'].map(t=>moverCost(t).reduce((s,l)=>s+l.tot,0));
  const mill=costLines(v,r,tier).reduce((s,l)=>s+l.q*l.each,0);
  const wt=sectionWeights(v,r),frame=wt.frame,lb=x=>Math.round(x)+' lb';
  const used=[...new Set(lines.map(l=>l.src).filter(Boolean))];
  const row=(k,x)=>`<dt>${k}</dt><dd>${x}</dd>`;
  const moverHTML=`
  <h3 style="margin-top:22px">Accessory E: Track Section Mover</h3>
  <div class="field full"><label for="moverSel">Build it</label><div class="in"><select id="moverSel">${
    Object.entries(MOVER).map(([k,n])=>`<option value="${k}"${k===S.mover?' selected':''}>${n}</option>`).join('')}</select></div></div>
  <div class="big">
    <div><b>${on?usd(acc):'$0'}</b><span>accessory cost, ${tier} prices</span></div>
    <div><b>${lb(kit)}</b><span>whole kit</span></div>
    <div><b>${lb(steer)}</b><span>heaviest piece: steering axle with wheels</span></div>
    <div><b>3′ 6″</b><span>width through a gate</span></div>
  </div>
  <dl>
    ${row('Moves','One section on edge, or two back to back with a pair mount plate')}
    ${row('Height on edge',L(r.gauge+150+229))}
    ${row('Wheel loads, one section',`rear about ${lb(frame*0.68/2)} each, front about ${lb(frame*0.32/2)} each`)}
    ${row('Setup','No tools: T-handle bolts, lynch pins, hitch pins and star knobs')}
    ${row('Packed','Tray on the steering axle carries A1, A4, A5, E8 and the rear wheels; the tongue is the handle')}
  </dl>
  ${accFigure(MOVER_VIEWS.use,true)}
  ${accFigure(MOVER_VIEWS.cart,false)}
  <h4 style="margin-top:14px">Parts</h4>
  <div class="tablebox"><table class="ktab"><thead><tr><th>No.</th><th>Part</th><th class="n">Qty</th><th class="n">Each</th></tr></thead><tbody>${
    parts.map(([n,d,q,w])=>`<tr><td>${n}</td><td>${d}</td><td class="n">${q}</td><td class="n">${w.toFixed(1)} lb</td></tr>`).join('')}</tbody></table></div>
  <table class="ktab"><thead><tr><th>Weld</th><th>Joint and weld type</th></tr></thead><tbody>${
    Object.entries(MOVER_WELDS).map(([w,t])=>`<tr><td><span class="wtag">W${w}</span></td><td>${t}</td></tr>`).join('')}</tbody></table>
  <h4 style="margin-top:14px">Steel</h4>
  <div class="tablebox"><table><thead><tr><th>Part</th><th>Profile</th><th class="n">Qty</th><th class="n">Size</th><th>From</th></tr></thead><tbody>${
    MOVER_STEEL.map(([p,pr,q,s,f])=>`<tr><td>${p}</td><td>${pr}</td><td class="n">${q}</td><td class="n">${s}</td><td>${f}</td></tr>`).join('')}</tbody></table></div>
  <h4 style="margin-top:14px">Cost</h4>
  <div class="tablebox"><table><thead><tr><th>Item</th><th class="n">Qty</th><th class="n">Each</th><th class="n">Total</th></tr></thead><tbody>${
    lines.map(l=>`<tr><td>${l.n}${l.src?` <sup>${used.indexOf(l.src)+1}</sup>`:''}</td><td class="n">${l.q}</td><td class="n">${usd(l.each)}</td><td class="n">${usd(l.tot)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="3">Accessory E, ${usd(range[0])}–${usd(range[1])} across price lists</td><td class="n">${usd(acc)}</td></tr>
    <tr><td colspan="3">Mill plus Accessory E</td><td class="n">${usd(mill+(on?acc:0))}</td></tr></tfoot></table></div>
  <ol class="note srcs">${used.map(s=>`<li><a href="${PRICE_SOURCES[s][1]}" target="_blank" rel="noopener">${PRICE_SOURCES[s][0]}</a></li>`).join('')}</ol>`;
  box.innerHTML='<h2>Accessories</h2>';
  box.insertAdjacentHTML('beforeend',trailerHTML(v,r,{mill,accMover:on?acc:0}));
  wireTrailer();
  box.insertAdjacentHTML('beforeend',logHandlingHTML(tier));
  wireLogHandling();
  box.insertAdjacentHTML('beforeend',moverHTML);
  document.getElementById('moverSel').onchange=e=>{S.mover=e.target.value;update()};
  box.insertAdjacentHTML('beforeend',offloadHTML(tier));
  wireOffload();
  // Page header: sawmill + accessories = total.
  const accAll=(on?acc:0)+trailerTotal(v,r,tier)+logHandlingTotal(tier)+offloadTotal(tier),hdr=document.getElementById('hdrTotal');
  if(hdr)hdr.innerHTML=`<span>Sawmill ${usd(mill)} + Accessories ${usd(accAll)}</span><b>= ${usd(mill+accAll)}</b><span>total build cost, ${tier} prices</span>`;
}
