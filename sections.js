// Track model. The track is built from identical 6′ sections plus one loose end tie.
//
// Each section frame is welded: two rails, a start tie (with two leg sockets and
// two rail saddles), a middle tie 36″ along, one diagonal brace, four upright
// gussets at the middle tie and four bunk shelves. The rails run past the middle
// tie and rest in the saddles on the next section's start tie, joined with
// fishplates. The last section rests on the end tie. Legs bolt into the sockets.
// Bunks sit between the rails on the shelves, pinned, at the middle of each bay.

const SEC_LEN=1828.8;           // mm, 6′ section
const TIE_W=76.2;               // mm, 3″ tie
const SOCKET_LEN=152.4;         // mm, 6″ leg socket, and how far the leg goes into it
const FOOT_H=25;                // mm, leveling foot under the leg
const BUNK_ABOVE_RAIL=40;       // mm, bunk tops sit this far above the running surface
const STOP_H=203.2;             // mm, log stop height above the bunk
const FISHPLATE={t:0.25,w:3,len:10,bolts:4};   // in; per plate: 2 bolts each side of the joint

const TRACK_SECTIONS={auto:'Fitted to the longest log',2:'2 sections, 12′',3:'3 sections, 18′',
  4:'4 sections, 24′',5:'5 sections, 30′',6:'6 sections, 36′'};
const PARKING={clear2:'Blade clear at both ends, turn logs under the gantry',
  full1:'Full park at the loading end, blade clear at the far end',full2:'Full park at both ends'};
const MOVER={yes:'Include Accessory A, Track Section Mover',no:'Leave out'};
const TIE_WALL={'18':'Square tube 3×3×1/8, lighter','316':'Same as the frame profile'};
const TRACK_SELECTS={sections:TRACK_SECTIONS,park:PARKING,mover:MOVER,tieWall:TIE_WALL};

// Small steel that isn't set by the rail or frame choice: [profile, kg/m].
const FIXED_STEEL={
  brace:['Angle 1½×1½×3/16',2.68],
  flat:['Flat bar 1/4×3',3.80],
  socket:['Square tube 3½×3½×3/16',12.58],
  shelf:['Angle 2×2×1/4',4.75],
  stop:['Square tube 2×2×3/16',6.43],
  stopSocket:['Square tube 2½×2½×3/16',8.32],
  tie18:['Square tube 3×3×1/8',7.07]
};

// Ties and legs can be lighter than the bunks and gantry, which keep the frame profile.
function tieKey(){return S.tieWall==='316'?'frame':'tie18'}
function steelName(k){return SECTIONS[k]?SECTIONS[k][S[k]][0]:FIXED_STEEL[k][0]}

function trackOpts(sel){
  return Object.entries(TRACK_SELECTS[sel]).map(([k,n])=>`<option value="${k}">${n}</option>`).join('');
}

// Room at each end, mm: a full park puts the whole gantry off the log; blade
// clear only lets the blade run 3″ past the end of the log.
function parkAllow(v){
  const clear=v.gantryD/2+76.2,full=v.gantryD+300;
  return S.park==='full2'?[full,full]:S.park==='full1'?[full,clear]:[clear,clear];
}
function logStartX(v){return parkAllow(v)[0]}

function sectionCount(v){
  if(S.sections!=='auto'&&+S.sections>=2)return +S.sections;
  const [a,b]=parkAllow(v);
  return Math.max(2,Math.ceil((S.v.logLen+a+b)/SEC_LEN));
}
function trackLength(v){return sectionCount(v)*SEC_LEN}

// The longest log that fits between the parking spots.
function logRoom(v){const [a,b]=parkAllow(v);return trackLength(v)-a-b}
function fitLog(v){
  const room=logRoom(v);
  return v.logLen>room?{...v,logLen:Math.max(room,300)}:v;
}

function railHeight(){
  const rail=(RAIL_PROFILES[S.rail]||RAIL_PROFILES[0]).h*25.4;
  const wear=S.wear>0?WEAR_PROFILES[S.wear].h*25.4:0;
  return{rail,wear};
}
// Heights above the ground, mm.
function trackLevels(v){
  const {rail,wear}=railHeight();
  const ride=v.bedH-BUNK_ABOVE_RAIL,railTop=ride-wear,tieTop=railTop-rail,tieBot=tieTop-TIE_W;
  return{ride,railTop,tieTop,tieBot,rail,wear};
}
function legLen(v){return Math.max(trackLevels(v).tieBot-FOOT_H,0)+SOCKET_LEN}

// Positions along the track, mm from the start end of the rails.
function trackSplit(v,trackLen){
  const n=Math.max(2,Math.round(trackLen/SEC_LEN)),tieX=[],tieKind=[],bunkX=[],joints=[];
  for(let s=0;s<n;s++){
    const x0=s*SEC_LEN;if(s)joints.push(x0);
    tieX.push(x0,x0+SEC_LEN/2);tieKind.push('start','middle');
    bunkX.push(x0+SEC_LEN/4,x0+SEC_LEN*3/4);
  }
  tieX.push(n*SEC_LEN);tieKind.push('end');
  const legX=tieX.filter((_,i)=>tieKind[i]!=='middle');
  return{n,len:SEC_LEN,joints,tieX,tieKind,legX,bunkX,ties:tieX.length,posts:legX.length*2,bunks:bunkX.length};
}

