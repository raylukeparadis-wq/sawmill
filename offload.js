// Accessory F: Offload Table. Stands beside the track, on the loading side, carry
// skids level with the bunks, so each board is pushed off the cant, across the
// bunk and along the skids to a stop. The skids are parts the mill already has
// when it can: the trailer's four winch masts (A8) or the loader's two ramps (B4).
// Rendered with lhBlock (loghandling.js), after Accessory E.
// Uses lhTube, lhPlate, lhOn, lhBlock, lhSum, POST_TEXT (loghandling.js), R, C, LN (ipb.js).

const OFFLOAD={yes:'Include Accessory F, Offload Table',no:'Leave out'};
const SQ25_LB_FT=5.59;                                  // 2½×2½×3/16 tube
const offSource=()=>S.trailer!=='no'?'masts':lhOn('loader')?'ramps':'own';
const offSkids=()=>offSource()==='ramps'?2:4;
const offStandLb=()=>lhTube('tube2x2x316',14)+lhPlate(36)+lhPlate(18)+0.6;

const OFF_SKID_TEXT={
  masts:['Skid: the trailer’s winch mast (A8), 2½×2½×3/16, 6′, off the trailer once it is set up. Sits in the saddle on a 1/4″ shim',SQ25_LB_FT*6],
  ramps:['Skid: Accessory B’s log ramp (B4), 3×3×3/16, 95″. Lift it back to the bunks to load the next log',6.87*95/12],
  own:['Skid: 2½×2½×3/16 tube, 6′',SQ25_LB_FT*6]
};

function offloadParts(){
  const n=offSkids(),src=offSource(),[skidText,skidLb]=OFF_SKID_TEXT[src];
  return[
    ['F1','Stand: 2×2×3/16 leg, 14″, on a 1/4″ × 6″ foot plate, with a 3″ U-saddle of 1/4″ plate on top. Two per skid',2*n,offStandLb()],
    ['F2','Stop socket: 2½×2½×3/16, 4″, on the outside of the two outer stands',2,SQ25_LB_FT*4/12],
    ['F3',skidText,n,skidLb],
    ['F4','UHMW strip, 3/8″ × 2½″ × 6′, screwed to the skid top with countersunk screws',n,2.3],
    ['F5',lhOn('loader')?'Stop posts: Accessory B’s winch posts (B1), moved from the bunks after loading':POST_TEXT.replace('Winch post','Stop post').split('.')[0]+', in the stop socket',2,lhTube('tube2x2x316',14)],
    ['F6','Leveling foot: 3/4″-10 × 3″ bolt with a swivel pad, in a weld nut under each foot plate',2*n,0.5]
  ];
}
const OFFLOAD_STEEL=()=>{
  const n=offSkids();
  return[
    ['Stand leg','Square tube 2×2×3/16',2*n,'14″',`${Math.ceil(2*n*14/12)}′ total`],
    ['Foot plate','Plate 1/4″',2*n,'6″ × 6″','1/4″ plate'],
    ['Saddle: base and two sides','Plate 1/4″',2*n,'3″ × 3″ + 2 × 1½″ × 3″','1/4″ plate offcuts'],
    ['Stop socket','Square tube 2½×2½×3/16',2,'4″','Offcut'],
    ...(offSource()==='own'?[['Skid','Square tube 2½×2½×3/16',4,'72″','Four 6′ pieces']]:[]),
    ...(lhOn('loader')?[]:[['Stop post','Square tube 2×2×3/16',2,'14″','3′ piece']])
  ];
};
const OFFLOAD_PRICES=()=>{
  const n=offSkids();
  return[
    ['Steel for a stand: leg, foot plate, saddle',2*n,[6,9,14]],
    ['Leveling foot, 3/4″-10, swivel pad, weld nut',2*n,[4,6,10]],
    ['UHMW strip, 3/8″ × 2½″ × 6′, with screws',n,[12,18,28]],
    ['Steel: skid, 2½×2½×3/16 × 6′',offSource()==='own'?4:0,[22,30,45]],
    ['Steel: stop posts and sockets',1,lhOn('loader')?[3,4,6]:[7,10,15]]
  ];
};
const OFFLOAD_WELDS=()=>({37:'Stand legs to their foot plates and saddles, the leveler weld nut under each foot plate, and the stop sockets to the outside of the two outer stands. Fillet all around'});
const OFFLOAD_ROWS=()=>{
  const src=offSource(),sk={
    masts:'The trailer’s four winch masts, 4′ apart: boards 6′ and longer. Nothing to move when the next log is loaded',
    ramps:'Accessory B’s two log ramps, 6′ apart: boards 8′ and longer. They go back to the bunks to load each log',
    own:'Four 2½″ square tubes, 4′ apart: boards 6′ and longer'}[src];
  return[
    ['How it works','Push each board off the cant, across the bunk, over the gap and along the skids to the stop, then carry the stack to the sticker pile'],
    ['Skids',sk],
    ['Height','The UHMW sits ½″ below the bunk tops so board ends never catch; the leveling feet set it'],
    ['Where','On the loading side, the skids starting 1″ outside the gantry’s overall width, so it rolls past. Leave the two loading bunks clear, or move a skid while loading'],
    ['Capacity','About 800 lb per pair of stands: a few 16′ green oak 2×12s at a time']
  ];
};
const OFFLOAD_VIEW={name:'Offload table: boards pushed to the stop',h:220,
  draw:()=>{
    let s=LN(0,206,380,206,'s-dim');
    s+=R(200,148,160,12,'s-steel')+R(202,160,6,46,'s-steel2')+R(352,160,6,46,'s-steel2');
    s+=R(296,100,52,48,'s-wood')+R(348,124,6,24,'s-steel');
    [44,150].forEach(x=>{s+=R(x-3,156,6,47,'s-steel2')+R(x-12,203,24,3,'s-steel2')+R(x-6,152,12,4,'s-part')});
    s+=R(30,151,160,7,'s-steel')+R(30,148,160,3,'s-part');
    s+=R(24,118,6,42,'s-steel')+R(23,150,8,10,'s-steel2');
    s+=R(31,140,60,7,'s-wood2')+R(31,133,60,7,'s-wood2');
    return s;
  },
  parts:[['F1',150,180],['F2',27,155],['F3',115,155],['F4',75,149],['F5',27,124],['F6',44,204]],
  welds:{37:[[150,158]]}};

const OFFLOAD_DEF={key:'offload',letter:'F',title:'Offload Table',labels:OFFLOAD,parts:offloadParts,steel:OFFLOAD_STEEL,
  prices:OFFLOAD_PRICES,welds:OFFLOAD_WELDS,rows:OFFLOAD_ROWS,view:OFFLOAD_VIEW,
  note:'Built from parts the mill already has where it can: the trailer’s winch masts or the loader’s ramps become the skids, and the loader’s winch posts become the stops. Only the stands are new.',
  gif:['board-stacking.gif','Animation, end view: stands set beside the track, skids and UHMW laid on, a stop post dropped in, then boards sawn off the cant and pushed onto the skids to the stop.','Stands, skids and stop going in, then three boards sawn and stacked.']};

function offloadHTML(tier){return lhBlock(OFFLOAD_DEF,tier)}
function offloadTotal(tier){return lhOn('offload')?lhSum(OFFLOAD_DEF,tier):0}
function wireOffload(){const s=document.getElementById('offloadSel');if(s)s.onchange=e=>{S.offload=e.target.value;update()}}
