// The photo id connects each step to its model, point of interest and movement.
// Coordinates are in the common 180 × 160 viewBox, independent of screen size.
const focus={
 conserve:[
  ['section',90,34,'lens'],['section',114,43,'trace'],['rest',83,57,'air'],['mirror',85,72,'gloss'],
  ['section',90,68,'lens'],['molar',90,42,'focus'],['section',90,68,'nerve'],['molar',92,42,'gloss'],
  ['gums',93,96,'depth'],['gums',96,103,'lens'],['gums',120,68,'trace'],['gums',90,104,'depth']
 ],
 sensitive:[
  ['ice',84,71,'cold'],['hygiene',119,103,'gloss'],['gums',84,82,'lens'],['section',90,66,'nerve'],['hygiene',124,86,'trace'],
  ['gums',90,100,'lens'],['gums',90,90,'depth'],['bite',83,78,'focus'],['gums',93,88,'trace'],
  ['wisdom',138,95,'scan'],['wisdom',95,76,'lens'],['rest',79,69,'air']
 ],
 care:[
  ['wisdom',130,83,'trace'],['hygiene',120,101,'gloss'],['pressure',52,98,'lens'],['post',90,78,'focus'],
  ['rest',85,70,'air'],['rest',87,61,'air'],['stethoscope',65,90,'pulse'],['rest',81,63,'air'],
  ['gums',42,69,'lens'],['gums',95,85,'depth'],['bite',116,76,'lens'],['bite',81,108,'trace']
 ],
 bone:[
  ['arch',88,63,'trace'],['arch',110,111,'gloss'],['ridge',92,108,'scan'],['ridge',90,76,'trace'],
  ['post',92,72,'seat'],['post',91,100,'focus'],['post',91,62,'seat'],['post',92,107,'scan'],
  ['section',89,36,'lens'],['bite',92,78,'trace'],['post',92,72,'seat'],['pressure',113,63,'pulse']
 ],
 smile:[
  ['front',89,63,'trace'],['front',100,73,'measure'],['shell',109,80,'gloss'],['front',90,90,'lens'],
  ['shade',86,62,'tone'],['shell',93,83,'gloss'],['front',65,79,'trace'],
  ['shade',52,55,'tone'],['front',53,67,'lens'],['front',81,74,'gloss'],['shade',102,50,'tone'],['front',114,78,'gloss']
 ],
 implant:[
  ['molar',94,98,'lens'],['ridge',88,94,'scan'],['base',91,93,'focus'],['post',90,66,'seat'],['hygiene',110,94,'gloss'],
  ['section',89,71,'nerve'],['post',90,70,'seat'],['arch',92,104,'scan'],['parts',90,84,'focus'],['post',97,93,'lens'],
  ['bite',65,81,'lens'],['ridge',87,95,'scan']
 ],
 ortho:[
  ['jaw',130,51,'focus'],['bite',66,76,'measure'],['braces',87,81,'trace'],['aligner',92,93,'fit'],
  ['bite',107,78,'scan'],['aligner',92,93,'trace'],['aligner',88,95,'fit'],['aligner',88,95,'fit'],
  ['jaw',127,51,'focus'],['aligner',90,93,'fit'],['jaw',115,87,'trace'],['jaw',126,53,'scan']
 ],
 guide:{7:['coffee',89,79,'gloss']}
}

