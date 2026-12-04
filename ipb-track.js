// Parts breakdown view for one track section. Adds to IPB_VIEWS, ipbParts() and IPB_WELDS from ipb.js.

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

});

Object.assign(IPB_WELDS,{
  18:'Brace to the start tie and the middle tie, under the rails. Weld it last, after both frame diagonals measure the same',
  19:'Upright gussets to the rail sides and the middle tie top. Keep their tops at least 1″ below the rail top',
  20:'Rail saddles to the start ties and the end tie, on the half of the tie past the rail ends',
  21:'Log stop socket to the bunk side. Fillet all around'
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
    48:['Bunk shelf, 2×2×1/4 angle, 4″','',4*sp.n],49:['Fishplate, 1/4×3×10″','',hw.fishplates]
  };
};

(function(){
  const sel=document.getElementById('ipbViewSel');if(!sel)return;
  sel.insertAdjacentHTML('beforeend','<option value="section">Track section</option>');
})();
