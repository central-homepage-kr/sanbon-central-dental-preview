// Both entry points use the same public FAQ and symptom vocabulary.
// No search text is transmitted to the server.
export const normalize = s => s.toLowerCase().replace(/[^가-힣a-z0-9]/g,'');
const featured = ['decay/q6','health/q2','braces/q1','implant/q1','decay/q1','gum/q1','jaw/q1','sensitive/q1','sleep/q1'];
const generic = new Set(['나요','어요','해요','까요','는데','있어','해도','어도','제가','싶어','할수','하나','일까','이래','아야','있나','해야','있을','되는','있습','인가','이면','하고','하죠','많이','있고']);

function preview(answer) {
  const parts=answer.trim().replace(/^→\s*/,'').split(/\n+/);
  let lead=parts[0];
  if (lead.length<12 && parts[1]) lead+=' '+parts[1];
  if (lead.length>132) lead=lead.split(/(?<=[.!?])\s/)[0];
  return lead;
}

// Match the most specific concern before scoring shared terms like '임플란트'.
const intents = [
  ['health/q3', /항암|암치료|암수술/],
  ['health/q4', /골다공|항응고|아스피린|혈액순환|혈전|먹는약|약을먹|약복용|약을끊/],
  ['health/q1', /^(지병|기저질환|전신질환)/],
  ['health/q2', /당뇨|고혈압|혈당|혈압|고령|나이가많|어르신|[6789]\d(?:대|세|살)/],
  ['redo/q2', /주위염|부었|염증|붓고|피가나/],
  ['redo/q1', /흔들|풀려|빠졌/],
  ['sensitive/q1', /시려|시린|시리|차가운|찬물|시림/],
  ['jaw/q2', /턱.*(?:아파|통증)|두통/],
  ['gum/q4', /스케일링|치석/],
  ['gum/q1', /피가|피나|양치|부었|붓|출혈/],
  ['jaw/q1', /소리|딱/],
  ['jaw/q3', /벌어|벌리|벌릴/],
  ['jaw/q5', /이갈이|악물|이를갈/],
  ['decay/q7', /신경치료.*(?:누가|전문의)|전문의.*신경치료/],
  ['decay/q6', /^(?:신경치료|신경치료꼭|신경치료피할수)/],
  ['decay/q4', /레진|재료/],
  ['decay/q2', /안아픈|안아파|안아프/],
  ['braces/q2', /발치|뽑/],
  ['braces/q1', /앞니|부분교정/],
  ['clear/q2', /앞니|덧니|삐뚤/],
  ['bone/q2', /부족|뼈가없|잇몸뼈/],
  ['dentures/q2', /빠지|빠져|흔들|헐거|들썩/]
];