// Source plate, cropped rectangle and destination rectangle. All plates have alpha.
const plates={
 'caries-section':[1024,1536],'guide-cutouts':[1254,1254],'dental-motion':[1254,1254],
 'sketch-7':[1293,1217],'sketch-8':[1536,1024],'sketch-9':[1536,1024],
 'sketch-10':[1536,1024],'sketch-11':[1536,1024],'sketch-12':[1448,1086],'veneer-set':[1536,1024]
}
const pieces={
 section:['caries-section',0,0,1024,1536,37,0,106,159],
 molar:['dental-motion',136,20,384,600,42,3,96,150],
 base:['dental-motion',673,667,532,509,36,59,108,102],
 cap:['dental-motion',701,141,468,348,46,3,88,65],
 mirror:['guide-cutouts',836,849,418,405,15,7,150,145],
 bite:['guide-cutouts',0,875,400,378,16,9,148,140],
 stethoscope:['guide-cutouts',400,408,418,426,20,6,140,145],
 coffee:['guide-cutouts',414,843,404,411,19,8,142,144],
 parts:['guide-cutouts',104,418,200,421,56,4,68,147],
 ridge:['sketch-7',0,108,1293,1036,4,11,172,138],
 ice:['sketch-8',56,534,670,488,3,16,174,127],
 gums:['sketch-8',828,0,682,501,3,16,174,128],
 wisdom:['sketch-8',769,530,764,476,1,23,178,111],
 arch:['sketch-9',792,546,720,447,2,25,176,110],
 pressure:['sketch-9',35,518,717,494,2,17,176,122],
 jaw:['sketch-9',65,4,665,496,3,14,174,130],
 rest:['sketch-9',771,2,763,499,0,19,180,118],
 shade:['sketch-10',786,20,733,482,2,19,176,116],
 braces:['sketch-10',63,523,639,492,4,14,172,132],
 shell:['sketch-10',0,0,764,511,2,22,176,118],
 hygiene:['sketch-11',768,512,767,505,0,20,180,119],
 front:['veneer-set',0,0,1536,1024,0,20,180,120],
 row:['sketch-12',26,395,1396,647,1,63,178,83],
 tray:['sketch-12',26,32,1396,490,1,9,178,62.5]
}
// Follow the actual gap between teeth and tray, including the raised molars.
const gap='M0 395 H235 L300 433 L395 490 L570 531 H853 L1030 489 L1180 412 L1240 391 H1448'
function modelDef(model,id){
 const piece=(p,cls='')=>{
  const [plate,left,top,w,h,x,y,width,height]=pieces[p]
  const [sw,sh]=plates[plate]
  const split=p==='tray'||p==='row'
  const clip=split?`clip-path="url(#${id}-${p}-edge)"`:''
  return `<g class="${cls}"><svg x="${x}" y="${y}" width="${width}" height="${height}"
   viewBox="${left} ${top} ${w} ${h}" overflow="hidden">
   <image href="assets/${plate}.webp" width="${sw}" height="${sh}" ${clip}/></svg></g>`
 }
 const markup=model==='post'?piece('base')+piece('cap','seating-crown'):
  model==='aligner'?piece('row')+piece('tray','seating-tray'):piece(model)
 return `<g id="${id}-${model}">${markup}</g>`
}

