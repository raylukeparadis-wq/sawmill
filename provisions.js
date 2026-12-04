// Built-in provisions: the track, gantry and trailer are built ready for every
// accessory, whether or not it is bought now, so any kit can be added later with
// no welding on the mill.
//   Every bunk: a D-ring at each end (C, D), two toe board guide sleeves and a
//   jack weld nut (E). All bunks are identical, so any bunk works in any spot.
//   Track: a gantry lock at the loading-end parking spot (loading and turning).
//   Gantry: checked to clear the winch posts at full lift.
// Wraps trackParts, sectionWeights and trackSpecs (sections.js) and adds to
// FIXED_STEEL and PRICE_ITEMS (prices.js). Loaded after those files.

const PROV={
  ringLb:0.6,             // 5/8″ weld-on D-ring
  sleeveLen:203.2,        // mm, 8″ guide sleeve
  bracketLen:152.4,       // mm, 6″ of 1/4×3 flat for the jack nut bracket
  offCenter:152.4,        // mm, sleeves and jack nut stay at least 6″ off the bunk center, clear of the brace
  postAbove:254,          // mm, winch post height above the bunk (Accessory B)
  lockTab:101.6           // mm, 4″ of 3/8×3 flat per lock tab
};

FIXED_STEEL.pipe125=['Pipe 1-1/4″ sch 40',3.38];
FIXED_STEEL.lockFlat=['Flat bar 3/8×3',5.69];

// ---- Steel: the provisions go on the track cut list and into its cost ----
const trackPartsBase=trackParts;
trackParts=function(v,r){
  const b=r.sp.bunks;
  return[...trackPartsBase(v,r),
    ['Toe board guide sleeve, on every bunk','pipe125',2*b,PROV.sleeveLen,'track'],
    ['Toe board jack nut bracket, on every bunk','flat',b,PROV.bracketLen,'track'],
    ['Gantry lock tab','lockFlat',S.trailer!=='no'?2:4,PROV.lockTab,'track']];
};

// ---- Weight: each bunk carries its own provisions ----
function provBunkLb(){
  const kgm=k=>FIXED_STEEL[k][1];
  return 2*PROV.ringLb+(2*PROV.sleeveLen*kgm('pipe125')+PROV.bracketLen*kgm('flat'))/1000*2.2046+0.1;
}
const sectionWeightsBase=sectionWeights;
sectionWeights=function(v,r){
  const w=sectionWeightsBase(v,r);
  return{...w,bunk:w.bunk+provBunkLb()};
};

// ---- Hardware prices, part of the mill estimate ----
PRICE_ITEMS.push(
  ['Log handling','Weld-on D-rings, 5/8″, 5,000 lb, one on each bunk end',(v,r)=>2*r.bunks,[6,10,16]],
  ['Log handling','3/4″-10 weld nuts for the toe board jacks, one per bunk',(v,r)=>r.bunks,[1,2,3]],
  ['Gantry travel','Gantry lock pins, 3/4″ × 4″, with clips',()=>2,[6,10,16]]
);

// ---- Gantry: clearance over the winch posts ----
function provGantryClear(r){
  const c=r.maxCut-PROV.postAbove;
  return c>=25
    ?`Blade at full lift clears the winch posts by ${L(c)}, so the gantry rolls over them. Toe boards only raise the small end, never above the butt, so no extra lift is needed`
    :`Blade at full lift is ${L(Math.max(-c,0))} short of clearing the winch posts: pull the posts before rolling the gantry past them. Toe boards never raise the log above the butt`;
}

// ---- Track list rows ----
const trackSpecsBase=trackSpecs;
trackSpecs=function(v,r){
  const row=(k,x)=>`<dt>${k}</dt><dd>${x}</dd>`;
  return trackSpecsBase(v,r)+
    row('Built into every bunk',`All ${r.sp.bunks} bunks are identical, so any bunk goes in any spot. Each gets a 5/8″ D-ring on each end, on the bunk face 3″ in from the rail (loading and turning), and on one face two 1-1/4″ pipe guide sleeves, 8″ long, 12″ each side of center, plus a 3/4″-10 weld nut on a 1/4″ bracket 8″ off center (toe board). Sleeves and nut stay at least 6″ off center, clear of the section brace. Nothing rises above the bunk top or reaches the rails, so the log and the gantry pass over it all. Weld W33`)+
    row('Gantry lock',(S.trailer!=='no'?'Two 3/8″ tabs on the gantry legs that line up with the trailer bed’s gantry lock plates (A11), so the road lock is also the parking lock':'Two 3/8″ tabs on the first section’s rails at the loading-end parking spot and two on the gantry legs')+`, 3/4″ pins. Pin the gantry before loading or turning a log. Weld W34`)+
    row('Accessory clearance',provGantryClear(r));
};

// Weld notes for the provisions, listed with the track welds.
const PROV_WELDS={
  33:'D-rings to both ends of each bunk face, 3″ in from the rail; guide sleeves upright to one face with their tops 3″ below the bunk top; jack nut bracket under the same face with the weld nut on it. Fillet all around, then run a 3/4″-10 tap through the nut',
  34:'Gantry lock tabs: two to the outside of the first section’s rails at the parking spot, two to the gantry legs to match. Drill 13/16″ through each pair together after fit-up. Fillet all around'
};
Object.assign(IPB_WELDS,PROV_WELDS);
