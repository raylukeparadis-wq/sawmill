// Accessory A: Sawmill Hauler Trailer. A single-axle trailer whose bed is one
// track section turned crosswise. The other two sections hinge to the ends of
// the bed rails and fold up for the road. The tongue pulls out of a receiver and
// becomes a log ramp, rolled on Accessory E's rear axle.
// Uses L, S, SEC_LEN, TIE_W, SOCKET_LEN, FOOT_H, BUNK_ABOVE_RAIL, railHeight,
// legLen, sectionWeights, steelKgm, FIXED_STEEL, steelKg, TIER_IX, STEEL_PER_LB,
// PRICE_SOURCES, usd and accFigure. Drawings are in trailer-draw.js.

const TRAILER={yes:'Include Accessory A, Sawmill Hauler Trailer',no:'Leave out'};
const WHEELS_AT_MILL={off:'Taken off: trailer lowered onto its frame legs',on:'Left on: full-length frame legs take the load'};
const wheelsOff=()=>S.wheels!=='on';
const IN=25.4;

// Fixed trailer geometry, mm.
const TR={
  legalHalf:51*IN,        // half of the 102″ legal width
  frameTop:24.2*IN,       // top of the trailer frame, torsion axle on 15″ tires
  frameW:72*IN,           // frame width between the fenders
  tongueOut:9*12*IN,      // ball to bed front
  tongueLen:13*12*IN,     // tongue beam, 4′ of it in the receiver
  receiver:48*IN,
  tireIn:38.5*IN,         // tire inner face from the centerline, clear of the end ties
  tireW:8.8*IN,
  tireDia:28.3*IN,
  axleToCrib:7.65*IN,     // axle center height with the wheels off and the frame on its legs: hub radius plus 1″ of clearance
  rampLen:120*IN,         // log ramp (A15)
  mainRailH:6*IN,         // main rail depth; frame leg sockets hang under it
  fenderTop:30.2*IN,
  bladeMin:0.75*IN,       // lowest blade underside above the bunks (lift minimum and stop)
  tongueTarget:12.5,      // % of the load on the tongue that the axle is placed for
  hardware:150,           // lb of jacks, chains and battery near the tongue
  box:140                 // lb, job box with the accessory kit, on the frame front
};

const TR_LB_FT={rail62:12.02,beam46:15.42,sleeve57:19.82,c6:8.2,c3:4.1,sq3:6.87,sq25:5.59};
const TR_PLATE={'3/8':15.31,'3/16':7.66};   // lb per square foot

// All the numbers that follow from the mill design.
function trailerGeom(v,r){
  const {rail,wear}=railHeight();
  const foldOut=TIE_W+SOCKET_LEN;                    // ties and leg sockets end up outside the hinge
  const hingeX=TR.legalHalf-foldOut;
  const bedRail=2*hingeX;
  const railTop=TR.frameTop+TIE_W+rail;              // top of the structural rail
  const ride=railTop+wear;                           // running surface
  const bunk=ride+BUNK_ABOVE_RAIL;
  const foldIn=rail+wear+BUNK_ABOVE_RAIL+25;         // rails and bunks end up inside the hinge
  const room=2*(hingeX-foldIn)-50;                   // for the gantry, between the folded sections
  const bedLen=r.gauge+150;                          // tie length, along the trailer
  const legT=TR.frameTop-FOOT_H+SOCKET_LEN;          // extension tie bottoms level with the frame top
  const trackT=bedRail+2*SEC_LEN;
  const fenderClr=bunk+TR.bladeMin-TR.fenderTop;
  // At the mill: with the wheels off the whole trailer sits lower.
  const drop=wheelsOff()?TR.tireDia/2-TR.axleToCrib:0;
  const rideSaw=ride-drop,bunkSaw=bunk-drop,legMill=legT-drop;
  const frameLeg=TR.frameTop-TR.mainRailH-drop-FOOT_H+SOCKET_LEN;   // holds the frame at sawing height
  const rampDeg=Math.asin(Math.min(bunkSaw/TR.rampLen,1))*180/Math.PI;
  const bedCenter=TR.tongueOut+bedLen/2,axle=bedCenter;
  return{rail,wear,foldOut,hingeX,bedRail,railTop,ride,bunk,foldIn,room,bedLen,legT,trackT,fenderClr,bedCenter,axle,
    drop,rideSaw,bunkSaw,legMill,rampDeg,frameLeg,
    overall:TR.tongueOut+bedLen,tireOut:TR.tireIn+TR.tireW};
}