// Short labels name the visible subject. The full step title stays in the reading list.
const subjects={
 conserve:['충치의 깊이','남길 수 있는 부분','치료 중 긴장','치료 후 변화','치아 속 신경','치아 격리','신경관의 모양','치아를 감싸는 보철물','치아와 잇몸 사이','뿌리 주변 치석','치료 후 잇몸','잇몸 틈의 깊이'],
 sensitive:['시림이 시작된 곳','가벼운 시림','패인 부분','시림이 오래간다면','칫솔질과 씹는 힘','드러난 치아 뿌리','치아와 잇몸 경계','이를 가는 습관','잇몸선의 변화','사랑니의 방향','옆 어금니와의 거리','치료 전 긴장'],
 care:['잇몸 속 사랑니','발치 후 관리','복용 중인 약','몸 상태와 회복','치료 전 걱정','진정 깊이','호흡과 맥박','치료 후 휴식','틀니를 받칠 치아','치료가 필요한 곳','틀니의 종류','잇몸에 닿는 부분'],
 implant:['치아의 뿌리','치아가 놓일 자리','잇몸과 뼈의 회복','맞춤 보철물','보철물 주변','자연치아의 상태','잇몸뼈와 씹는 면','먼저 치료할 곳','항목별 예상 비용','보철물과 잇몸','남아 있는 치아','남아 있는 잇몸뼈'],
 bone:['치아의 위치와 모양','임시치아의 맞물림','잇몸뼈의 높이와 폭','뼈가 부족한 부분','완성될 치아의 위치','보철물 주변','흔들리는 부위','뼈의 변화','주변 치아의 상태','치아 사이 공간','재치료 범위','혈압과 혈당'],
 smile:['앞니와 잇몸선','앞니의 비율','미리 보는 모양','세라믹이 놓일 자리','앞니 끝의 투명감','씹을 때 닿는 부분','접착한 자리','현재 치아색','치아와 잇몸 상태','잇몸 보호','색 변화와 시림','주변 치아와의 조화'],
 ortho:['위아래 맞물림','치아가 움직일 공간','교정장치','치아 위치 유지','교정 전 치열','치아의 이동 경로','투명장치','장치가 뜨는 곳','턱관절 주변','턱관절 보호 장치','씹는 근육','턱관절의 움직임'],
 guide:{7:'미백 후 생활 습관'}
}
const callouts={
 'conserve-2':'충치가 생긴 곳과 건강한 치아 조직의 경계를 살펴요.',
 'conserve-7':'뿌리 안쪽의 가느다란 길이 어디서 휘어지는지 살펴요.',
 'conserve-9':'잇몸에서 피가 나거나 깊게 패인 곳을 찾아요.',
 'conserve-12':'이전 검사와 비교해 틈이 다시 깊어졌는지 확인해요.',
 'sensitive-1':'치아가 닳았는지, 잇몸이 내려갔는지 구분해요.',
 'sensitive-4':'치아 속 신경이 회복될 가능성을 살펴요.',
 'sensitive-7':'치아와 잇몸 중 어느 쪽을 치료해야 할지 살펴요.',
 'sensitive-11':'사랑니 때문에 옆 치아가 상하지 않았는지 봐요.',
 'implant-1':'남은 뿌리와 잇몸뼈가 치아를 지탱할 수 있는지 봐요.',
 'implant-2':'씹는 힘을 고려해 어디에 몇 개를 심을지 정해요.',
 'implant-8':'지금 치료할 곳과 지켜봐도 되는 곳을 나눠요.',
 'implant-9':'제품과 보철물, 뼈이식 비용을 구분해 설명해요.',
 'implant-11':'각 치아의 손상 정도와 받쳐 주는 잇몸을 살펴요.',
 'bone-1':'위아래 치아가 어디에서 맞물릴지 먼저 살펴요.',
 'bone-5':'치아가 놓일 자리에서 뼈를 얼마나 보강할지 정해요.',
 'bone-7':'문제가 생긴 부분만 손볼 수 있는지 확인해요.',
 'bone-10':'옆 치아의 기울기와 씹을 때의 맞물림을 확인해요.',
 'care-4':'한 번에 수술하기 부담스럽다면 일정을 나눠요.',
 'care-7':'수술 중 내쉬는 숨도 장비로 확인해요.',
 'care-9':'남은 치아 중 틀니를 지탱할 수 있는 치아를 찾아요.',
 'smile-3':'웃을 때 길거나 커 보이는 부분을 함께 찾아요.',
 'smile-5':'잇몸 가까이부터 치아 끝까지 색을 나눠 살펴요.',
 'smile-11':'미백 도중에도 시린 정도를 확인해요.',
 'ortho-2':'어느 치아를 얼마나 옮길지 짚어 드려요.',
 'ortho-8':'치아와 장치 사이에 틈이 생기는지 확인해요.',
 'ortho-11':'이를 악물 때 어느 부위가 아픈지 살펴요.'
}