function jointHardware(sp){
  const j=sp.n-1;
  return{joints:j,fishplates:j*4,bolts:j*4*FISHPLATE.bolts/2};   // bolts pass through both plates
}

function braceLen(r){return Math.hypot(SEC_LEN/2-TIE_W,r.gauge-50.8)}

// Steel for the track: [name, material key, qty, length mm, group].
// A key is a SECTIONS choice (rail, wear, frame) or a FIXED_STEEL entry.
function trackParts(v,r){
  const n=r.sp.n,g=r.gauge;
  return[
    ['Rail','rail',2*n,SEC_LEN],
    ...(S.wear>0?[['Running strip','wear',2,r.trackLen]]:[]),
    ['Tie: start, middle and end',tieKey(),2*n+1,g+150],
    ['Leg, bolt-on',tieKey(),r.posts,legLen(v)],
    ['Bunk','frame',2*n,bunkLen(r)],
    ['Brace','brace',n,braceLen(r)],
    ['Leg socket','socket',r.posts,SOCKET_LEN],
    ['Rail saddle','flat',2*(n+1),215.9],
    ['Gussets, two from each piece','flat',2*n,76.2],
    ['Bunk shelf','shelf',4*n,101.6],
    ['Log stop','stop',2*n,STOP_H+101.6],
    ['Log stop socket','stopSocket',2*n,101.6]
  ].map(p=>[...p,'track']);
}

const steelKgm=k=>SECTIONS[k]?SECTIONS[k][S[k]][1]:FIXED_STEEL[k][1];

// Weights of the pieces you lift when setting up, lb.
function sectionWeights(v,r){
  const f=steelKgm('frame'),t=steelKgm(tieKey()),lb=kg=>kg*2.2046,g=r.gauge;
  const frame=2*SEC_LEN/1000*steelKgm('rail')+2*(g+150)/1000*t+braceLen(r)/1000*FIXED_STEEL.brace[1]
    +(2*76.2+2*215.9)/1000*FIXED_STEEL.flat[1]+2*SOCKET_LEN/1000*FIXED_STEEL.socket[1]+4*101.6/1000*FIXED_STEEL.shelf[1];
  const endTie=(g+150)/1000*t+2*SOCKET_LEN/1000*FIXED_STEEL.socket[1]+2*215.9/1000*FIXED_STEEL.flat[1];
  return{frame:lb(frame),endTie:lb(endTie),leg:lb(legLen(v)/1000*t+1.2),
    bunk:lb(bunkLen(r)/1000*f+101.6/1000*FIXED_STEEL.stopSocket[1])};
}
function sectionWeightLb(v,r){return sectionWeights(v,r).frame}

function bunkX(v,r){return r.sp.bunkX}

function sectionWarnings(v,r){
  const w=[],sp=r.sp;
  if(S.v.logLen>v.logLen)w.push(`${sp.n} sections (${L(r.trackLen)}) fit logs up to ${L(v.logLen)} with this parking, shorter than the ${L(S.v.logLen)} longest log entered. ${S.park==='clear2'?'Add a section.':'Add a section or use blade-clear parking.'} Drawings and parts use ${L(v.logLen)}.`);
  const lv=trackLevels(v);
  if(lv.tieBot-FOOT_H<100)w.push(`The bunk height leaves only ${L(Math.max(lv.tieBot-FOOT_H,0))} of leg under the ties. Raise the bunk height.`);
  if(S.park!=='full2')w.push('To turn a log under the gantry: head fully up, clutch out and blade stopped, gantry pinned, log stops in place.');
  if(S.wear>0)w.push('Bolt the running strip on after the sections are joined, with its joints at least 24″ from the section joints.');
  return w;
}

// Rows for the Gantry and track list.
function trackSpecs(v,r){
  const sp=r.sp,wt=sectionWeights(v,r),hw=jointHardware(sp),lb=x=>Math.round(x)+' lb';
  const [a,b]=parkAllow(v);
  const row=(k,x)=>`<dt>${k}</dt><dd>${x}</dd>`;
  return row('Track',`${sp.n} identical sections × 6′, plus the end tie`)+
    row('Longest log that fits',`${L(logRoom(v))}, with ${L(a)} at the loading end and ${L(b)} at the far end`)+
    row('Ties',`${sp.ties}: ${sp.n} start, ${sp.n} middle, 1 end, 36″ apart, ${steelName(tieKey())}`)+
    row('Joints',`${hw.joints}, each on a shared start tie, ${hw.fishplates} fishplates and ${hw.bolts} bolts`)+
    row('Legs',`${r.posts}, bolt into sockets, ${L(legLen(v))} with leveling feet`)+
    row('Bunks',`${sp.bunks}, two per section, 36″ apart, pinned on rail shelves`)+
    row('Log stops',`${sp.bunks}, drop-in, ${L(STOP_H)} tall. Pull them before cutting lower than that`)+
    row('Heaviest lift',`Welded section frame, about ${lb(wt.frame)}`)+
    row('Other pieces',`End tie ${lb(wt.endTie)}, leg ${lb(wt.leg)}, bunk ${lb(wt.bunk)}`);
}