// Trailer steel: [part, profile, qty, length mm, lb/ft].
function trailerSteel(g){
  const nX=Math.max(3,Math.ceil(g.bedLen/(17*IN))-1);
  return[
    ['Main rail','Rect tube 6×2×1/4',2,g.bedLen,TR_LB_FT.rail62],
    ['Front and rear crossmember','Channel C6×8.2',2,68*IN,TR_LB_FT.c6],
    ['Crossmember','Channel C3×4.1',nX,68*IN,TR_LB_FT.c3],
    ['Tongue beam','Rect tube 4×6×1/4',1,TR.tongueLen,TR_LB_FT.beam46],
    ['Receiver sleeve','Rect tube 5×7×1/4',1,TR.receiver,TR_LB_FT.sleeve57],
    ['Frame leg socket','Square tube 3½×3½×3/16',4,SOCKET_LEN,8.45],
    ['Frame leg',steelName(tieKey()),4,g.frameLeg,steelKgm(tieKey())*0.672],
    ['Winch mast socket','Square tube 3×3×3/16',4,8*IN,TR_LB_FT.sq3],
    ['Winch mast','Square tube 2½×2½×3/16',4,72*IN,TR_LB_FT.sq25],
    ['Log ramp','Square tube 3×3×3/16',1,120*IN,TR_LB_FT.sq3]
  ];
}

// Plasma-cut plate: [part, thickness, qty, width in, length in].
const TRAILER_PLATE=[
  ['Hinge plate, drilled to the fishplate holes','3/8',8,4,10],
  ['Bed section mount pad','3/8',6,4,4],
  ['Gantry lock-pin plate','3/8',4,3,4],
  ['Ramp lug','3/8',2,4,6],
  ['Tongue axle saddle plate (Accessory E)','3/8',2,6,8],
  ['Hand-winch mount plate','3/8',2,5,6],
  ['Road latch tab','3/8',2,2,4],
  ['Jack mount plate','3/8',4,6,6],
  ['Frame gusset','3/16',20,4,4],
  ['Light bar with plate bracket','3/16',1,4,72]
];

function trailerSteelLb(g){
  const tube=trailerSteel(g).reduce((s,[, ,q,len,lbft])=>s+q*len/304.8*lbft,0);
  const plate=TRAILER_PLATE.reduce((s,[,t,q,w,l])=>s+q*w*l/144*TR_PLATE[t],0);
  return{tube,plate,total:tube+plate};
}