function instruments(id){
 return `<clipPath id="${id}-row-edge"><path d="${gap} V1086 H0Z"/></clipPath>
  <clipPath id="${id}-tray-edge"><path d="${gap} V0 H0Z"/></clipPath>
  <linearGradient id="${id}-steel" x1="0" y1="0" x2="1" y2=".65">
   <stop stop-color="#47372c"/><stop offset=".12" stop-color="#c9bcae"/><stop offset=".29" stop-color="#fffef9"/>
   <stop offset=".4" stop-color="#8e8077"/><stop offset=".55" stop-color="#3b332d"/>
   <stop offset=".7" stop-color="#bba998"/><stop offset=".9" stop-color="white"/><stop offset="1" stop-color="#685649"/>
  </linearGradient>
  <linearGradient id="${id}-glass" x2=".35" y2="1">
   <stop stop-color="#fff" stop-opacity=".72"/><stop offset=".33" stop-color="white" stop-opacity="0"/>
   <stop offset=".8" stop-color="#cb853b" stop-opacity=".04"/><stop offset="1" stop-color="#753f28" stop-opacity=".18"/>
  </linearGradient>
  <linearGradient id="${id}-light">
   <stop stop-color="#fff" stop-opacity="0"/><stop offset=".54" stop-color="#fff" stop-opacity=".6"/>
   <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <clipPath id="${id}-lens"><circle r="27"/></clipPath>
  <g id="${id}-rim">
   <g transform="rotate(37)" fill="url(#${id}-steel)">
    <rect x="-3.7" y="28" width="7.4" height="13" rx="2" stroke="#77615a" stroke-width=".7"/>
    <rect x="-6" y="35" width="12" height="47" rx="5" stroke="#795f49" stroke-width=".7"/>
    <path d="M-5 40H5M-5 43H5M-5 46H5M-5 49H5" stroke="#715b4e" stroke-opacity=".56"/>
   </g>
   <circle r="28" fill="url(#${id}-glass)" stroke="#45312a" stroke-width="5.3"/>
   <circle r="28" stroke="url(#${id}-steel)" stroke-width="4" fill="none"/>
   <path d="M-22 -8 Q-17 -22 0 -23" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-linecap="round" fill="none"/>
  </g>`
}
function accent(ref,id,x,y,type){
 const at=body=>`<g transform="translate(${x} ${y})">${body}</g>`
 if(type==='lens'){
  // Move the sample area opposite the lens, before applying magnification.
  return at(`<g class="lens-move">
    <g clip-path="url(#${id}-lens)">
     <g transform="scale(1.68)"><g class="lens-sample"><use href="#${ref}" x="${-x}" y="${-y}"/></g></g>
    </g>
    <use href="#${id}-rim"/>
   </g>`)
 }
 if(type==='nerve')return `<g class="canal-path" fill="none" stroke-linecap="round">
  <path pathLength="1" d="M87 67 Q75 61 72 75 C63 98 54 116 67 149"/>
  <path pathLength="1" d="M87 67 Q98 61 101 75 C113 98 110 126 97 149"/>
 </g>`
 if(type==='tone')return `<path class="shade-curve" d="M20 71Q86 -2 159 64" pathLength="1" stroke="#ba6025" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
 if(type==='air'||type==='pulse')return `<g class="breath-trace" fill="none" stroke-linecap="round">
  <path pathLength="1" d="${type==='air'?'M4 111q10 0 15 -9t15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0':'M8 106h30l8 -7 7 7h12l7 11 9 -35 10 44 9 -23 8 3h18q9 -18 18 0h28'}"/>
 </g>`
 if(type==='seat'||type==='fit')return ''
 if(type==='measure')return at(`<g class="measure-line" fill="none" stroke="#8e4829" stroke-width="1.4">
   <path pathLength="1" d="M-42 0H42"/><path d="M-42 -6v12M42 -6v12"/></g>`)
 if(type==='depth')return at(`<g class="measure-line" fill="none" stroke="#964616" stroke-width="1.6">
   <path pathLength="1" d="M2 -41L-7 10"/><path d="M-3 -42l10 2M-12 9l10 2"/></g>`)
 if(type==='gloss'||type==='scan'){
  return `<g mask="url(#${ref}-silhouette)">
   <g class="${type==='scan'?'scan-light':'sweep-light'}">
    <path d="M-52 -10h48v185h-48z" fill="url(#${id}-light)"/>
    ${type==='scan'?'<path d="M-24 0v160" stroke="white" stroke-width="1.6"/>':''}
   </g>
  </g>`
 }
 return at(`<g class="inspection-point kind-${type}">
    <circle r="13" class="echo"/><circle r="5" class="contact"/>
  </g>`)
}
function drawProcess(steps,id){
 const views=steps.map(([,,step])=>{
  const [key,n]=step.photo?.split('-')||[]
  return focus[key]?.[n-1]||['mirror',85,72,'gloss']
 })
 const models=[...new Set(views.map(([model])=>model))]
 const defs=models.map(model=>{
  const ref=id+'-'+model
  const mask=views.some(([name,,,effect])=>name===model&&['scan','gloss'].includes(effect))
  return modelDef(model,id)+(mask?`<mask id="${ref}-silhouette" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="160"><use href="#${ref}"/></mask>`:'')
 }).join('')
 const shots=views.map(([model,x,y,effect],i)=>{
  const ref=id+'-'+model
  const layers=['post','aligner'].includes(model)
   ?modelDef(model,id).replace(`id="${ref}"`,''):`<use href="#${ref}"/>`
  return `<g class="anatomy-view${i?'':' is-current'}" data-action="${effect}">
    ${layers}${accent(ref,id,x,y,effect)}
   </g>`
 }).join('')
 const notes=steps.map(([name,,step],i)=>{
  const [sheet,n]=step.photo?.split('-')||[]
  const subject=subjects[sheet]?.[n-1]||step.title||name
  return `<div class="anatomy-note${i?'':' is-current'}" data-delay="${step.seconds||5}">
  <div class="anatomy-label"><span>${String(i+1).padStart(2,'0')}</span>${subject}</div>
  <p>${callouts[step.photo]||step.summary}</p>
 </div>`
 }).join('')
 return `<div class="anatomy-art"><svg viewBox="0 0 180 160" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
   <defs>${defs}${instruments(id)}</defs>${shots}
  </svg></div>
  <div class="anatomy-notes">${notes}</div>`
}

// A diagram only runs while visible. Opening a written step pins that step.
export function connectDiagrams(container,groups,signal){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const diagrams=[...container.querySelectorAll('.anatomy')]
 for(const [index,el] of diagrams.entries()){
  const article=el.closest('.journey')
  const steps=[...article.querySelectorAll('.journey-step')]
  el.innerHTML=drawProcess(groups[index][1],'anatomy-'+index)
  const shots=[...el.querySelectorAll('.anatomy-view')]
  const notes=[...el.querySelectorAll('.anatomy-note')]
  let active=0,visible=!window.IntersectionObserver,timer
  function select(i){
   active=i
   for(const [n,step] of steps.entries()){
    shots[n].classList.toggle('is-current',n===i)
    notes[n].classList.toggle('is-current',n===i)
    step.classList.toggle('showing-model',n===i)
   }
   sync()
  }
  function sync(){
   clearTimeout(timer)
   const running=visible&&!document.hidden&&!reduce.matches&&!container.ownerDocument.querySelector('dialog[open]')
   el.classList.toggle('in-view',running)
   if(running&&steps.length>1&&!steps.some(s=>s.open)){
    timer=setTimeout(()=>select((active+1)%steps.length),Number(notes[active].dataset.delay)*1000)
   }
  }
  const observer=window.IntersectionObserver&&new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting&&entry.intersectionRatio>=.36
   sync()
  },{threshold:[0,.36],rootMargin:'-66px 0px 0px'})
  observer?.observe(el)
  steps.forEach((step,i)=>step.addEventListener('toggle',()=>{
   const open=step.open?i:steps.findIndex(s=>s.open)
   if(open>=0)select(open)
   else sync()
  },{signal}))
  const modal=container.ownerDocument.querySelector('dialog')
  const modals=new MutationObserver(sync)
  if(modal)modals.observe(modal,{attributes:true,attributeFilter:['open']})
  document.addEventListener('visibilitychange',sync,{signal})
  reduce.addEventListener('change',sync,{signal})
  signal.addEventListener('abort',()=>{
   clearTimeout(timer)
   observer?.disconnect()
   modals.disconnect()
  },{once:true})
  select(0)
 }
}
