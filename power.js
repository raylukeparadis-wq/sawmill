// Off-grid 12 V power. Everything runs from the engine: its charging system
// (plus a belt-driven alternator when that is not enough) keeps the battery up,
// and the battery feeds the feed motor, the Arduino, the contactor and the engine.

// Engine charging output comes from the engine choice in engine.js.

// [load, average amps while sawing, peak amps]
function powerLoads(){
  const L=[['Engine ignition and fuel solenoid',1,2]];
  if(S.feed==='chain'){
    L.push(['Arduino UNO R4 WiFi, Bluetooth and battery monitor',0.15,0.25]);
    L.push(['E-stop contactor coil',0.8,0.8]);
    L.push(['Feed gearmotor, averaged over cut and return',6,40]);
  }
  if(S.lift==='powered'){
    L.push(['Lift Arduino and encoders',0.15,0.25]);
    L.push(['Lift motor, short moves between cuts',1,15]);
  }
  if(S.debarker==='electric')L.push(['Electric debarker, ¾ HP',55,90]);
  return L;
}

// The battery starts the engine; with the power feed or electric debarker it
// also has to carry those loads, so it steps up to a dual-purpose deep-cycle.
function batterySpec(){
  return S.feed==='chain'||S.debarker==='electric'
    ?{name:'Group 31 dual-purpose AGM, about 100 Ah, 800+ CCA',price:[180,250,350]}
    :{name:'Group 24 starting, 600+ CCA',price:[100,140,200]};
}

// Keep the average load under 80% of charging output so the battery stays charged.
function powerPlan(tier){
  const loads=powerLoads();
  const avg=loads.reduce((s,l)=>s+l[1],0), peak=loads.reduce((s,l)=>s+l[2],0);
  const engineA=engineFor(tier).chargeA;
  let altA=0;
  if(avg>engineA*0.8)altA=avg>40?100:63;
  const totalA=engineA+altA;
  return{loads,avg,peak,engineA,altA,totalA,
    spareA:totalA-avg,
    altHp:altA?avg*14.2/0.55/746:0,          // engine power the alternator takes at this load
    mainFuse:peak>60?150:peak>25?100:30};
}

function renderPower(){
  const box=document.getElementById('power');if(!box)return;
  const tier=S.priceList||'typical',p=powerPlan(tier),eng=engineFor(tier);
  const amps=a=>(Math.round(a*10)/10).toLocaleString()+' A';
  const verdict=p.altA
    ?`The engine's ${p.engineA} A charging can't keep up with ${amps(p.avg)}, so the design adds a belt-driven ${p.altA} A alternator. At this load it takes about ${p.altHp.toFixed(1)} HP from the engine.`
    :`The engine's ${p.engineA} A charging system covers the ${amps(p.avg)} average load with ${amps(p.spareA)} to spare. No extra alternator needed.`;
  box.innerHTML=`
  <h2>Power, off grid</h2>
  <div class="big">
    <div><b>${amps(p.totalA)}</b><span>charging available</span></div>
    <div><b>${amps(p.avg)}</b><span>average load while sawing</span></div>
    <div><b>${amps(p.peak)}</b><span>peak load, from the battery</span></div>
  </div>
  <div class="${p.altA?'warn':'note'}" style="margin:8px 0">${verdict}</div>
  <dl>
    <dt>Engine (${ENGINES[S.engine]?'your pick':tier+' price list'})</dt><dd>${eng.name}, ${p.engineA} A charging</dd>
    ${p.altA?`<dt>Added alternator</dt><dd>${p.altA} A, one-wire, belt-driven off the engine</dd>`:''}
    <dt>Battery</dt><dd>${batterySpec().name}</dd>
    <dt>Electric start</dt><dd>Starter draws about 120–180 A for a few seconds. Run 4 AWG cable from the battery straight to the starter solenoid, not through the fuse block. The centrifugal clutch stays open while cranking, so the blade doesn't turn.</dd>
    <dt>Main fuse at the battery</dt><dd>${p.mainFuse} A</dd>
    ${S.feed==='chain'?'<dt>Feed circuit fuse</dt><dd>40 A</dd><dt>Arduino fuse</dt><dd>2 A</dd><dt>Contactor coil fuse</dt><dd>5 A</dd>':''}
  </dl>
  <div class="tablebox" style="margin-top:10px"><table>
    <thead><tr><th>12 V load</th><th class="n">Average</th><th class="n">Peak</th></tr></thead>
    <tbody>${p.loads.map(l=>`<tr><td>${l[0]}</td><td class="n">${amps(l[1])}</td><td class="n">${amps(l[2])}</td></tr>`).join('')}</tbody>
  </table></div>`;
}