// [no, part, qty, lb each]
function trailerParts(g){
  const st=trailerSteel(g),lb=n=>{const p=st.find(x=>x[0]===n);return p[3]*p[2]/304.8*p[4]};
  const frame=st.slice(0,3).reduce((s,p)=>s+p[2]*p[3]/304.8*p[4],0)+20*16/144*TR_PLATE['3/16']+6*16/144*TR_PLATE['3/8'];
  return[
    ['A1','Frame: two main rails, two @@B6 and the @@B3 crossmembers, mount pads and gussets',1,frame],
    ['A2',`Tongue: 4×6 beam, 13′, with a 2-5/16″ straight-tongue coupler and a 2,000 lb swivel jack`,1,lb('Tongue beam')+35],
    ['A3','Receiver: 5×7 sleeve, 4′, wear pads, two 1″ grade 8 pins and two 5/8″ jam bolts',1,lb('Receiver sleeve')+6],
    ['A4',`Axle: 5,200 lb torsion, 12″ electric brakes, arm angle set for a ${L(TR.frameTop)} frame top`,1,190],
    ['A5','Wheel and tire: 15″ aluminum, ST225/75R15 Load Range D (2,540 lb each), 6 on 5½″',2,43],
    ['A6',`Fender: aluminum or poly, low, flat top at ${L(TR.fenderTop)} or less`,2,6],
    ['A7','Side-wind jack: 5,000 lb, weld-on square tube, 15″ travel, foot pad',4,22],
    ['A8','Winch mast, in a 3″ socket on a bed rail just inside each folded section; a 1/2″ hitch pin and clip through socket and mast keeps it from bouncing out, and a 1/2″ set bolt with a jam nut in the socket side stops it rattling on the road',4,lb('Winch mast')/4+lb('Winch mast socket')/4+0.5],
    ['A9','Hand winch: 1,500 lb, with strap, on a mast; its bolts pass through crush sleeves (1/2″ pipe welded across the mast) so they can\'t squeeze the walls in. Accessory B\'s winch posts use the same bolt spacing, so the winches move between them with the same bolts',2,9.5],
    ['A17','Job box: 48″ steel, with lock, bolted to two 3/8″ pads welded to the frame front beside the receiver, clear of the tongue. Carries the accessory kit: winch posts, straps, chains, toe board jack screws, lock and hitch pins',1,95],
    ['A10','Hinge set: two plates, a 1″ hinge pin and a tapered alignment pin',4,2*40/144*TR_PLATE['3/8']+1.5],
    ['A11','Gantry lock: two plates on a bed rail and a 3/4″ pin',2,2*12/144*TR_PLATE['3/8']+0.6],
    ['A12','Ramp lug on the outside of a bed rail (notched on the chain rail)',2,24/144*TR_PLATE['3/8']],
    ['A13','Light bar: LED stop, turn and tail lights, plate light, 7-way wiring',1,14],
    ['A14','Tongue axle saddle: clamps on the tongue, takes Accessory E part E1',1,2*48/144*TR_PLATE['3/8']+1],
    ['A15','Log ramp: 3×3 tube, 10′, with a hook plate; rides on frame hooks',1,lb('Log ramp')+2],
    ['A16',`Frame leg: ${L(g.frameLeg)}, pins into a socket under each main rail corner, with a leveling foot; rides on the frame for the road`,4,lb('Frame leg')/4+lb('Frame leg socket')/4+1.2]
  ];
}

// [item, qty, [budget, typical, premium] each, sources per tier]
const TRAILER_PRICES=[
  ['Torsion axle, 5,200 lb, with electric brakes',1,[850,1100,1400]],
  ['Aluminum 15″ wheel with ST225/75R15 Load Range D tire',2,[190,250,340]],
  ['Fenders, aluminum or poly, low single-axle, pair',1,[110,170,250]],
  ['Coupler, 2-5/16″ straight tongue, 7,000 lb',1,[45,75,120]],
  ['Tongue jack, 2,000 lb swivel with caster',1,[45,70,110]],
  ['Side-wind jack, 5,000 lb, weld-on square tube',4,[90.93,101.99,121.49],['s42','s43','s44']],
  ['Pins: tongue, gantry lock, hinge, alignment and latch',1,[60,100,160]],
  ['Hand winch, 1,500 lb, with strap',2,[30,45,75]],
  ['Hitch pin, 1/2″ × 3½″, with clip, for a winch mast',4,[3,5,9]],
  ['Set bolt, 1/2″-13 × 1½″, with jam nut and weld nut, for a winch mast socket',4,[2,3,5]],
  ['Job box, 48″ steel, with lock and mounting bolts',1,[110,170,280]],
  ['Ratchet straps and tie-downs',1,[20,35,60]],
  ['Safety chains, breakaway kit, 7-way plug and cable',1,[110,160,230]],
  ['LED trailer light kit with plate light',1,[35,55,90]],
  ['Bolts, wire, conduit and paint',1,[120,180,260]],
  ['Leveling feet and hitch pins for the frame legs',4,[8,12,20]],
  ['Hub covers (wheels off at the mill)',()=>wheelsOff()?1:0,[10,20,35]]
];
PRICE_SOURCES.s42=['CURT 28359 side-wind weld-on square jack, 5,000 lb, $90.93 (Del City)','https://www.delcity.net/store/curt/p_945240.h_945322'];
PRICE_SOURCES.s43=['Pro Series 1401420303 side-wind weld-on jack, 5,000 lb, $101.99 (Zoro)','https://www.zoro.com/pro-series-pro-series-1401420303-weld-on-jack-sidewind-5-000-lbs-22-x-9-x-6-in-1401420303/i/G803986751'];
PRICE_SOURCES.s44=['CURT 5,000 lb direct-weld side-wind square jack, $121.49 (Tractor Supply)','https://www.tractorsupply.com/tsc/product/curt-direct-weld-square-jack-with-side-handle-(5-000-lb-15-in-travel)-28359-2003052'];

