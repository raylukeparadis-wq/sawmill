// Accessory B drawings: schematic views with numbered part callouts, drawn with
// R, C, LN and THICK (ipb.js) and laid out by accFigure (accessories.js).
// The views are not to scale; the trailer panel gives the real dimensions.

const TR_CHAIN='style="stroke:var(--weld);stroke-width:2.2;fill:none"';
const TR_DASH='style="stroke:var(--ink);stroke-width:1;stroke-dasharray:5 3;fill:none"';
const TRP=(d,c,x='')=>`<path d="${d}" class="${c}" ${x}/>`;

// End view pieces shared by the sawing and road views: ground, tires, fenders,
// frame, bed rail and gantry with its drive sprocket.
function trEndBase(){
  let s=LN(20,215,360,215,'s-ground');
  s+=R(129,181,10,34,'s-steel2')+R(241,181,10,34,'s-steel2');
  s+=R(126,177,16,3,'s-part')+R(238,177,16,3,'s-part');
  s+=R(143,185,94,5,'s-steel');
  s+=R(145,181,90,4,'s-steel2');
  s+=R(135,176,110,5,'s-steel');
  s+=R(172,126,36,44,'s-housing','rx="3"')+R(174,170,8,6,'s-steel')+R(198,170,8,6,'s-steel');
  s+=C(177,179,4,'s-ball');
  return s;
}

const TRAILER_VIEWS=[
  {name:'From above, packed for the road',h:250,
    draw:()=>{
      let s='';
      s+=R(187,78,138,95,'s-steel2');                                    // frame
      [78,123,169].forEach(y=>s+=R(187,y,138,4,'s-steel'));             // bed ties along the trailer
      s+=R(251,63,34,11,'s-steel')+R(251,176,34,11,'s-steel');           // tires
      s+=R(187,120,63,10,'',TR_DASH);                                    // receiver
      s+=R(45,122,142,6,'s-part');                                       // tongue
      s+=C(45,125,5,'s-ball')+C(72,132,3,'s-ball');                      // coupler, jack
      s+=R(190,70,4,110,'s-steel')+R(318,70,4,110,'s-steel');            // bed rails, across
      s+=R(187,58,138,20,'s-wood2')+R(187,172,138,20,'s-wood2');         // folded sections
      s+=R(189,106,134,38,'s-housing','rx="3"');                         // gantry
      s+=R(183,76,6,6,'s-steel')+R(323,76,6,6,'s-steel')+R(183,168,6,6,'s-steel')+R(323,168,6,6,'s-steel');  // jacks
      s+=R(325,82,4,8,'s-weld')+R(325,160,4,8,'s-weld');                 // lights
      s+=C(192,70,3,'s-ball')+C(320,70,3,'s-ball')+C(192,180,3,'s-ball')+C(320,180,3,'s-ball');   // hinges
      return s;
    },
    parts:[['B2',110,125],['B3',220,128],['B1',300,172],['B5',268,69],['B7',186,172],['B10',192,70],
      ['B11',256,110],['B13',327,86],['B8',320,96]],
    welds:{26:[[300,82]],27:[[210,122]],28:[[50,125]],29:[[268,82]],30:[[326,79]],31:[[320,110]],32:[[325,150]]}},

  {name:'End view, set up for sawing: sections down, chain end to end',h:130,
    draw:()=>{
      let s='<g transform="translate(0,-100)">'+trEndBase();
      s+=R(40,176,95,5,'s-steel')+R(245,176,95,5,'s-steel');             // extension rails
      s+=R(40,181,4,4,'s-steel')+R(336,181,4,4,'s-steel');               // start ties, outward
      s+=R(41,185,4,27,'s-steel2')+R(335,185,4,27,'s-steel2');           // far-end legs
      s+=R(38,212,8,3,'s-steel')+R(333,212,8,3,'s-steel');
      s+=C(135,181,2.5,'s-ball')+C(245,181,2.5,'s-ball');                // hinges
      s+=TRP('M46 179 L52 175 L56 183 L60 175 L64 179 L172 179 L174 183 L180 183 L182 179 L334 179','',TR_CHAIN);
      s+=R(44,177,4,5,'s-weld')+R(333,177,4,5,'s-weld');
      return s+'</g>';
    },
    parts:[['B10',135,81],['B5',134,100],['B6',128,77],['B11',176,72]],
    welds:{}},

  {name:'End view, packed: sections folded up, chain still hooked',h:235,
    draw:()=>{
      let s=trEndBase();
      s+=R(123,80,19,96,'s-wood2')+R(238,80,19,96,'s-wood2');            // folded sections
      s+=R(137,80,5,96,'s-steel')+R(238,80,5,96,'s-steel');              // their rails, facing in
      s+=R(117,84,6,10,'s-steel')+R(257,84,6,10,'s-steel');              // leg sockets, at the top
      s+=C(135,181,2.5,'s-ball')+C(245,181,2.5,'s-ball');
      s+=R(150,80,4,96,'s-steel')+R(226,80,4,96,'s-steel');              // stake posts / masts, inside the folds
      s+=R(154,112,6,6,'s-part')+R(220,112,6,6,'s-part');                // hand winches
      s+=TRP('M144 84 L140 88 L148 92 L140 96 L144 100 L144 176 Q144 179 148 179 L172 179 L174 183 L180 183 L182 179 L232 179 Q236 179 236 176 L236 84','',TR_CHAIN);
      s+=R(142,81,5,4,'s-weld')+R(234,81,5,4,'s-weld');
      s+=LN(117,226,263,226,'s-dim')+LN(117,220,117,232,'s-dim')+LN(263,220,263,232,'s-dim');
      return s;
    },
    parts:[['B8',152,90],['B9',157,115],['B10',135,181],['B11',190,140]],
    welds:{}},

  {name:'The tongue out of its receiver, rolled on Accessory A',h:120,
    draw:()=>{
      let s=LN(30,100,350,100,'s-ground');
      s+=R(70,52,250,9,'s-part');
      s+=R(56,54,14,5,'s-steel')+C(56,56,3,'s-ball');
      s+=R(94,34,5,18,'s-steel')+R(94,61,5,28,'s-steel')+C(96.5,92,7,'s-wheel');
      s+=R(290,48,14,17,'s-steel2')+R(295,65,4,20,'s-steel2')+C(297,90,9,'s-wheel');
      s+=TRP('M318 61 L322 61 L322 69 L316 69','',TR_CHAIN);
      return s;
    },
    parts:[['B2',180,56],['B14',297,50],['A1',297,90]],
    welds:{}}
];
