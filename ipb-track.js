// Parts breakdown views for one track section and for Accessory A, the Track
// Section Mover. Adds to IPB_VIEWS, ipbParts() and IPB_WELDS from ipb.js.

Object.assign(IPB_VIEWS,{
  section:{name:'Track section, one 6′ section from above',h:250,
    draw:()=>{
      let s=R(106.85,15.2,6.3,219.6,'s-steel2')+R(182.45,15.2,6.3,219.6,'s-steel2');
      s+=R(258.05,15.2,6.3,219.6,'s-steel2','style="fill-opacity:.25;stroke-dasharray:3 2"');
      s+=LN(113.2,24,182.4,226,'s-steel',THICK);                       // brace, under the rails
      [147.8,223.4].forEach(x=>{
        s+=R(x-3.15,25.5,6.3,199,'s-steel2');                          // bunk
        s+=R(x-4,23.5,8,4,'s-part')+R(x-4,222.5,8,4,'s-part');          // shelves
        s+=R(x-3,90,6,6,'s-part');                                      // log stop
      });
      s+=R(110,19.3,151.2,4.2,'s-steel')+R(110,226.5,151.2,4.2,'s-steel');
      [16,23.5,223.5,230.7].forEach(y=>s+=R(182.45,y,6.3,3,'s-part')); // gussets
      s+=R(104.5,17.8,5.5,7.2,'s-part')+R(104.5,225,5.5,7.2,'s-part');  // rail saddles
      s+=C(110,12,4,'s-part')+C(110,238,4,'s-part');                    // leg sockets
      s+=R(250.7,16.2,21,2.6,'s-part')+R(250.7,231.2,21,2.6,'s-part');  // fishplates
      return s;
    },
    parts:[[7,200,21],[41,110,180],[42,186,190],[43,261,180],[44,130,75],[45,186,25],[46,107,228],
      [47,110,238],[19,224,200],[48,227,25],[21,224,93],[49,262,17]],
    welds:{6:[[186,228],[110,228]],7:[[110,236]],12:[[148,25]],18:[[113,24],[182,226]],19:[[186,19]],
      20:[[107,21]],21:[[148,93]]}},

  mover:{name:'Accessory A, Track Section Mover, section on edge',h:250,
    draw:()=>{
      let s=R(85,35.3,5.4,188.2,'s-steel2')+R(147.2,35.3,5.4,188.2,'s-steel2');
      s+=LN(90.4,42.4,147.2,216.4,'s-steel',THICK);
      s+=R(85,38.8,129.6,3.6,'s-steel')+R(85,216.4,129.6,3.6,'s-steel');
      s+=LN(10,238,345,238,'s-dim');
      s+=LN(96,42.4,96,220,'s-dim','stroke-dasharray="4 3"')+LN(204,42.4,204,220,'s-dim','stroke-dasharray="4 3"');
      s+=R(85,220,14.4,5.4,'s-part')+R(200.2,220,14.4,5.4,'s-part');
      s+=C(92.2,229,9,'s-part')+C(207.4,229,9,'s-part');
      s+=LN(207.4,229,288,175,'s-steel',THICK)+C(288,175,4,'s-part');
      s+=LN(82,173,49.6,173,'s-steel',THICK)+R(82,166,11.4,14,'s-part');
      return s;
    },
    parts:[['A1',92,229],['A2',207,229],['A3',250,200],['A4',60,173],['A5',204,120],['A6',210,220]],
    welds:{22:[[92,220]],23:[[207,229]],24:[[207,220]],25:[[288,175],[85,173]]}}
});

Object.assign(IPB_WELDS,{
  18:'Brace to the start tie and the middle tie, under the rails. Weld it last, after both frame diagonals measure the same',
  19:'Upright gussets to the rail sides and the middle tie top. Keep their tops at least 1″ below the rail top',
  20:'Rail saddles to the start ties and the end tie, on the half of the tie past the rail ends',
  21:'Log stop socket to the bunk side. Fillet all around',
  22:'Accessory A: mount plate to riser, riser to axle bar; 1/2″ nuts welded under the plate first',
  23:'Accessory A: stub axles into the axle bar ends; hinge ears to the steering axle bar',
  24:'Accessory A: turntable plates, one to the steering riser and one to the steering axle bar',
  25:'Accessory A: T-grip to the tongue, grip pipe to the clamp plate'
});

const ipbBaseParts=ipbParts;
ipbParts=function(v,r){
  const sp=r.sp,hw=jointHardware(sp);
  return{...ipbBaseParts(v,r),
    7:['Rail',L(SEC_LEN),2*sp.n],8:['Tie',L(r.gauge+150),sp.ties],9:['Leg, bolt-on',L(legLen(v)),sp.posts],
    10:['Leveling foot','',sp.posts],19:['Bunk, pinned on rail shelves',L(bunkLen(r)),sp.bunks],
    21:['Log stop, drop-in',L(STOP_H)+' above bunk',sp.bunks],
    41:['Start tie, with leg sockets and rail saddles',L(r.gauge+150),sp.n],
    42:['Middle tie',L(r.gauge+150),sp.n],43:['End tie, loose',L(r.gauge+150),1],
    44:['Brace, 1½×1½×3/16 angle',L(braceLen(r)),sp.n],45:['Gusset, 1/4″ plate, 3×3″','',4*sp.n],
    46:['Rail saddle, 1/4″ plate','',2*(sp.n+1)],47:['Leg socket, 3½×3½×3/16, 6″','',sp.posts],
    48:['Bunk shelf, 2×2×1/4 angle, 4″','',4*sp.n],49:['Fishplate, 1/4×3×10″','',hw.fishplates],
    A1:['Rear axle: mount plate, 3″ riser, 38″ axle bar, two 10″ wheels','',1],
    A2:['Steering axle: as A1 plus 10″ turntable on a 3/4″ kingpin','',1],
    A3:['Tongue, 2×2×1/8, hinged, with 18″ T-grip','54″',1],
    A4:['Steadying handle, clamps to the start tie with 2 U-bolts','18″',1],
    A5:['Ratchet strap, 1″, 1,500 lb','20′',2],
    A6:['Mount bolts, 1/2″ × 2-3/4″ grade 5, through the fishplate holes','',4]
  };
};

(function(){
  const sel=document.getElementById('ipbViewSel');if(!sel)return;
  sel.insertAdjacentHTML('beforeend','<option value="section">Track section</option><option value="mover">Accessory A</option>');
})();