const TRAILER_WELDS={
  26:'Main rails to the @@B6 and @@B3 crossmembers, gusseted; mount pads on top',
  27:'Receiver sleeve to the front crossmember and the axle crossmember, on the centerline',
  28:'Coupler to the tongue nose; jack mount to the tongue side',
  29:'Torsion axle brackets to the main rails, at the axle position given above',
  30:'Side-wind jack mounts and frame leg sockets at the four frame corners',
  31:'Winch mast sockets, gantry lock plates and ramp lugs to the bed rails. Before welding, drill a 17/32″ hole across each mast socket 4″ up, and a matching hole 4″ above the foot of each mast. Drill a second 17/32″ hole in one side of each socket 6″ up and weld a 1/2″-13 nut over it for the set bolt. Weld two crush sleeves across each winch mast at the winch bolt holes',
  32:'Light bar to the rear crossmember; ramp storage hooks to the frame side'
};

function trailerCost(g,tier){
  const t=TIER_IX[tier],lb=trailerSteelLb(g).total*1.1;
  const lines=[{n:`Steel and plate, about ${Math.round(lb).toLocaleString()} lb with offcuts`,q:1,each:lb*STEEL_PER_LB[t],src:null}];
  TRAILER_PRICES.forEach(([n,q,p,src])=>{q=typeof q==='function'?q():q;if(q)lines.push({n,q,each:p[t],src:src?src[t]:null})});
  // Changes to mill parts: longer bed rails, third bed tie, longer far-end legs, extra chain.
  const mods=lb2=>lb2*1.1*STEEL_PER_LB[t];
  lines.push({n:'Mill part changes: longer bed rails, third bed tie, longer legs, extra chain',q:1,each:mods(50)+(S.feed==='chain'?[2,5,12][t]*2:0),src:null});
  lines.forEach(l=>l.tot=l.q*l.each);
  return lines;
}

// Tongue weight for a gantry weight, with everything else at its real position.
function tonguePct(g,wt,gantryLb){
  const ft=304.8,items=[
    [wt.trailer,g.bedCenter-30*IN],[wt.bed,g.bedCenter],[2*wt.section,g.bedCenter],
    [4*wt.leg,g.bedCenter],[gantryLb,g.bedCenter],[TR.hardware,5*ft],[TR.box,8.5*ft]
  ];
  const W=items.reduce((s,[w])=>s+w,0),T=items.reduce((s,[w,x])=>s+w*(g.axle-x)/g.axle,0);
  return{W,T,pct:T/W*100,axleLoad:W-T};
}

// Slide the axle back from the bed center so the tongue carries close to the
// target share for this gantry and for 1,000-2,500 lb gantries. The tires must stay between the two bed rails.
function placeAxle(g,r,wt){
  const max=r.gauge/2-TR.tireDia/2-2*IN;
  let best=0,err=1e9;
  for(let d=0;d<=max;d+=6.35){
    g.axle=g.bedCenter+d;
    const e=Math.max(...[wt.gantry,1000,1500,2000,2500].map(G=>Math.abs(tonguePct(g,wt,G).pct-TR.tongueTarget)));
    if(e<err){err=e;best=d}
  }
  g.axleBehind=best;g.axle=g.bedCenter+best;
  return g;
}

