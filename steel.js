// Steel split into the track frame and the gantry, for the cut list and the cost estimate.
// parts() in index.html tags each part with its group.

const STEEL_GROUPS={track:'Track frame steel',gantry:'Gantry steel'};

// Weight of each group, kg, before offcuts.
function steelKg(v,r){
  const kg={track:0,gantry:0};
  parts(v,r).forEach(([,k,q,len,g])=>{kg[g]+=q*len/1000*steelKgm(k)});
  return kg;
}

// Cut list table rows: a header and subtotal for each group.
function cutListRows(v,r){
  const list=parts(v,r);
  let total=0;
  const rows=Object.entries(STEEL_GROUPS).map(([g,title])=>{
    let sub=0;
    const body=list.filter(p=>p[4]===g).map(([n,k,q,len])=>{
      const s=SECTIONS[k]?SECTIONS[k][S[k]]:FIXED_STEEL[k],kg=q*len/1000*s[1];sub+=kg;
      return`<tr><td>${n}</td><td>${s[0]}</td><td class="n">${q}</td><td class="n">${L(len)}</td><td class="n">${M(q*len)}</td><td class="n">${KG(kg)}</td></tr>`;
    }).join('');
    total+=sub;
    return`<tr class="grp"><td colspan="5">${title}</td><td class="n">${KG(sub)}</td></tr>`+body;
  }).join('');
  return{rows,total};
}
