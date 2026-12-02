// Track drawn to scale in the front and side views. Uses el() and the SVG
// classes from index.html, and the track model in sections.js.

function railWidth(){return (RAIL_PROFILES[S.rail]||RAIL_PROFILES[0]).w*25.4}

// Bunks sit between the rails on shelves, so they reach almost rail to rail.
function bunkLen(r){return r.gauge-railWidth()-12.7}

// Front view, looking down the track at a start tie with a bunk over it.
function drawTrackFront(svg,X,Y,v,r){
  const lv=trackLevels(v),half=r.gauge/2,rw=railWidth(),leg=Math.max(lv.tieBot-FOOT_H,0);
  [-1,1].forEach(s=>{
    const lx=s*(half+31);                                   // socket under the tie end
    el('rect',{x:X(lx-38),y:Y(lv.tieBot),width:76,height:leg,class:'s-steel2'},svg);
    el('rect',{x:X(lx-44.5),y:Y(lv.tieBot),width:89,height:Math.min(SOCKET_LEN,leg),class:'s-steel'},svg);
    el('rect',{x:X(lx-60),y:Y(FOOT_H),width:120,height:FOOT_H,class:'s-steel'},svg);
  });
  el('rect',{x:X(-(r.gauge+150)/2),y:Y(lv.tieTop),width:r.gauge+150,height:TIE_W,class:'s-steel2'},svg);
  [-1,1].forEach(s=>{
    el('rect',{x:X(s*half-rw/2),y:Y(lv.railTop),width:rw,height:lv.rail,class:'s-steel'},svg);
    if(S.wear>0)el('rect',{x:X(s*half-19),y:Y(lv.ride),width:38,height:lv.wear,class:'s-steel2'},svg);
    const sx=s>0?half-rw/2-50.8:-half+rw/2;                 // bunk shelf on the inner face
    el('rect',{x:X(sx),y:Y(v.bedH-76.2),width:50.8,height:6.35,class:'s-steel'},svg);
  });
  el('rect',{x:X(-bunkLen(r)/2),y:Y(v.bedH),width:bunkLen(r),height:76.2,class:'s-steel2'},svg);
  el('rect',{x:X(v.logDia/2),y:Y(v.bedH+STOP_H),width:50.8,height:STOP_H,class:'s-steel'},svg);   // log stop
}

// Side view: rails, ties end-on, legs at the start and end ties, bunks and joints.
function drawTrackSide(svg,X,Y,v,r){
  const lv=trackLevels(v),sp=r.sp,leg=Math.max(lv.tieBot-FOOT_H,0);
  sp.legX.forEach(x=>{
    el('rect',{x:X(x-38),y:Y(lv.tieBot),width:76,height:leg,class:'s-steel2'},svg);
    el('rect',{x:X(x-60),y:Y(FOOT_H),width:120,height:FOOT_H,class:'s-steel'},svg);
  });
  sp.tieX.forEach(x=>el('rect',{x:X(x-TIE_W/2),y:Y(lv.tieTop),width:TIE_W,height:TIE_W,class:'s-steel2'},svg));
  el('rect',{x:X(0),y:Y(lv.ride),width:r.trackLen,height:lv.ride-lv.tieTop,class:'s-steel'},svg);
  sp.bunkX.forEach(x=>el('rect',{x:X(x-38),y:Y(v.bedH),width:76,height:76.2,class:'s-steel2'},svg));
  sp.joints.forEach(x=>el('line',{x1:X(x),y1:Y(v.bedH+150),x2:X(x),y2:Y(Math.max(lv.tieBot-80,0)),class:'s-cut'},svg));
}