function trailerWeights(v,r,g){
  const sw=sectionWeights(v,r),lb=kg=>kg*2.2046;
  const bed=sw.frame+lb(2*(g.bedRail-SEC_LEN)/1000*steelKgm('rail'))+lb((r.gauge+150)/1000*steelKgm(tieKey()))
    -lb(2*SOCKET_LEN/1000*FIXED_STEEL.socket[1]);
  const leg=sw.leg*g.legMill/legLen(v);
  const trailer=trailerParts(g).reduce((s,p)=>s+p[2]*p[3],0);
  const gantry=lb(steelKg(v,r).gantry)+300;          // steel plus engine, wheels, blade and drive
  return{section:sw.frame,bed,leg,trailer,gantry,bunk:sw.bunk};
}

// Changes to the mill's own parts: [part, use, change].
function millChanges(v,r,g,wt){
  const lb=x=>Math.round(x)+' lb',sec=+S.sections;
  const rows=[
    ['Track section 1','Trailer bed, crosswise',
      `Build it special: rails ${L(g.bedRail)} instead of ${L(SEC_LEN)}, with three ties 36″ apart centered on them (start, middle and end), no leg sockets. Drill both rail ends to the fishplate pattern for the hinges. Weld on the gantry lock plates, winch mast sockets and ramp lugs. About ${lb(wt.bed)}.`],
    ['Track sections 2 and 3','Folding extensions',
      `No welding. Mount each with its start tie outward, so the leg sockets are at the far end. Hinge sets (A10) bolt through the fishplate holes at the free rail ends. Pull the bunks and the drop-in log stops before folding.`],
    ['Bunks','Ride in the truck bed',
      `${r.sp.bunks} bunks, about ${lb(r.sp.bunks*wt.bunk)}, stacked flat on two 2×4s and strapped down. Pin them in once the sections are down and level; pull them before folding.`],
    ['Legs','Far ends of the extensions only',
      `4 legs, ${L(g.legMill)} each, so the extension rails line up with the trailer's at ${L(g.rideSaw)}${g.drop?`. They're sized for sawing with the wheels off; to saw with the wheels on, add a ${L(g.drop)} bolt-on foot extension`:''}. The design's legs are ${L(legLen(v))}${Math.abs(S.v.bedH-g.bunkSaw)>12?`; or set Bunk height to ${L(g.bunkSaw)} and every part of the design follows the trailer`:''}.`],
    ['Loose end tie','Not used with the trailer','Both track ends are extension start ties. Keep it for running the track without the trailer.'],
    ['Fishplates','Not used at the hinged joints','Keep them for adding sections later.'],
    ['Gantry','Rides on the bed',
      `Weld a 3/4″ lock-pin lug to the wheel carriage on each side. Its ${L(v.gantryD)} depth has ${L(g.room)} between the folded sections.`],
    ['Ties and legs','Lighter wall',`${steelName(tieKey())}. Bunks, rails and the gantry keep their heavier profiles.`],
    ['Head plates','Lightening holes','Plasma-cut round holes in the 1/4″ bearing and bracket plates, at least 1″ from bolt holes and edges: about 10 lb.'],
    ['Accessory E','Rolls the tongue','No change. Its rear axle (E1) and T-handle bolts (E6) fit the tongue saddle (A14).']
  ];
  if(S.feed==='chain')rows.push(['Feed chain','Same job',
    `${Math.ceil((g.trackT+610)/304.8)} ft instead of ${Math.ceil((r.trackLen+610)/304.8)} ft. Both anchors stay hooked and the chain folds with the sections; a spring tensioner at one anchor takes up 1–2″ of slack per fold. Run it on the rear bed rail, away from the tongue, and notch that rail's hinge plate and ramp lug for it. Set the controller's track length to ${L(g.trackT)}.`]);
  if(S.wear>0)rows.push(['Running strip','Same job','Cut it at both hinged joints, so each section folds with its own piece.']);
  if(sec!==3)rows.push(['Track sections setting','Must be 3',`The trailer carries exactly three sections. With ${S.sections==='auto'?'the fitted count':sec}, set Track sections to 3.`]);
  return rows;
}

function trailerWarnings(v,r,g){
  const w=[];
  if(v.gantryD>g.room)w.push(`The gantry is ${L(v.gantryD)} deep along the track, more than the ${L(g.room)} between the folded sections. Make it shallower or the trailer can't carry it.`);
  if(g.fenderClr<25.4)w.push(`The blade's lowest point clears the fender tops by only ${L(Math.max(g.fenderClr,0))}. Use lower fenders.`);
  if(+S.sections!==3)w.push('The trailer is laid out for 3 track sections: the bed and two folding extensions.');
  if(Math.abs(S.v.bedH-g.bunkSaw)>12)w.push(`The track's bunk height is ${L(S.v.bedH)}; on the trailer it's ${L(g.bunkSaw)}. The extension legs in the table are sized for the trailer.`);
  return w;
}

function trailerHTML(v,r,tot){
  const g=trailerGeom(v,r),wt=trailerWeights(v,r,g);placeAxle(g,r,wt);
  const tier=S.priceList||'typical',on=S.trailer!=='no';
  const lines=trailerCost(g,tier),acc=lines.reduce((s,l)=>s+l.tot,0);
  const range=['budget','premium'].map(t=>trailerCost(g,t).reduce((s,l)=>s+l.tot,0));
  const parts=trailerParts(g),steel=trailerSteel(g),lb=x=>Math.round(x).toLocaleString()+' lb';
  const used=[...new Set(lines.map(l=>l.src).filter(Boolean))];
  const row=(k,x)=>`<dt>${k}</dt><dd>${x}</dd>`;
  const loads=[1000,1500,2000,2500].map(G=>[G,tonguePct(g,wt,G)]);
  const mine=tonguePct(g,wt,wt.gantry),warn=trailerWarnings(v,r,g);
  const sel=`<div class="field full"><label for="trailerSel">Build it</label><div class="in"><select id="trailerSel">${
    Object.entries(TRAILER).map(([k,n])=>`<option value="${k}"${k===S.trailer?' selected':''}>${n}</option>`).join('')}</select></div></div>`;
  if(!on)return`<h3 style="margin-top:22px">Accessory A: Sawmill Hauler Trailer</h3>${sel}`;
  const wsel=`<div class="field full"><label for="wheelsSel">Wheels at the mill</label><div class="in"><select id="wheelsSel">${
    Object.entries(WHEELS_AT_MILL).map(([k,n])=>`<option value="${k}"${(k==='off')===wheelsOff()?' selected':''}>${n}</option>`).join('')}</select></div></div>`;
  return`
  <h3 style="margin-top:22px">Accessory A: Sawmill Hauler Trailer</h3>
  ${sel}
  ${wsel}
  <div class="big">
    <div><b>${usd(acc)}</b><span>accessory cost, ${tier} prices</span></div>
    <div><b>${lb(mine.W)}</b><span>loaded for the road, with your gantry</span></div>
    <div><b>${mine.pct.toFixed(1)}%</b><span>on the tongue (10–15% is right)</span></div>
    <div><b>${L(g.trackT)}</b><span>track when set up on the trailer</span></div>
  </div>
  ${warn.length?`<ul class="note">${warn.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
  <dl>
    ${row('Bed','Track section 1, turned crosswise: rails '+L(g.bedRail)+' across, ties '+L(g.bedLen)+' along the trailer')}
    ${row('Width',`102″: hinges at ${L(g.hingeX)} from center, folded sections reach ${L(g.hingeX+g.foldOut)}`)}
    ${row('Length',`${L(g.overall)}: tongue ${L(TR.tongueOut)} to the bed, bed ${L(g.bedLen)}`)}
    ${row('Running surface on the trailer',`Sawing: ${L(g.rideSaw)} off the ground, bunks at ${L(g.bunkSaw)}${g.drop?`; that's ${L(g.drop)} lower than on the road, with the wheels off`:''}`)}
    ${row('Log ramp',`${g.rampDeg.toFixed(0)}° with the 10′ ramp up to the bunks`)}
    ${row('Axle',`One 5,200 lb torsion axle, ${L(g.axle)} behind the ball (${L(g.axleBehind)} behind the bed center, placed for 1,000–2,500 lb gantries)`)}
    ${row('Fender clearance',`On the road, the blade at its lowest clears the fenders by ${L(g.fenderClr)}${g.drop?'; the fenders come off at the mill':''}`)}
    ${row('Gantry room',`${L(g.room)} between the folded sections, for a gantry ${L(v.gantryD)} deep`)}
    ${row('Your gantry',`about ${lb(wt.gantry)} (steel plus about 300 lb of engine, wheels and drive)`)}
    ${row('Truck bed',`${r.sp.bunks} bunks, about ${lb(r.sp.bunks*wt.bunk)}, plus fuel, spare blades and tools, on top of the tongue weight. Check the truck's payload.`)}
    ${row('Setup',`${g.drop?'Jack the trailer up, pull the wheels and fenders, cover the hubs, pin in the four frame legs and let the jacks down until the frame sits on them, then snug the jacks onto their pads. ':'Pin in the four frame legs and drop the jacks onto their pads. '}Winch each section down, legs in at the far ends, pull the four winch masts (set bolts, hitch pins) and put them in the truck, pin in the bunks from the truck, take the accessory kit from the job box, tongue out on Accessory E as the log ramp, pull the gantry pins.${g.drop?' Torque the lug nuts when the wheels go back on, and recheck after 50 miles.':''}`)}
  </dl>
  <figure style="margin:14px 0 0"><img src="${wheelsOff()?'trailer-to-sawmill.gif':'trailer-to-sawmill-wheels-on.gif'}" width="640" height="360" loading="lazy" style="display:block;width:100%;max-width:640px;height:auto;border:1px solid #ccc;border-radius:6px;background:#faf9f6" alt="Animation of the trailer being set up as a sawmill: frame legs and jacks down, wheels ${wheelsOff()?'off':'left on'}, both track sections winched down, winch masts pulled, bunks in, gantry rolled to the loading end.">
    <figcaption class="note">Setup from behind the trailer, wheels ${wheelsOff()?'off':'on'} at the mill. It loops. <a href="setup.html">Step-by-step page</a> · <a href="animations.html">All animations</a></figcaption></figure>
  ${TRAILER_VIEWS.map(V=>accFigure(V,V.welds&&Object.keys(V.welds).length>0)).join('')}
  <h4 style="margin-top:14px">Tongue weight</h4>
  <div class="tablebox"><table><thead><tr><th>Gantry with engine</th><th class="n">Total</th><th class="n">Tongue</th><th class="n">Tongue %</th><th class="n">Axle</th></tr></thead><tbody>${
    [...loads,[wt.gantry,mine,'Yours, estimated']].map(([G,t,lab])=>`<tr><td>${lab||lb(G)}</td><td class="n">${lb(t.W)}</td><td class="n">${lb(t.T)}</td><td class="n">${t.pct.toFixed(1)}%</td><td class="n">${lb(t.axleLoad)}</td></tr>`).join('')}</tbody></table></div>
  <p class="note">Everything rides at the bed center, so the balance is the same with or without the folded sections. The bunks ride in the truck and aren't included. Above about ${lb(5200-wt.trailer-wt.bed-2*wt.section-4*wt.leg-TR.hardware-TR.box)} of gantry, use a 6,000 lb axle.</p>
  <h4 style="margin-top:14px">Parts</h4>
  <div class="tablebox"><table class="ktab"><thead><tr><th>No.</th><th>Part</th><th class="n">Qty</th><th class="n">Each</th></tr></thead><tbody>${
    parts.map(([n,d,q,w])=>`<tr><td>${n}</td><td>${d}</td><td class="n">${q}</td><td class="n">${w.toFixed(1)} lb</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="3">Empty trailer</td><td class="n">${lb(wt.trailer)}</td></tr></tfoot></table></div>
  <table class="ktab"><thead><tr><th>Weld</th><th>Joint</th></tr></thead><tbody>${
    Object.entries(TRAILER_WELDS).map(([w,t])=>`<tr><td><span class="wtag">W${w}</span></td><td>${t}</td></tr>`).join('')}</tbody></table>
  <h4 style="margin-top:14px">Changes to the mill's parts</h4>
  <div class="tablebox"><table class="ktab"><thead><tr><th>Mill part</th><th>Used as</th><th>Change</th></tr></thead><tbody>${
    millChanges(v,r,g,wt).map(([a,b,c])=>`<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>
  <h4 style="margin-top:14px">Steel</h4>
  <div class="tablebox"><table><thead><tr><th>Part</th><th>Profile</th><th class="n">Qty</th><th class="n">Length</th><th class="n">Weight</th></tr></thead><tbody>${
    steel.map(([p,pr,q,len,lbft])=>`<tr><td>${p}</td><td>${pr}</td><td class="n">${q}</td><td class="n">${L(len)}</td><td class="n">${lb(q*len/304.8*lbft)}</td></tr>`).join('')}${
    TRAILER_PLATE.map(([p,t,q,w,l])=>`<tr><td>${p}</td><td>Plate ${t}″, plasma cut</td><td class="n">${q}</td><td class="n">${w}″ × ${l}″</td><td class="n">${lb(q*w*l/144*TR_PLATE[t])}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="4">Trailer steel and plate, before offcuts</td><td class="n">${lb(trailerSteelLb(g).total)}</td></tr></tfoot></table></div>
  <h4 style="margin-top:14px">Cost</h4>
  <div class="tablebox"><table><thead><tr><th>Item</th><th class="n">Qty</th><th class="n">Each</th><th class="n">Total</th></tr></thead><tbody>${
    lines.map(l=>`<tr><td>${l.n}${l.src?` <sup>${used.indexOf(l.src)+1}</sup>`:''}</td><td class="n">${l.q}</td><td class="n">${usd(l.each)}</td><td class="n">${usd(l.tot)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="3">Accessory A, ${usd(range[0])}–${usd(range[1])} across price lists</td><td class="n">${usd(acc)}</td></tr>
    <tr><td colspan="3">Mill plus accessories A and E</td><td class="n">${usd(tot.mill+tot.accMover+acc)}</td></tr></tfoot></table></div>
  <ol class="note srcs">${used.map(s=>`<li><a href="${PRICE_SOURCES[s][1]}" target="_blank" rel="noopener">${PRICE_SOURCES[s][0]}</a></li>`).join('')}</ol>
  <p class="note">Not included: Massachusetts title, registration, sales tax, insurance and the $50 state-assigned VIN for a homemade trailer over 3,000 lb. Have the receiver, hinges and winch masts checked before the first road trip.</p>`;
}

// Accessory A cost for the page header; 0 when it's left out.
function trailerTotal(v,r,tier){
  if(S.trailer==='no')return 0;
  return trailerCost(trailerGeom(v,r),tier).reduce((s,l)=>s+l.tot,0);
}

function wireTrailer(){
  const s=document.getElementById('trailerSel');
  if(s)s.onchange=e=>{S.trailer=e.target.value;update()};
  const w=document.getElementById('wheelsSel');
  if(w)w.onchange=e=>{S.wheels=e.target.value;update()};
}

// Export block for other apps: how the track sits on the trailer.
function trailerExport(v,r){
  const g=trailerGeom(v,r),inch=mm=>Math.round(mm/IN*100)/100;placeAxle(g,r,trailerWeights(v,r,g));
  return{
    name:'Sawmill Hauler Trailer (Accessory A)',
    bedRailLength:inch(g.bedRail),hingeFromCenter:inch(g.hingeX),
    trackLengthOnTrailer:inch(g.trackT),runningSurfaceZ:inch(g.rideSaw),bunkTopZ:inch(g.bunkSaw),
    wheelsOffAtMill:wheelsOff(),roadRunningSurfaceZ:inch(g.ride),
    extensionLegLength:inch(g.legMill),frameLegLength:inch(g.frameLeg),gantryRoomFolded:inch(g.room),axleFromBall:inch(g.axle),
    feedChainLength:S.feed==='chain'?inch(g.trackT+610):null,
    bunksRideInTruck:true
  };
}