export function createIndex({finder,names,doctors}, {services}) {
  const team=new Map(doctors.map(d=>[d.id,d]));
  const pages=[], entries=[];
  for(const [id,keywords] of Object.entries(finder.keywords)){
    if(id==='profiles'){
      entries.push({id,name:names[id],info:true,terms:[names[id],...keywords].map(normalize),questions:[]});
      continue;
    }
    const page=services[id];
    if(!page?.faq || !/^[a-z0-9-]+$/.test(id)) continue;
    const name=finder.labels[id] || names[id];
    const info=page.presentation==='statement' || id==='doctors' || id==='centers';
    entries.push({id,name,info,terms:[name,...keywords].map(normalize),questions:page.faq.map(r=>normalize(r.question))});
    if(info) continue;
    for(const row of page.faq){
      if(!/^q\d+$/.test(row.id)) continue;
      const q=row.searchTitle||row.question.replace(/\s+/g,' ').replace(/^“|”$/g,'');
      const authors=row.doctors.map(id=>team.get(id)).filter(d=>d && /^[a-z0-9-]+$/.test(d.id));
      pages.push({key:id+'/'+row.id,id,name,q,authors,lead:preview(row.answer),
        text:normalize(q),original:normalize(row.question),section:normalize(name)});
    }
  }
  const order=new Map(featured.map((id,i)=>[id,i]));
  const initial=pages.slice().sort((a,b)=>(order.get(a.key)??featured.length)-(order.get(b.key)??featured.length));
  // The treatment noun identifies a family. More specific concerns rank above it.
  const priorities = Object.entries(finder.priority).map(([id,words])=>[id,words.map(normalize)]);
  function specificPages(q) {
    const implant=/임플란|인플란|임플런|임프란|임플란트|이식립|이를심|치아를심/.test(q);
    const result=new Map();
    priorities.forEach(([id,words],i)=>{
      if(!words.some(w=>q.includes(w)))return;
      if(!implant && id!=='health')return;
      if(id==='health' && !implant && /교정|미백|사랑니|잇몸치료|충치/.test(q))return;
      if(id==='redo' && /치아가빠|이가빠|이빨이빠|빠진이|빠진치아/.test(q) && !/재수술|다시심/.test(q))return;
      result.set(id,400-i*40);
    });
    if(implant && /[6789]0대|[6789][0-9](?:세|살)/.test(q))result.set('health',400);
    return result;
  }
  function score(entry,q) {
    let best=0;
    for(const term of entry.terms){
      if (q===term) return 200+term.length;
      if (q.includes(term)) best=Math.max(best,32+term.length*7);
      else if(term.includes(q)) best=Math.max(best,14+q.length);
      else if(q.length>=3 && term.length>=3){
        let pairs=0;
        for(let i=1;i<term.length;i++) if(q.includes(term.slice(i-1,i+1))) pairs++;
        if(pairs>=2 && pairs>=.48*(term.length-1)) best=Math.max(best,12+4*pairs);
      }
    }
    if(q.length>1 && entry.questions.some(t=>t.includes(q))) best=Math.max(best,21+q.length);

    if (entry.id==='gum' && /잇몸/.test(q) && /피|시큰|붓|아프|부었|염증/.test(q)) best+=35;
    if (entry.id==='jaw' && /턱/.test(q) && /소리|딱|아파|통증|벌리/.test(q)) best+=35;
    return best;
  }
  return function search(value){
    const term=normalize(value);
    if(!value.trim())return {rows:initial,topics:[]};
    if(!term)return {rows:[],topics:[]};
    const preferred=specificPages(term);
    const matches=entries.map(entry=>({entry,points:preferred.get(entry.id)||score(entry,term)}))
      .filter(m=>m.points>0).sort((a,b)=>b.points-a.points);
    const best=matches[0]?.points || 0;
    const relevant=matches.filter(m=>m.points>=Math.max(15,best*.6));
    const topics=relevant.filter(m=>m.entry.info && m.points>=32).map(m=>m.entry);
    const selected=new Set(relevant.filter(m=>!m.entry.info).map(m=>m.entry.id));
    const pairs=new Set();
    for(let i=1;i<term.length;i++){
      const pair=term.slice(i-1,i+1);
      if(!generic.has(pair))pairs.add(pair);
    }
    const ranked=[];
    const intent=intents.find(([key,re])=>selected.has(key.split('/')[0]) && re.test(term))?.[0];
    for(const row of pages){
      const exact=row.text===term || row.original===term;
      if(!exact && best>=32 && !selected.has(row.id))continue;
      let points=selected.has(row.id)?20:0;
      if(exact)points+=1000;
      else if(row.text.includes(term)||row.original.includes(term))points+=90;
      else if(row.section.includes(term))points+=35;
      for(const pair of pairs){
        if(row.text.includes(pair))points+=6;
        else if(row.section.includes(pair))points+=2;
      }
      if(!intent && selected.has(row.id) && row.key.endsWith('/q1') && row.section.includes(term))points+=65;
      if(row.key===intent)points+=row.key==='decay/q6'?35:170;
      if(term.includes('신경치료') && row.id==='decay' && !row.text.includes('신경치료') && !exact)continue;
      if(points>0)ranked.push({row,points});
    }
    ranked.sort((a,b)=>b.points-a.points);
    return {rows:ranked.filter(m=>m.points>=ranked[0].points*.25).map(m=>m.row),topics};
  };
}

