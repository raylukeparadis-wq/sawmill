// Track built in bolted sections, for hauling and setting up.
// Each section is a short ladder: two rail pieces, a crosstie at each end and
// evenly spaced ties between, and legs under both end ties. Sections join with
// a pair of fishplates on each rail, bolted through the rail walls.

const TRACK_SECTIONS={1:'One piece',2:'Two bolted sections',3:'Three bolted sections',4:'Four bolted sections'};
const TIE_W=75;                 // mm, crosstie width
const FISHPLATE={t:0.25,w:3,len:10,bolts:4};   // in; per plate: 2 bolts each side of the joint

// Split a track trackLen mm long into S.sections pieces.
function trackSplit(v,trackLen){
  const n=TRACK_SECTIONS[S.sections]?+S.sections:1;
  const len=trackLen/n;
  if(n===1){
    // One piece: ties at a steady spacing from the start end, legs under every other one.
    const ties=Math.floor(trackLen/v.tieSp)+1;
    const tieX=[];for(let i=0;i<ties;i++)tieX.push(Math.min(i*v.tieSp,trackLen-TIE_W)+TIE_W/2);
    return{n,len,joints:[],ties,posts:Math.ceil(ties/2)*2,tieX,legX:tieX.filter((_,i)=>i%2===0)};
  }
  // Sections: a tie flush with each end, the rest spread evenly at no more than tieSp.
  const per=Math.ceil((len-TIE_W)/v.tieSp)+1;
  const step=(len-TIE_W)/(per-1);
  const tieX=[],legX=[],joints=[];
  for(let s=0;s<n;s++){
    const x0=s*len;if(s)joints.push(x0);
    for(let i=0;i<per;i++){
      const x=x0+TIE_W/2+i*step;tieX.push(x);
      if(i===0||i===per-1||(i%2===0&&i<per-2))legX.push(x);   // legs at both ends, every other tie between
    }
  }
  return{n,len,joints,ties:n*per,posts:legX.length*2,tieX,legX};
}

// Hardware for the joints between sections.
function jointHardware(sp){
  const j=sp.n-1;
  return{joints:j,fishplates:j*4,bolts:j*4*FISHPLATE.bolts/2};   // bolts pass through both plates
}

// Heaviest section, lb, from the rail and frame sections chosen.
function sectionWeightLb(v,r){
  const sp=r.sp,per=sp.ties/sp.n,legs=sp.posts/sp.n;
  const kg=2*sp.len/1000*SECTIONS.rail[S.rail][1]
    +per*(r.gauge+150)/1000*SECTIONS.frame[S.frame][1]
    +legs*v.bedH/1000*SECTIONS.frame[S.frame][1];
  return kg*2.2046;
}

// Log bunk centers along the track, mm. A bunk that would land on a joint
// moves just clear of it, so every bunk bolts to one section.
function bunkX(v,r){
  const lx=v.gantryD+300,clear=TIE_W*1.5,out=[];
  for(let i=0;i<r.bunks;i++){
    let x=lx+Math.min(i*v.bunkSp,v.logLen-TIE_W)+TIE_W/2;
    for(const j of r.sp.joints)if(Math.abs(j-x)<clear)x=x<j?j-clear:j+clear;
    out.push(x);
  }
  return out;
}

// Notes about the joints.
function sectionWarnings(v,r){
  const w=[],sp=r.sp;if(sp.n<2)return w;
  if(S.wear>0)w.push('Bolt the running track on after the sections are joined, with its joints at least 24″ from the section joints.');
  if(sp.len>2438)w.push(`Sections are ${L(sp.len)} long, longer than an 8′ pickup bed.`);
  return w;
}

function drawJoints(svg,X,Y,v,r){
  r.sp.joints.forEach(x=>el('line',{x1:X(x),y1:Y(v.bedH+120),x2:X(x),y2:Y(v.bedH-120),class:'s-cut'},svg));
}
