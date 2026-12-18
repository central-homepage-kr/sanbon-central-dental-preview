export function mountGuide(data, home) {
const {menu,names,qa,flow,guide,compare,gums,jaw,life,docs,responders,readingKeys,answerPhotos,contact:contactInfo}=data;
const {mapURL,address,phone}=contactInfo;
const $=s=>document.querySelector(s);
const main=$('main'), header=$('header'), modal=$('dialog'), shade=$('#shade');
const file=n=>'assets/'+n;
const pic=(n,alt,cls='',lazy=true)=>`<img class="${cls}" src="${file(n==='kang'?'kang-profile.png':n+'.webp')}" alt="${alt}" ${lazy?'loading="lazy"':''} decoding="async">`;
const icon=(n,sz=24)=>`<svg width="${sz}" height="${sz}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${({
calendar:'<rect x="3" y="4.8" width="18" height="16.5" rx="2"/><path d="M7.5 2.3v5m9-5v5M3 10.2h18M9 15.4l2 2 4-4"/>',
hamburger:'<path d="M2 5h20M2 12h20M2 19h20"/>',
close:'<path d="M4 4l16 16M20 4 4 20"/>',
plus:'<path d="M4 12h16M12 4v16"/>',
chevron:'<path d="m6 9 6 6 6-6"/>',
right:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
phone:'<path d="M5 3h3l2 5-2.5 2.2a15 15 0 0 0 6.3 6.3L16 14l5 2v3c0 1.7-1.5 2.7-3.3 2.2A20.5 20.5 0 0 1 2.8 6.3C2.4 4.5 3.3 3 5 3Z"/>',
pin:'<circle cx="12" cy="10" r="2.7"/><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>',
list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2"/>',
})[n]}</svg>`;
let current='', group=0, center=0, bite=0, pinned=false, leaveTimer;
const topIds=['doctors','decay','guide','veneer','warranty'];
const parent=k=>({jaw:'wisdom',sensitive:'decay',sleep:'implant',guide:'implant'})[k]||k;
const isActive=k=>k===current || (k==='wisdom'&&current==='jaw');
const logo=()=>`<a href="${home}" class="logo" aria-label="산본중심치과 홈"><span class="clinic-mark" aria-hidden="true"></span></a>`;
const navLink=(k,label=names[k])=>k==='-'?`<span class="divider">${names[k]}</span>`:`<a href="#${k}" ${isActive(k)?'aria-current="page"':''}>${label}</a>`;
const sublinks=m=>[...m.ids,...(m===menu[1]?['sensitive']:m===menu[2]?['sleep']:[])].map(k=>navLink(k)).join('');
const jump=(id,title)=>`<button class="light-btn" data-jump="${id}">${title}</button>`;
const book=(txt='진료 예약',cls='primary')=>`<button data-book class="${cls}">${icon('calendar',20)}${txt}</button>`;
const navScreen=()=>matchMedia('(min-width:981px)').matches;
const outside=(url,txt,cls='')=>`<a href="${url}" class="${cls}" rel="noopener noreferrer" target="_blank">${txt}</a>`;
function buildHeader(){
  header.innerHTML=`<div class="bar">${logo()}<nav id="gnb" aria-label="주 메뉴">${menu.map((m,i)=>`<a href="#${topIds[i]}" data-group="${i}" aria-controls="mega" aria-expanded="false">${m.label}</a>`).join('')}</nav><div class="tools">${book('진료 예약','book')}<button id="all" class="plain" aria-label="전체 메뉴" aria-expanded="false">${icon('hamburger',27)}</button></div></div>
  <div id="mega" hidden><div class="mega-grid"></div></div>`;
  $('#gnb').addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&e.target.closest('a')) openMega()});
  header.addEventListener('mouseenter',()=>clearTimeout(leaveTimer));
  header.addEventListener('mouseleave',()=>{if(!pinned)leaveTimer=setTimeout(closeMega,210)});
  header.addEventListener('focusout',()=>setTimeout(()=>{if(!header.contains(document.activeElement))closeMega()},0));
  $('#gnb').addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();openMega();$('.mega-grid').children[+e.target.dataset.group]?.querySelector('a')?.focus()}
  });
  $('#all').onclick=()=>{if(navScreen()){if(!$('#mega').hidden){closeMega();return}openMega(true)}else drawer()};
  document.addEventListener('clinic-finder-open',closeMega);
  shade.onclick=closeMega;
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#mega').hidden){closeMega();$('#all').focus()}});
}
function refreshMenu(){
  document.querySelectorAll('#gnb [data-group]').forEach((el,i)=>el.classList.toggle('here',i===group));
  $('.mega-grid').innerHTML=menu.map((m,i)=>`<div class="m-col" data-column="${i}">${sublinks(m)}</div>`).join('');
}
function openMega(lock=false){
  if(!navScreen())return;
  clearTimeout(leaveTimer);pinned=pinned||lock;
  $('#mega').hidden=shade.hidden=false;
  $('#all').innerHTML=icon('close',27);
  header.querySelectorAll('#gnb [aria-expanded], #all:not([aria-haspopup])').forEach(e=>e.setAttribute('aria-expanded','true'));
  $('#all').setAttribute('aria-label','전체 메뉴 닫기');
}
function closeMega(){
  clearTimeout(leaveTimer);pinned=false;
  $('#mega').hidden=shade.hidden=true;
  $('#all').innerHTML=icon('hamburger',27);
  header.querySelectorAll('#gnb [aria-expanded], #all:not([aria-haspopup])').forEach(e=>e.setAttribute('aria-expanded','false'));
  $('#all').setAttribute('aria-label','전체 메뉴');
}
function showModal(title,body,cls=''){
  closeMega();modal.className=cls;
  modal.innerHTML=`<div class="dialog-head"><h2 id="dialogTitle">${title}</h2>${cls==='qa-dialog'?readerButton():''}<button class="plain" data-close aria-label="닫기">${icon('close',26)}</button></div>${body}`;
  if(!modal.open)modal.showModal();
  document.body.classList.add('locked');modal.scrollTop=0;
}
function drawer(){
  showModal('전체 메뉴',`<nav aria-label="전체 메뉴">${menu.map((m,i)=>`<details ${i===group?'open':''}><summary>${m.label}${icon('plus',20)}</summary>${i===2?navLink('guide','고민별 진료 찾기'):''}${sublinks(m)}</details>`).join('')}</nav>${book()}`,'drawer');
}
function reserve(){
  showModal('진료 예약 및 문의',`<a class="tel" href="tel:${phone.replaceAll("-","")}">${icon('phone',25)}${phone}</a><div class="reservations">${outside(contactInfo.booking,'네이버 예약','primary naver-booking')}<a href="tel:${phone.replaceAll("-","")}" class="light-btn">전화 예약</a></div>
    <section class="info"><h3>진료시간</h3><dl>${contactInfo.hours.map(([day,time])=>`<dt>${day}</dt><dd>${time}</dd>`).join('')}</dl><p>${contactInfo.note.join('<br>')}</p></section>
    <section class="info"><h3>오시는 길</h3><p>${address}<br>4호선 산본역 3번 출구 육교 앞</p>${outside(mapURL,icon('pin',18)+' 네이버 지도','text-btn')}</section>`)
}
function footer(){
  $('#foot').innerHTML=`<div class="wrap foot-row"><div>${logo(true)}<p>산본중심치과의원 <i></i> 대표원장 강명범 <i></i> 사업자등록번호 708-58-00920</p>
  <p>${address}　${outside(mapURL,'지도 보기')}</p>
     <details class="cavity-sources">
      <summary>치아 사진 출처</summary>
      <p>연구용으로 촬영한 발치 치아입니다. 치아별 설명은 가상의 진료 상황이며, 사진 속 치아의 진단이나 치료 기록이 아닙니다.</p>
      <p>© 2021 D. L. Duong 외, <a href="https://www.mdpi.com/2075-4418/11/7/1136#diagnostics-11-01136-f002" target="_blank" rel="noopener noreferrer">Diagnostics 11(7), 1136, 그림 2</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · 일부 발췌, 화면 밝기와 색감 조정</p>
     </details>
  </div>
  <div class="foot-right"><a href="tel:${phone.replaceAll("-","")}">${phone}</a><p>${outside(contactInfo.talk,'네이버 톡톡')}<i></i>${outside(contactInfo.kakao,'카카오톡 상담')}</p></div></div>`;
}
const groups=(items,cls='links')=>`<div class="${cls}">${items.map(k=>navLink(k)).join('')}</div>`;
const eyebrow=s=>`<div class="eyebrow">${s}</div>`;
const bodyText=s=>s.split('\n').filter(Boolean).map(p=>`<p>${p}</p>`).join('');
const titles={doctors:'lobby',profiles:'lobby',centers:'center',decay:'conserve',sensitive:'check',gum:'care',wisdom:'wisdom',jaw:'wisdom',guide:'operation',implant:'operation',full:'surgical',bone:'ct',redo:'operation',health:'consult',dentures:'lab',sleep:'sleep',veneer:'clinic',white:'clinic',braces:'scan',clear:'scan',warranty:'hall',lifelong:'care'};
function heading(k){
  const links=menu[group].ids.filter(id=>id!=='-');
  const implants=group===2;
  if(implants)links.push('sleep','guide');
  if(!links.some(isActive))links.push(k);
  const tab=id=>id==='guide'?'고민별 진료 찾기':implants?names[id].replaceAll(' · ','·'):names[id];
  const category=implants
    ? `<button type="button" class="sub-category" data-implant-toggle aria-controls="care-tabs" aria-expanded="false">
         <span>${menu[group].label}</span><span class="current-tab">${tab(k)}</span>${icon('chevron',24)}
       </button>`
    : `<div class="sub-category" aria-hidden="true">${menu[group].label}</div>`;
  return `<div class="hero"><div class="hero-photo">${pic(titles[k],'','',false)}</div><div class="hero-copy"><span lang="en">SANBON CENTRAL DENTAL CLINIC</span><div class="photo-name">${topic(k)}</div></div></div>
  <nav aria-label="${menu[group].label} 하위 메뉴" class="subnav">
    ${category}
    <div id="care-tabs" class="sub-inner g${group}">${links.map(id=>navLink(id,tab(id))).join('')}</div>
  </nav>`;
}


function profile(i){
  const [s,n,r,job,spec,,cv,subjects]=docs[i];
  showModal(n+' '+r,`<p class="modal-label">${spec}<br>${job}</p><h3>주요 약력 및 학회 활동</h3>
  <ul class="cv">${cv.map(x=>`<li>${x}</li>`).join('')}</ul><h3>관련 진료</h3>${groups(subjects)}`,'profile');
}
// The selected doctor owns both the introductory copy and the related Q&A.
const profileOrder=(data.profileIntro?.order || []).filter(id=>data.doctorStories[id] && docs.some(d=>d[0]===id));
let selectedDoctor=profileOrder[0];
function profilePerspectives(){
 const index=docs.findIndex(d=>d[0]===selectedDoctor);
 const [id,name,position,job,specialty]=docs[index];
 const {headline,description,question,target}=data.doctorStories[id];
 return `<article class="doctor" data-physician="${id}">
    <div class="profile-cover">
     <button class="portrait" type="button" aria-label="${name} ${position} 약력 보기" data-profile="${index}" aria-haspopup="dialog">${pic(id,'','',false)}</button>
     <div class="profile-credit">
      <div class="specialist-field">${specialty}</div>
      <h2 class="specialist-name">${name} <span>${position}</span></h2>
      <p>${job}</p>
      <button type="button" class="cv-btn" data-profile="${index}" aria-haspopup="dialog">전체 약력 보기 ${icon('plus',15)}</button>
     </div>
    </div>
    <div class="specialist-text">
      <h3><span>${headline[0]}</span> <span>${headline[1]}</span></h3>
      <p>${description}</p>
      <a class="specialist-question" href="#${target}"><b aria-hidden="true">Q.</b><span>${question}</span>${icon('right',18)}</a>
    </div>
  </article>`;
}
function doctors(){
 const {heading,intro,closing,team}=data.profileIntro;
 return `<section class="profile-story" aria-label="의료진 소개"><div class="wrap doctors">
   <div class="profile-intro">
    <h1 class="profiles-heading">${heading.slice(0,-1).map(line=>`<span>${line}</span>`).join('')}<strong>${heading.at(-1)}</strong></h1>
    <p>${intro}</p>
   </div>
   <div class="profile-people" role="group" aria-label="원장별 전문 분야 보기">
    ${profileOrder.map(id=>{
      const [name,position]=byDoctor[id];
      return `<button type="button" data-person="${id}" aria-pressed="${selectedDoctor===id}" aria-controls="perspectives">
       <b>${name} <span>${position}</span></b><small>${data.doctorStories[id].field}</small>
      </button>`;
    }).join('')}
   </div>
   <div id="perspectives" aria-live="polite">${profilePerspectives()}</div>
   <div class="profile-team">
     <h2>${closing}</h2><p>${team}</p>
     <div class="profile-next"><a href="#doctors">증상별 담당의 찾기 ${icon('right',18)}</a><a href="#centers">전문센터 둘러보기 ${icon('right',18)}</a></div>
   </div>
  </div></section>`;
}
// Each photo opens a patient question from the published treatment guide.
const centers=data.centerStories || [];
let centerScene=0;
const centerIndex=()=>Number(centers[center].id.slice(1))-1;
function centerPanel(){
 const {name,scenes,path,links}=centers[center];
 const story=scenes[centerScene];
 const [key,ref]=story.target.split('/');
 const team=responders[key][Number(ref.slice(1))-1];
 const portraits=team.map(id=>pic(id,'','',false)).join('');
 const authors=team.map(id=>byDoctor[id][0]).join(' · ');
 const title=name+'센터';
 return `<div class="tour-visual">
   <div class="tour-shot">
    ${pic(story.photo,story.alt,'tour-photo',false)}
    <div class="tour-head">
     <span class="tour-name">${title}</span>
     <h1 id="qaTitle">${story.lead}<strong>${story.question}</strong></h1>
    </div>
    <button type="button" class="tour-expand" data-enlarge-scene aria-label="사진 크게 보기" aria-haspopup="dialog">
     <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/></svg>
    </button>
   </div>
   <div class="tour-scenes" role="group" aria-label="${title} 질문 선택">
    ${scenes.map((s,i)=>`<button type="button" data-center-scene="${i}" aria-pressed="${centerScene===i}" aria-label="${s.label}, ${s.lead} ${s.question}">${pic(s.photo,'','',false)}<span>${s.label}</span></button>`).join('')}
   </div>
  </div>
  <div class="tour-info">
   <div class="tour-reply">
    <div class="tour-author"><span>${portraits}</span><b>${authors} 원장</b></div>
    <p>${story.summary}</p>
    <a class="tour-full" href="#${story.target}">담당의 답변 더 보기 ${icon('right',18)}</a>
   </div>
   <div class="tour-route">
    <div><h2>진료 순서</h2>${askTarget(centerIndex(),'tour-details',`센터 안내 ${icon('plus',15)}`)}</div>
    <ol>${path.map(s=>`<li>${s}</li>`).join('')}</ol>
    <p>검사와 진료 순서는 구강 상태에 따라 달라질 수 있습니다.</p>
   </div>
   <nav class="tour-links" aria-label="${title} 관련 진료">${links.map(k=>navLink(k,(k==='guide'?'고민별 진료 찾기':names[k])+icon('right',14))).join('')}</nav>
  </div>`;
}
function centerPage(){
 return `<section id="faq" data-service="centers" class="center-tour" aria-label="분야별 전문센터">
 <div class="tour-shell">
  <div class="tour-picker" role="group" aria-label="전문센터 선택">
   ${centers.map(({name},i)=>`<button type="button" data-center="${i}" aria-pressed="${i===center}" aria-controls="centerPanel">${name}</button>`).join('')}
  </div>
  <div id="centerPanel" aria-live="polite">${centerPanel()}</div>
  <div class="tour-help">
   ${askTarget(0,'tour-find',`어느 센터로 가야 할지 모르겠어요 ${icon('right',18)}`)}
   <button type="button" data-floor aria-haspopup="dialog">${icon('pin',18)} 원내 안내도 ${icon('plus',16)}</button>
  </div>
 </div></section>`;
}
function selectCenter(i,scene=0){
 center=i;
 centerScene=scene;
 document.querySelectorAll('[data-center]').forEach((el,n)=>el.setAttribute('aria-pressed',n===i));
 $('#centerPanel').innerHTML=centerPanel();
}
function tooth(mode,i){
  const g=mode==='gum', d=mode==='decay', c=mode==='center';
  const b=g?[84,97,111,128][i]:85, y=g?[61,65,74,86][i]:65;
  const color=g?['#e9a7a2','#e99388','#dc8176','#d26961'][i]:'#e8b6a9';
  const hole=['M69 21Q80 22 91 21Q79 36 69 21','M68 21Q80 22 92 21Q91 32 100 38Q82 50 63 38Z','M67 21Q80 22 94 21Q91 33 105 43Q89 48 80 56Q71 44 56 43Z','M66 20Q79 23 94 20L102 45Q87 49 80 72Q72 51 57 45Z'];
  return `<svg viewBox="0 0 160 162" class="tooth" aria-hidden="true">
   <path d="M3 ${y+7} Q35 ${y-4} 47 ${y} L113 ${y} Q134 ${y-4} 157 ${y+6}V155H3Z" fill="${color}"/>
   <path d="M3 ${b} Q24 ${b+5} 46 ${b} H114 Q133 ${b+6} 157 ${b-1} V155 H3Z" fill="${c&&i===0?'#ebaf66':'#e3ccb1'}"/>
   ${Array.from({length:22},(_,j)=>`<circle cx="${9+j%11*14+(j>10?4:0)}" cy="${b+9+Math.cos(j*5)*4+(j>10?11:0)}" r="2.4" fill="#fff" opacity=".38"/>`).join('')}
   <path d="M80 22C56 22 51 2 33 21C17 40 42 60 42 80Q42 129 58 147 C70 157 66 82 80 84C96 82 89 157 102 147Q118 129 118 80C118 60 143 40 127 21C111 2 104 22 80 22Z" fill="#fffefa" stroke="#bda689" stroke-width="1.5"/>
   <path d="M80 32C58 33 47 15 41 29Q33 38 49 63C52 81 47 117 58 139Q60 77 80 75Q100 76 102 139C113 117 108 81 111 63Q127 38 119 29C113 15 102 33 80 32Z" fill="${c&&i===1?'#ffc277':'#f2dab1'}"/>
   <path d="M80 58Q69 56 59 45C63 77 52 96 58 135 Q63 66 80 69Q97 68 102 135C108 96 97 77 101 45Q91 56 80 58Z" fill="${d&&i===3||c&&i===1?'#d4523d':'#e29e92'}"/>
   ${d?`<path d="${hole[i]}" fill="#70483e"/>`:''}
   ${g?`<path d="M39 ${y-1}Q43 ${y+9} 42 ${b-3} M121 ${y-1}Q117 ${y+9} 118 ${b-3}" stroke="#b54234" stroke-width="${i+2}" stroke-linecap="round" fill="none"/><path d="M14 ${y}h12m-6 0v${b-y}m-6 0h12" stroke="#995041" fill="none" stroke-width="1.7"/>`:''}
   ${c&&i===3?'<path d="M3 148Q58 155 92 150T157 150" fill="none" stroke="#ca7a32" stroke-width="5"/>':''}
  </svg>`;
}
function gumStages(){
 return `<section class="wrap section stages"><h2>잇몸과 잇몸뼈의 변화</h2><div class="stages-grid">${gums.map(([a,b,c],i)=>`<div>${tooth('gum',i)}<h3>${a}</h3><strong>${b}</strong><p>${c.replaceAll(' / ',' · ')}</p>${i>1?'<span class="tag">치주과 전문의 특화영역</span>':''}</div>`).join('')}</div>
 <p class="note">잇몸 아래 치아와 잇몸 사이의 틈이 깊어지고 뼈가 줄어들수록 치아가 흔들릴 수 있습니다. 실제 진단과 치료는 검사 결과에 따라 달라집니다.</p></section>`;
}


const bites=[
 ['덧니 · 치아 겹침','치아가 겹쳐서 칫솔이 잘 닿지 않아요.','치아 크기와 턱 안의 공간을 비교합니다. 겹친 치아가 자리 잡으려면 어느 부위에 공간이 필요한지, 잇몸뼈 안에서 얼마나 움직일 수 있는지 살핍니다.'],
 ['벌어진 치아','앞니 사이에 틈이 있어요.','치아 크기와 개수, 잇몸 상태, 혀의 습관 등 틈이 생긴 이유를 살핍니다. 교정으로 닫을 공간과 치아 모양을 보완할 부분을 구분합니다.'],
 ['과개교합','윗니가 아랫니를 깊이 덮어요.','앞니가 잇몸에 닿거나 치아 끝이 닳는지 확인합니다. 앞니의 기울기와 어금니 높이, 턱의 관계를 살펴 앞니가 겹치는 깊이를 조절합니다.'],
 ['개방교합','어금니를 물어도 앞니가 닿지 않아요.','앞니로 음식을 끊기 힘든지, 혀의 위치나 삼키는 습관이 영향을 주는지 확인합니다. 턱의 성장 양상과 치아 위치를 고려해 계획합니다.'],
 ['반대교합','아랫니가 윗니보다 앞에 있어요.','일부 앞니의 위치 때문인지 위아래 턱의 차이에서 비롯되는지 구분합니다. 성장 단계와 골격 차이에 따라 가능한 치료와 시기가 달라집니다.'],
 ['중심선 불일치','위아래 앞니의 가운데가 어긋나요.','얼굴 중심과 위아래 앞니 중심을 비교하고 턱이 한쪽으로 밀리는지 확인합니다. 치아의 이동 범위와 턱의 비대칭 정도를 살펴 치료 목표를 정합니다.']
];
function biteSVG(type){
 const row=upper=>Array.from({length:6},(_,i)=>{
  const mid=i===2||i===3, side=i<3?-1:1;
  let w=mid?26:22,x=[16,39,64,92,117,140][i]+(upper?(type===1?side*6:type===5?10:0):0);
  let y=upper?(type===2?61:type===3?(mid?30:41):49):(type===3&&mid?67:46);
  let tilt=type===0&&upper?[0,12,-24,20,-7,0][i]:0;
  if(type===0&&upper&&mid)x-=side*5;
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(1 ${upper?1:-1})"><path d="M-${w/2} -8 Q-${w/2} -34 0 -32Q${w/2} -34 ${w/2} -8Q${w/2} 0 ${w/2-5} 0H-${w/2-5}Q-${w/2} 0 -${w/2} -8Z" stroke="${mid?'#b67f57':'#cbb39c'}" fill="${mid?'#fffaf0':'white'}" stroke-width="1.35"/></g>`
 }).join('');
 return `<svg class="bite" viewBox="-5 0 170 95" aria-hidden="true"><rect x="0" y="12" width="156" height="24" rx="12" fill="#e9c2b4"/><rect x="0" y="60" width="156" height="24" rx="12" fill="#e9c2b4"/>${row(type===4)}${row(type!==4)}</svg>`
}
function bitePanel(){return `<h3>${bites[bite][1]}</h3><p>${bites[bite][2]}</p>`}
function orthodontic(){
 return `<section class="wrap bite-section"><div class="bite-grid">${bites.map(([t],i)=>`<button data-bite="${i}" aria-pressed="${bite===i}">${biteSVG(i)}${t}</button>`).join('')}</div><div id="bitePanel" aria-live="polite">${bitePanel()}</div></section>`;
}
const intros={
  decay:['치료가 필요한 충치부터 구분합니다','충치가 얼마나 깊고 빠르게 진행되는지 살피고, 신경과 치아를 최대한 남길 수 있는 방법을 찾습니다.','restore'],
  sensitive:['찬물에 이가 시리신가요?','잇몸이 내려갔는지, 치아와 잇몸의 경계가 패였는지, 충치나 균열이 있는지 먼저 구분합니다.','check'],
  gum:['잇몸에서 피가 나거나 붓기 시작했다면','아프지 않아도 잇몸질환은 진행될 수 있습니다. 치주과 전문의가 잇몸과 뼈의 상태를 직접 살핍니다.','treatment'],
  wisdom:['사랑니, 꼭 빼야 할까요?','바르게 나서 관리가 잘 되는지, 잇몸 염증이 반복되거나 앞 치아에 손상을 주는지부터 확인합니다.','ct'],
  jaw:['턱에서 소리가 나거나 입이 잘 안 벌어진다면','소리가 날 때 통증도 있는지, 입이 벌어지는 범위가 달라졌는지, 턱이 자주 걸리는지 확인합니다.','check'],
  implant:['내 치아, 정말 뽑아야 할까요?','치아를 살릴 수 있는 방법부터 발치가 필요한 이유, 이후의 치료 선택지까지 설명드립니다.','discussion'],
  full:['남은 치아와 씹는 힘을 함께 살핍니다','치아가 여러 개 빠졌다면 남길 수 있는 치아부터 찾습니다. 식사에 필요한 임시치아와 최종 보철의 위치를 함께 계획합니다.','surgical'],
  bone:['잇몸뼈가 부족해도 심을 수 있을까요?','남아 있는 뼈의 높이와 폭, 신경까지의 거리, 마지막에 치아가 놓일 위치를 살펴 뼈이식이 필요한 범위를 정합니다.','ct'],
  redo:['다시 심기 전에 원인부터 확인합니다','보철이나 나사에 생긴 문제인지, 임플란트 주변의 잇몸과 뼈가 약해졌는지 확인합니다.','discussion'],
  health:['현재의 건강 상태에 맞게 수술을 계획합니다','진료 중인 질환과 복용약, 최근 검사 결과를 알려주세요. 몸 상태에 맞춰 수술 시점과 범위를 조절합니다.','talk'],
  sleep:['치료가 두려워 예약을 미루고 계신가요?','통증은 국소마취로, 두려움과 긴장은 진정요법으로 조절합니다. 건강 상태와 복용약을 먼저 확인합니다.','sleep'],
  dentures:['틀니를 받쳐줄 치아와 잇몸부터 봅니다','남길 수 있는 치아와 잇몸 상태를 보고 원하는 사용 방식과 수술 부담을 고려해 치료를 선택합니다.','lab'],
  veneer:['웃을 때 내 얼굴과 어울리는 앞니','치아 길이와 색, 입술선과의 조화를 살핍니다. 필요한 경우 최종 모양을 입안에 먼저 재현해 보고 다듬을 범위를 정합니다.','veneer'],
  white:['미백 전후의 치아색 변화','원래의 치아색과 착색 원인을 확인하고, 시린 정도에 맞춰 미백제 농도와 적용 시간을 조절합니다.','clinic'],
  braces:['치아 배열과 맞물림, 어떤 점이 불편하신가요?','가까운 증상을 선택해 교정과에서 무엇을 확인하는지 살펴보세요.','diagnose'],
  clear:['탈착할 수 있는 투명한 교정장치','치아에 맞춰 만든 투명장치를 단계별로 바꿔 끼우며 치아를 움직입니다. 원하는 이동이 가능한지, 꾸준히 착용할 수 있는지 함께 살핍니다.','scan'],
  warranty:['치료가 끝난 뒤에도 이어지는 관리','씹을 때 불편하거나 보철이 흔들리면 먼저 원인을 확인합니다. 문제가 생긴 부위와 치료 기록을 기준으로 보증 적용 여부를 안내합니다.','consult'],
};
const related={
 decay:['sensitive','gum'],sensitive:['decay','gum'],gum:['sensitive','lifelong'],wisdom:['jaw','gum'],jaw:['wisdom','braces'],
 implant:['sleep','bone','warranty'],full:['dentures','bone','sleep'],bone:['implant','health','sleep'],redo:['warranty','lifelong'],health:['sleep','dentures'],sleep:['implant','health'],dentures:['full','implant'],veneer:['white','braces'],white:['veneer','sensitive'],braces:['clear','veneer'],clear:['braces'],warranty:['lifelong','redo'],lifelong:['gum','warranty']
};

// Keep the original aspect ratio of each transparent cutout.
const {questions,drawings,statements,faqHeading}=data
function topic(k){return k==='wisdom'?'사랑니 발치':k==='jaw'?'턱관절 치료':names[k]}
// Each part uses its own viewport in the same 1254px pencil sheet.
// The foreground gum covers the roots while the implant post stays seated.
function mobilityDrawing({model,width,height,alt}){
 const part=(x,y,sx,sy,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${sx} ${sy} ${w} ${h}" overflow="hidden"><use href="#dental-parts"/></svg>`
 const gum=part(15,332,33,790,570,347)
 const layers=model==='tooth'?`
  <clipPath id="gingival-rim"><path d="M0 334H147C201 365 200 471 249 494Q272 506 302 502Q339 512 361 489C390 463 405 372 461 340H600V690H0Z"/></clipPath>
  ${gum}
  <g class="mobile-part">${part(108,5,136,20,384,600)}</g>
  <g clip-path="url(#gingival-rim)">${gum}</g>`:`
  ${part(9,303,673,667,532,509)}
  <g class="mobile-part">${part(41,32,701,141,468,348)}</g>`
 return `<div class="drawing"><svg role="img" aria-label="${alt}" class="pencil mobility ${model}" viewBox="0 0 ${width} ${height}">
  <defs><image id="dental-parts" href="${file('dental-motion.webp')}" width="1254" height="1254"/></defs>
  ${layers}</svg></div>`
}
let motionObserver
function watchMobility(){
 motionObserver?.disconnect()
 const model=main.querySelector('.mobility')
 if(!model)return
 if(!window.IntersectionObserver){model.classList.add('in-view');return}
 motionObserver=new IntersectionObserver(([entry])=>{
   model.classList.toggle('in-view',entry.intersectionRatio>=.5)
 },{threshold:.5})
 motionObserver.observe(model)
}
// Cutouts share a plate. The crop, alternative text and layout belong to the page.
function sceneSubject(k){
 const art=drawings[k]
 if(art.model==='dentures')return pic('dentures-hands',art.alt,'denture-hands',false)
 if(art.model==='veneers')return ceramicDemo(art.alt)
 if(art.model)return mobilityDrawing(art)
 const [plate,x,y,w,h,alt]=art
 const [width,height]=data.plateSizes[plate]
 const box=`width:${100*width/w}%;height:${100*height/h}%;left:${-100*x/w}%;top:${-100*y/h}%`
 return `<div class="drawing"><span class="pencil"><img alt="${alt}" draggable="false" style="${box}" width="${width}" height="${height}" src="${file('sketch-'+plate+'.webp')}"></span></div>`
}
function askTarget(idx,classes,markup){
 return `<button type="button" data-ask="${idx}" aria-haspopup="dialog" class="${classes}">${markup}</button>`
}
// Use the FAQ's existing author IDs so a question stays with its doctor.
function doctorFinder(){
 const rows=questions.doctors.items
 return `<div class="doctor-finder">${docs.map(([id,name,position,,specialty],index)=>{
   const links=rows.filter(([i,,,owner])=>owner ? owner===id : responders.doctors[i]?.includes(id))
   return `<article class="doctor-choice" aria-label="${name} ${position}">
     <button type="button" class="choice-profile" data-profile="${index}" aria-haspopup="dialog" aria-label="${name} ${position} 약력 보기">
       <span class="choice-photo">${pic(id,'','',false)}</span>
       <span class="choice-info">
         <span class="choice-field">${specialty}</span>
         <span class="choice-name"><b>${name}</b> ${position}<span class="choice-cv">약력 ${icon('chevron',14)}</span></span>
       </span>
     </button>
     <div class="choice-questions">${links.map(([i,text])=>askTarget(i,'choice-question',
       `<span>${escapeStory(text.replace(/\s*\n\s*/g,' '))}</span>${icon('right',17)}`)).join('')}</div>
   </article>`
 }).join('')}</div>`
}
// The six-question sample keeps its original buttons beside the questions.
const questionPreview=main.hasAttribute('data-question-preview')
function questionButtons({items,layout}){
 return items.map(([id,message,focus])=>askTarget(id,'bubble',
    icon('plus',20)+'<span>'+colorQuestion(layout==='frame'?message.replace(/\s*\n\s*/g,' '):message,focus)+'</span>'))
}
function treatmentPrompts(processGroups,bubbles){
 const groups=[bubbles.slice(0,3),bubbles.slice(3)]
 return processGroups.map(([title],i)=>`
    <div class="treatment-group" role="group" aria-label="${title} 관련 질문">
     <div class="prompt-set">${groups[i].join('')}</div>
     <button class="ask-cta" type="button" data-care-path="${i}" aria-haspopup="dialog" aria-label="${title} 보기">
      <span>${title.replace(/ 과정$/,'')}</span><span>과정 보기</span>
     </button>
    </div>`)
}
function decayQuestions(bubbles){
 const link=questions.decay.specialtyLink
 const specialty=link?askTarget(link.index,'decay-department',
  `${specialtyMark}${link.department} 특화진료 ${icon('right',16)}`):''
 return `<div class="decay-faq-groups">${flow.decay.map(([title],i)=>`
   <div class="decay-topic">
    <div class="decay-topic-head">
     <h3 id="decay-topic-${i}">${title.replace(/ 과정$/,'')}</h3>
     ${i===1?specialty:''}
    </div>
    <div class="prompt-set" role="group" aria-labelledby="decay-topic-${i}">
     ${(i===0?bubbles.slice(0,3):bubbles.slice(3)).join('')}
    </div>
   </div>`).join('')}</div>`
}
function questionGarden(k,processGroups){
 if(k==='doctors')return doctorFinder()
 const {items,layout}=questions[k],art=drawings[k]
 const bubbles=questionButtons(questions[k])
 if(processGroups&&!questionPreview)return decayQuestions(bubbles)
 if(processGroups)return `<div class="treatment-questions">${treatmentPrompts(processGroups,bubbles).join('')}</div>`
 if(k==='dentures')return `<div class="denture-questions">${bubbles.join('')}</div>${sceneSubject(k)}`
 const set=`<div class="prompt-set">${bubbles.join('')}</div>`
 if(layout==='frame')return set
 const ratio=art.model?art.width/art.height:art[3]/art[4]
 return `<div class="prompt-scene count-${items.length}" style="--ratio:${ratio.toFixed(5)}">
   <div class="subject">${sceneSubject(k)}</div>${set}
 </div>`
}
// Use the same coordinates for both 2172 × 724 photos. Each piece ends on
// the seam between two crowns. The transparent edges follow the smile.
function ceramicDemo(alt){
 const outlines=[
  'M501 257 Q568 94 729 168 L729 280 C716 353 715 419 726 524 L727 620 L472 620 L479 483 Q466 359 501 257Z',
  'M729 280 L729 126 H1088 V306 C1093 373 1086 445 1090 541 L1087 620 H727 L726 524 C715 419 716 353 729 280Z',
  'M1088 306 V126 H1440 V293 C1450 365 1461 447 1447 526 L1445 620 H1087 L1090 541 C1086 445 1093 373 1088 306Z',
  'M1440 293 L1440 174 H1677 L1677 264 Q1717 406 1698 480 L1690 620 H1445 L1447 526 C1461 447 1450 365 1440 293Z'
 ]
 const clip=(path,i)=>`<clipPath id="incisor-${i}"><path d="${path}"/></clipPath>`
 const shell=(_,i)=>`<g class="ceramic-shell">
    <g clip-path="url(#incisor-${i})"><use href="#ceramic-smile" class="ceramic-face"/></g>
   </g>`
 return `<div class="ceramic-demo">
  <svg viewBox="4 106 2164 610" preserveAspectRatio="xMidYMid slice" width="2164" height="610" role="img" aria-label="${alt}">
   <defs>
    <image id="ceramic-smile" href="${file('veneer-upper.webp')}" width="2172" height="724"/>
    ${outlines.map(clip).join('')}
    <mask id="original-incisors" maskUnits="userSpaceOnUse" x="0" y="0" width="2172" height="724">
     <rect width="2172" height="724" fill="white"/>
     ${outlines.map(d=>`<path class="ceramic-cut" fill="black" opacity="0" d="${d}"/>`).join('')}
    </mask>
   </defs>
   <image href="${file('veneer-untreated.webp')}" width="2172" height="724" mask="url(#original-incisors)"/>
   ${outlines.map(shell).join('')}
  </svg>

  <div class="ceramic-controls">
   <button type="button" class="ceramic-play" aria-label="라미네이트 부착 예시 일시정지" hidden>
    <span aria-hidden="true"></span>라미네이트 부착 예시
   </button>
   <small>AI 예시 이미지</small>
  </div>
 </div>`
}

function startCeramicDemo(){
 const button=main.querySelector('.ceramic-play')
 if(!button||!button.animate)return
 const shells=[...main.querySelectorAll('.ceramic-shell')]
 const cuts=main.querySelectorAll('.ceramic-cut')
 const motion=matchMedia('(prefers-reduced-motion:reduce)')
 const duration=8800
 const timing={iterations:Infinity,duration}
 const pieces=shells.flatMap((piece,i)=>{
   const from=.06+i*.145, to=from+.135
   const start={opacity:0,transform:'translateY(16%) scale(.97)',filter:'drop-shadow(0 18px 14px #42271e50)'}
   const end={opacity:1,transform:'none',filter:'drop-shadow(0 0 0 transparent)'}
   // Hide the original edge only when its matching veneer is seated.
   const cut=cuts[i].animate([
    {opacity:0,offset:0},{opacity:0,offset:to-.026},{opacity:1,offset:to},
    {opacity:1,offset:.87},{opacity:0,offset:.92},{opacity:0,offset:1}
   ],timing)
   const face=piece.animate([
    {...start,offset:0},{...start,offset:from,easing:'ease-out'},
    {...start,opacity:1,transform:'translateY(12%) scale(.99)',offset:from+.034,easing:'cubic-bezier(.18,.58,.26,1)'},
    {...end,offset:to},{...end,offset:.87},{...end,opacity:0,offset:.94},{...start,offset:1}
   ],timing)
   return [face,cut]
 })
 function playback(run){
   pieces.forEach(a=>run?a.play():a.pause())
   button.classList.toggle('paused',!run)
   button.setAttribute('aria-label','라미네이트 부착 예시 '+(run?'일시정지':'재생'))
 }
 button.hidden=false
 if(motion.matches){
   playback(false)
   pieces.forEach(a=>a.currentTime=duration*.338)
 }else pieces.forEach(a=>a.currentTime=duration*.94)
 button.onclick=()=>playback(button.classList.contains('paused'))
}


function guideList(){
 return `<div class="choices">${guide.map(([id,query])=>`<a href="#${id}"><span>${query}</span><b>${names[id]}</b></a>`).join('')}</div>`
}
const specialtyMark='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2 21 5.4v6c0 5.6-5 9.2-9 10.6-4-1.4-9-5-9-10.6v-6Z"/><path d="m8 11.7 2.7 2.8 5.4-5.6"/></svg>'
function specialtyButton(link){
 const dept=link?.department
 if(!dept)return ''
 return askTarget(link.index,'specialty-link',
  `${specialtyMark}<span>${dept} 특화진료</span><span class="specialty-topic">${link.topic}</span>${icon('right',18)}`)
}
function faq(k,headingTag='h1'){
 const {top,cta,heading,specialtyLink}=questions[k]
 const feature=k==='decay'&&!questionPreview?'':specialtyButton(specialtyLink)
 const name=heading?.lead ?? topic(k).replaceAll(' · ','·')
 const title=heading?.strong ?? faqHeading
 const opening=askTarget(top,'lead-question',`<span>${name}</span> <strong><em class="question-key">${title}</em></strong>`)
 const special=['warranty','centers','lifelong'].includes(k)
 const processGroups=k==='decay' && flow[k]?.length===2 && questions[k].items.length>3 ? flow[k] : null
 const action=k==='doctors' ? `<div class="ask-quick"><a href="#profiles" class="ask-cta profiles-link">${cta} ${icon('right',19)}</a></div>` :
   processGroups?'':`<div class="ask-quick"><button class="ask-cta" type="button" data-jump="${special?'moreInfo':'process'}">${cta}</button></div>`
 return `<section id="faq" class="question-section${feature?' has-specialty-link':''}" data-layout="${questions[k].layout}" data-presentation="${statements.has(k)?'statement':'question'}" aria-labelledby="qaTitle" data-service="${k}">
   <div class="clinic-questions">
     ${feature}
     <${headingTag} id="qaTitle">${opening}${k==='decay'?scenePhoto(data.processInfo.decay.faqPhoto,'decay-faq-photo'):''}</${headingTag}>
     ${questionGarden(k,processGroups)}
     ${action}
   </div>
 </section>`
}
// Each WebP contains three rows of square scenes. Align a cell's center
// with its viewport so cover crops never expose a neighbouring scene.
function scenePhoto(id,cls,lazy=true,source){
 const [sheet,number]=id.split('-')
 const columns=sheet==='guide'?3:4
 const cell=Number(number)-1
 const x=100*(cell%columns+.5)/columns, y=100*(Math.floor(cell/columns)+.5)/3
 return `<span class="care-photo ${cls}" aria-hidden="true" style="--cx:${x}%;--cy:${y}%;--cols:${columns}">${pic(source||'steps-'+sheet,'','',lazy)}</span>`
}
function guidePage(){
 if(!data.guideCards?.length)return `<section class="wrap section" data-service="guide"><h1>고민별 진료 찾기</h1>${guideList()}</section>`
 const cards=data.guideCards.map(({target,text,photo})=>`
   <a class="concern-link" href="#${target}">
     ${scenePhoto(photo,'concern-photo',false,'guide-cutouts')}
     <span class="concern-copy"><strong>${text}</strong>
       <span>${names[target].replaceAll(' · ','·')}${icon('right',17)}</span>
     </span>
   </a>`).join('')
 return `<section class="concern-guide" data-service="guide" aria-labelledby="concern-title">
   <div class="concern-list">
     <header><h1 id="concern-title">고민별 진료 찾기</h1><p>가장 가까운 상황을 선택하세요.</p></header>
     ${cards}
   </div>
   <p class="photo-note">진료 선택을 돕기 위해 AI로 만든 예시 이미지입니다.</p>
 </section>`
}
function dialogExtras(k,index){
 if(k==='doctors'){
   const people=responders[k][index].map(id=>docs.findIndex(d=>d[0]===id)).filter(i=>i>=0)
   return `<div class="answer-path">${people.map(i=>`<details><summary>${docs[i][1]} ${docs[i][2]} 약력 보기</summary><ul class="cv">${docs[i][6].map(s=>`<li>${s}</li>`).join("")}</ul></details>`).join('')}</div>`
 }
 if(k==='centers'&&index>0)return `<div class="answer-path">${(centers.find(c=>c.id==='q'+(index+1))?.links||[]).map(id=>navLink(id)).join('')}</div>`
 if(k==='implant'&&index===2)return `<div class="answer-path">${navLink('doctors','의료진 소개 보기')}</div>`
 if(k==='full'&&index===1)return archPanel()
 return ''
}

// 답변 문구는 qa 한 곳에서만 가져옵니다. 강조와 단락 구분은 원문의 글자를 바꾸지 않습니다.
const escapeStory=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
// 각 행의 첫 항목은 사진 속 질문, 그 뒤는 본문 단락 순서입니다.
// | 기호는 단락, ~ 기호는 같은 단락 안에서 강조할 구절을 구분합니다.
// 실제 화면에 표시되는 내용은 질문·답변 데이터에서만 가져옵니다.
const getKeys=(section,n)=>(readingKeys[section]?.[n]||'').split('|')
function colorQuestion(text,focus){
 const i=focus?text.indexOf(focus):-1
 if(i<0)return escapeStory(text)
 const end=i+focus.length
 return escapeStory(text.slice(0,i))+'<em class="question-key">'+escapeStory(text.slice(i,end))+'</em>'+escapeStory(text.slice(end))
}
function storyInk(text,selection){
 // 문구를 수정한 뒤에도 기존 원고를 강제로 끼워 넣지 않습니다.
 const marks=[]
 for(const phrase of (selection||'').split('~')){
   if(!phrase)continue
   const start=text.indexOf(phrase),end=start+phrase.length
   if(start<0||marks.some(m=>m.start<end&&start<m.end))continue
   marks.push({start,end})
 }
 let result='',p=0
 for(const {start,end} of marks.sort((a,b)=>a.start-b.start)){
   result+=escapeStory(text.slice(p,start))+'<strong class="answer-key">'+escapeStory(text.slice(start,end))+'</strong>'
   p=end
 }
 return result+escapeStory(text.slice(p))
}

function storyParts(src){
 // 문장 중간에서 줄을 바꾼 경우에도 원래 줄바꿈 문자를 보관합니다.
 const units=[],label=/^(?:\d+\.\s*[^\d]|\[BOX\]|—---\(구분\)---)/
 let offset=0
 for(const line of src.split('\n')){
   const prev=units.at(-1)
   if(prev&&!label.test(line)&&!label.test(prev.s)&&!/[.!?。…][’”)]?\s*$/.test(prev.s)&&prev.s.length<145){
     prev.s+='\n'+line
   }else units.push({s:line,at:offset})
   offset+=line.length+1
 }
 const parts=[]
 for(const unit of units){
   let rest=unit.s,at=unit.at
   if(!label.test(rest)){
     while(rest.length>(parts.length===0?74:140)){
       const breaks=Array.from(rest.matchAll(/[.!?](?:[’”])?(?=\s|[가-힣])/g),m=>m.index+m[0].length)
       const best=breaks.find(end=>end>=(parts.length===0?10:54)&&rest.length-end>=12)
       if(!best)break
       parts.push({s:rest.slice(0,best),at})
       rest=rest.slice(best);at+=best
     }
   }
   parts.push({s:rest,at})
 }
 return parts
}
function renderProse(src,keys=[]){
 const parts=storyParts(src)
 let paragraph=1
 let html='',last=0,inBox=false
 for(const [i,{s,at}] of parts.entries()){
   html+=escapeStory(src.slice(last,at))
   last=at+s.length
   if(s==='—---(구분)---'){
     html+='<p class="prose-rule" role="separator"><span hidden>'+escapeStory(s)+'</span></p>';continue
   }
   if(s.startsWith('[BOX]')){
     inBox=true
     html+='<p class="prose-box-title"><span hidden>[BOX]</span>'+escapeStory(s.slice(5))+'</p>';continue
   }
   const num=/^\d+\.\s*[^\d].*—/.test(s)
   const lead=i===0, tail=i===parts.length-1&&i>1
   const style=inBox?'prose-box'+(tail?' end':''):num?'prose-title':lead?'prose-lead':tail?'prose-close':'prose-line'
   let body=num?escapeStory(s):storyInk(s,keys[paragraph++])
   body=body.replace(/^\[의견\]/,'<span class="prose-status">[의견]</span>').replace(/ \[\\$/,'<span hidden> [\\</span>')
   html+='<p class="'+style+'">'+body+'</p>'
 }
 return html+escapeStory(src.slice(last))
}


// 각 질문의 답변자 사진과 이름은 기존 의료진 소개 자료와 연결합니다.
const replyDepartments={kang:'치주과',park:'보존과',im:'교정과'}
function doctorReply(ids,profiles,portrait,src,prose,department){
 const short=ids.length===1&&storyParts(src)[0].s.length<=42
 const voices=ids.map(id=>{
  const [name,position]=profiles[id]
  return `<div class="reply-doctor" data-author="${id}">
    <span class="reply-portrait">${portrait(id)}</span>
    <span class="reply-who"><span class="reply-dept">${department || replyDepartments[id]}</span>
    <span class="reply-name"><b>${name}</b> ${position}</span></span>
   </div>`
 }).join('')
 return `<div class="reply reply-${ids.length}${short?' reply-short':''}">
   <div class="reply-team" role="group" aria-label="${ids.length===1?'담당 의료진':'함께 진료하는 의료진'}">${voices}</div>
   <div class="read-copy">${prose}</div>
  </div>`
}

const byDoctor=Object.fromEntries(docs.map(([id,name,position])=>[id,[name,position]]))
let expandedText=false
function readerButton(){
 return `<button type="button" class="reader-size" data-reader-size data-keep aria-label="${expandedText?'기본 글자 크기':'글자 크게'}" aria-pressed="${expandedText}">가<span>${expandedText?'−':'+'}</span></button>`
}
function resizeReader(button){
 expandedText=!expandedText
 const area=modal.querySelector('.read-area')
 const top=area.getBoundingClientRect().top
 const anchor=Array.from(area.querySelectorAll('.read-copy p')).find(p=>p.getBoundingClientRect().bottom>top)
 const dy=anchor?.getBoundingClientRect().top
 button.setAttribute('aria-pressed',String(expandedText))
 button.setAttribute('aria-label',expandedText?'기본 글자 크기':'글자 크게')
 button.querySelector('span').textContent=expandedText?'−':'+'
 modal.classList.toggle('large-reading',expandedText)
 if(anchor&&area.scrollTop>0)area.scrollTop+=anchor.getBoundingClientRect().top-dy
}

// 부분틀니의 네 장면. 원고는 별도 문구로 바꾸지 않고 선택한 장면에 맞춰 강조합니다.
const studyChapters=[
 ['남길 치아','보존과 · 남길 자연치아 보기','옆에서 본 아래턱의 예시입니다. 왼쪽의 남길 자연치아와 그 뿌리를 표시합니다.',3000],
 ['잇몸과 뼈','치주과 · 틀니를 받칠 잇몸과 뼈 보기','가운데 치아가 없는 부분의 잇몸과 그 아래 잇몸뼈를 표시합니다.',3600],
 ['공간 확보','필요한 경우 교정과에서 치아의 기울기와 공간을 정리하는 모습 보기','필요한 경우 안쪽으로 기운 어금니를 세워 틀니가 들어갈 공간을 정리하는 예시입니다.',4550],
 ['틀니 장착','부분틀니가 자리 잡는 모습 보기','정리한 공간 위에 부분틀니가 내려와 자리를 잡습니다.',3800]
]
const studyActions=new WeakMap()
let studySerial=0,studyShutdown=null
// 문항별 모식도. 그림 종류, 버튼 문구, 지시선 문구, 연결할 문단 번호(0은 첫 말풍선), 연결할 강조어 순으로 저장합니다.
const visualLessons={
 decay:[
  ["충치 개수보다","어떤 차이가 있을까요?",["surface","겉면","얕은 충치","1"],["side","치아 사이","치아 사이 충치","1"],["deep","깊이","깊은 충치","2"]],
  ["아프지 않은 충치,","깊이를 볼까요?",["surface","치아 겉면","법랑질","1","진행됐는지"],["dentin","상아질","상아질 안쪽","2","상아질"],["deep","신경 근처","신경 가까운 충치","2","신경에 가까운"]],
  ["충치 치료 중","불편하다면?",["anaesthetic","마취","치료할 치아","0","충분히 마취"],["signal","불편 신호","잠시 멈춤","1","참으면서"]],
  ["치아를 메울 때","무엇을 볼까요?",["resin","레진","작은 수복 부위","3","레진"],["inlay","인레이","맞춤 수복물","3","인레이"],["crown","크라운","치아를 덮는 보철","3","크라운"]],
  ["치아 속 통증,","어디서 올까요?",["pulp","치아 신경","치아 속 신경","2","신경성"],["apex","뿌리 끝","뿌리 끝 염증","2","뿌리 끝"],["canalFill","신경치료","남긴 치아","3","씹는 기능"]],
  ["깊은 충치와 신경,","무엇을 살필까요?",["deep","충치 깊이","신경과의 거리","1"],["pulp","신경 상태","치아 속 신경","2"]],
  ["작은 치아 안에도","길이 여러 갈래예요",["canals","신경길","뿌리 속 신경관","2"],["branch","갈림길","갈라진 신경관","3"],["apex","염증 위치","뿌리 끝","4"]]
 ],
 sensitive:[
  ["이가 시린 이유,","어디에 있을까요?",["wear","치아 패임","치아 목 부분","1"],["recede","뿌리 노출","드러난 뿌리","3","잇몸이"],["crack","치아 파절","금이 간 곳","1","파절"],["dentin","충치","상아질","5","충치"]],
  ["치아 목의 패임,","깊이를 비교해요",["wearSmall","얕은 패임","패인 표면","0"],["wear","깊은 패임","안쪽으로 깊어진 곳","1"]],
  ["패여 보이는 곳,","무엇이 다를까요?",["wear","치아 패임","손상된 치아","1"],["recede","잇몸 퇴축","내려간 잇몸","2"],["neckRepair","수복 부위","패임을 메운 곳","3"]],
  ["반복되는 시림,","어디를 살필까요?",["brush","칫솔 마찰","치아와 잇몸 경계","1","마찰"],["wear","패임","패인 부위","1"],["bite","씹는 힘","맞물리는 곳","2","이갈이"]],
  ["보존과와 치주과,","어디를 살필까요?",["wear","치아 표면","치아 목 부분","1"],["pulp","신경","치아 속 신경","1","신경까지"],["recede","잇몸","노출된 뿌리","2","뿌리 노출"]]
 ],
 wisdom:[
  ["사랑니를 남길 때","어디를 살필까요?",["erupt","난 방향","바르게 난 사랑니","3","맹출 방향"],["impact","옆 치아","옆 어금니와 접촉","1","옆 치아"],["wisGum","잇몸","사랑니 주변","1","반복적인 염증"]],
  ["사랑니를 뺄 때","어떻게 느낄까요?",["wisNumb","마취 부위","사랑니 주변","0","국소마취"],["pressure","압박감","눌리는 느낌","0","눌리는"]],
  ["사랑니의 위치,","깊이가 달라요",["partial","일부 매복","일부 보이는 치아","1"],["buried","깊은 매복","뼈 안쪽의 사랑니","1"],["wisGum","주변 잇몸","잇몸 부위","2"]],
  ["누워 있는 사랑니,","무엇이 가까울까요?",["impact","옆 어금니","맞닿은 곳","0"],["buried","매복 깊이","뼈에 묻힌 치아","1","매복 깊이"],["nerve","아래턱 신경","신경이 지나는 길","1","아래턱 신경"]],
  ["발치 후 일상 복귀,","어떤 점을 볼까요?",["erupt","난 위치","이 나온 방향","0"],["buried","매복 깊이","뼈에 묻힌 정도","0"],["schedule","업무 일정","회복 일정","1"]]
 ],
 jaw:[
  ["입을 벌릴 때","어디가 움직일까요?",["disc","관절원판","관절 사이 원판","1"],["jawOpen","입 벌림","아래턱의 움직임","2"],["jawJoint","관절","귀 앞 관절","3"]],
  ["턱과 머리의 통증,","어디가 불편한가요?",["temple","관자놀이","관자 근육","1","관자놀이"],["jawJoint","귀 앞쪽","턱관절","1","귀 앞쪽"],["masseter","턱 주변","씹는 근육","2","씹는 근육"]],
  ["입이 잘 안 벌어질 때","무엇을 볼까요?",["disc","관절원판","관절원판","1"],["jawOpen","벌어지는 폭","아래턱 움직임","2"]],
  ["턱관절 치료 전","어디를 살필까요?",["jawOpen","움직임","입 벌리기","1"],["muscle","근육","씹는 근육","2"],["disc","관절원판","관절 사이 원판","3"],["splint","장치","스플린트","4"]],
  ["이를 악물 때","어디에 힘이 갈까요?",["masseter","근육","씹는 근육","0"],["bite","맞물림","치아가 닿는 곳","0"],["splint","보호 장치","치아 위의 장치","1"]]
 ],
 implant:[
  ["발치를 결정하기 전","무엇을 살필까요?",["fracture","치아","남은 치아 구조","1","손상 정도"],["canals","뿌리","치아 뿌리 안쪽","2","신경치료"],["boneLow","잇몸뼈","치아를 받치는 뼈","1","잇몸뼈"]],
  ["임플란트 개수와","힘의 분산을 봐요",["bridgeLoad","씹는 힘","힘이 전달되는 곳","1","힘"],["bridge","지지 위치","보철물 아래 지지대","1","보철물"],["mixed","자연치아","남길 수 있는 치아","2","치아"]],
  ["임플란트 계획,","무엇을 맞출까요?",["axis","방향","식립 방향","1"],["bridgeLoad","힘의 분산","씹는 힘","2"],["boneImplant","뼈와 잇몸","임플란트 주변 뼈","6"],["implantCap","보철","최종 치아","9"]],
  ["임플란트 비용,","무엇을 확인할까요?",["implantCap","보철물","치아 모양의 보철","0"],["graft","추가 치료","뼈 보강 부위","2","추가될"],["estimate","비용","항목별 내역","2","항목별 비용"]],
  ["임플란트 치료 후","무엇을 살필까요?",["implantGum","잇몸","잇몸과 보철 경계","2"],["boneImplant","잇몸뼈","주변 잇몸뼈","2"],["recall","정기검진","검진 일정","3"]]
 ],
 sleep:[
  ["진정과 국소마취,","무엇이 다를까요?",["monitor","진정 중 관찰","환자 상태","0"],["anaesthetic","국소마취","치료할 부위","1"]],
  ["수면치료 중","무엇을 확인할까요?",["chart","치료 전","건강 상태","2"],["monitor","치료 중","호흡과 맥박","1"],["recovery","회복","회복 상태","3"]],
  ["한 개를 심을 때도","어떻게 준비할까요?",["single","치료 범위","임플란트 한 자리","1"],["talk","긴장도","치료 전 상담","1"]],
  ["복용 중인 약이 있다면","무엇을 확인할까요?",["pressureCheck","몸 상태","혈압 확인","0","조절"],["meds","복용약","약의 종류","0","약물"],["chart","진료 기록","건강 상태 확인","1","협의"]],
  ["수면치료 당일","어떻게 귀가할까요?",["recovery","회복 확인","회복 상태","0"],["companion","동행","보호자와 함께","0","동행"],["noDrive","운전 주의","당일 운전 금지","0","운전"]]
 ],
 full:[
  ["남은 치아가 적다면","어디를 살필까요?",["few","남은 치아","남은 자연치아","1"],["boneLow","잇몸뼈","치아 주변 뼈","2"],["mixed","치료 계획","보존한 치아","2"]],
  ["전악 임플란트 계획,","무엇을 살필까요?",["mixed","자연치아","남길 치아","2","사용할 수 있는 치아"],["ridgeLow","뼈의 상태","낮아진 뼈","2","재건"],["bridgeLoad","힘의 분산","힘을 받는 위치","4","힘"],["bridge","지지 위치","보철을 받치는 곳","8","어느 위치"]],
  ["치료 중에는","무엇으로 씹을까요?",["temporary","임시치아","치료 중 보철","1","임시치아"],["integrate","회복","뼈와 맞닿는 부분","2","결합"],["bridgeLoad","맞물림","씹는 힘의 전달","2","하중"]],
  ["전악 치료 일정을","어떻게 나눌까요?",["spanAll","치료 범위","전체 치료 범위","1"],["spanHalf","나눠서 치료","한쪽 치료 부위","2"],["schedule","일정","내원 일정","4"]],
  ["치료 기간과 비용,","무엇을 확인할까요?",["bridge","치료 범위","치아를 받칠 위치","1","범위"],["schedule","치료 일정","치료 순서","1","기간"],["estimate","비용","포함된 항목","0","총비용"]],
  ["씹는 힘이 걸릴 때","무엇이 중요할까요?",["bridgeLoad","맞물림","힘이 닿는 곳","1"],["cantilever","보철 끝","지지대 바깥 부분","2"],["bridge","지지 위치","지지대 위치","3"]],
  ["뼈이식을 결정할 때","어디를 살필까요?",["ridgeLow","남은 뼈","뼈의 높이","0","잔존골"],["graft","보강 위치","뼈를 보강할 곳","0","보강"],["bridge","지지 위치","보철물 아래 위치","1","방향"]]
 ],
 bone:[
  ["임플란트를 받칠 뼈,","얼마나 남았을까요?",["boneImplant","남은 뼈","지지하는 잇몸뼈","2"],["axis","식립 방향","기울기와 위치","3"],["graft","뼈 보강","부족한 부위","6"]],
  ["뼈가 부족한 자리,","어디를 살필까요?",["ridgeLow","뼈 높이","남아 있는 뼈","1"],["sinus","상악동","위턱 빈 공간","2"],["graft","재건 범위","보강할 위치","3"]],
  ["뼈가 부족한 모양도","서로 달라요",["ridgeLow","뼈의 형태","뼈가 낮아진 곳","2"],["graft","부분 보강","국소 보강 부위","1"],["graftWide","넓은 범위","넓게 보강할 곳","2"]],
  ["뼈이식을 계획할 때","어디를 살필까요?",["ridgeLow","남은 뼈","뼈의 높이","1"],["implantGum","잇몸","주변 연조직","1"],["axis","치아 위치","위치와 방향","2"]],
  ["뼈이식 후 관리,","무엇을 확인할까요?",["graft","수술 부위","보강된 부위","2"],["integrate","회복","뼈와 맞닿는 면","3"],["implantCap","보철","최종 치아","5"],["implantGum","검진","잇몸 경계","6"]]
 ],
 redo:[
  ["흔들리는 임플란트,","어디가 움직일까요?",["loose","보철물","윗부분의 움직임","1","보철물"],["screw","연결 나사","보철물과 몸체 사이","1","나사"],["implantBody","몸체","뼈 속의 몸체","2","몸체"]],
  ["주변 잇몸이 붓고","피가 나는 곳은?",["peri","잇몸","염증이 있는 잇몸","1"],["periBone","잇몸뼈","낮아진 주변 뼈","2"],["implantBody","고정 상태","임플란트 몸체","4"]],
  ["같은 문제를 줄이려면","무엇을 점검할까요?",["axis","위치","임플란트 방향","2","방향"],["implantLoad","씹는 힘","힘이 닿는 위치","2","힘"],["implantGum","주변 조직","잇몸과 보철 경계","3","보강"]],
  ["다시 심을 자리,","무엇을 확인할까요?",["socket","빈자리","남아 있는 뼈","1"],["graft","뼈 보강","뼈 회복이 필요한 곳","2"],["integrate","고정 상태","뼈와의 접촉면","1"]],
  ["다시 치료하는 범위,","어디까지일까요?",["screw","부품","연결 나사","1"],["implantCap","보철물","보철물 부분","1"],["graft","잇몸뼈","뼈 보강 부위","1"]],
  ["다른 곳에서 심었다면","무엇을 확인할까요?",["chart","기록","기존 치료 자료","1"],["implantCap","보철물","치아 모양의 보철","2"],["implantBody","몸체","뼈 속 임플란트","2"]],
  ["통증이 느껴질 때","옆 치아도 살펴요",["adjacent","옆 치아","이웃한 자연치아","1"],["side","충치","치아 사이 충치","1"],["crack","파절","금이 간 부분","1"]]
 ],
 health:[
  ["수술을 계획하기 전","무엇을 확인할까요?",["chart","병력","치료 이력","1","만성질환"],["meds","복용약","복용 중인 약","1","복용"],["spanHalf","수술 범위","치료할 자리","2","수술 범위"]],
  ["건강 상태를 볼 때","무엇을 살필까요?",["glucose","혈당","혈당 관리","1","혈당"],["pressureCheck","혈압","혈압 상태","1","혈압"],["schedule","일정","치료 간격","2","시간"]],
  ["암 치료 이력이 있다면","무엇을 살필까요?",["chart","치료 이력","치료 부위와 시기","1"],["jawBone","턱뼈","턱뼈 주변","2"],["meds","약물","복용 이력","1"]],
  ["복용 중인 약,","무엇을 확인할까요?",["meds","약의 종류","복용약 확인","1"],["chart","복용 목적","진료 기록","1"],["talk","처방 상담","의료진과 상의","2"]],
  ["수술과 회복 일정을","어떻게 나눌까요?",["spanHalf","치료 부위","먼저 치료할 곳","1"],["schedule","일정","나누어 방문하기","2"],["recall","회복 확인","다음 검진","3"]]
 ],
 dentures:[
  ["치아가 적게 남았다면","어떤 방법이 있을까요?",["few","자연치아","남은 치아","1"],["removable","틀니","잇몸에 닿는 부분","1"],["fixed","고정식","임플란트 지지대","2"]],
  ["틀니가 흔들릴 때","어떻게 잡아줄까요?",["removable","일반 틀니","틀니가 닿는 잇몸","1"],["anchors","고정 장치","틀니를 잡아주는 곳","1"],["snap","연결","틀니와의 연결","1"]],
  ["두 가지 보철,","어떻게 다를까요?",["snap","임플란트 틀니","탈착하는 틀니","1"],["ridgeLow","잇몸뼈","낮아진 잇몸뼈","2"],["fixed","고정식","고정된 보철","4"]],
  ["틀니를 받칠 치아,","어디를 살필까요?",["few","남은 치아","남길 자연치아","1"],["pulp","치아 내부","신경 상태","2"],["boneLow","잇몸뼈","뿌리 주변의 뼈","2"]]
 ],
 veneer:[
  ["자연스러운 앞니,","어디가 다를까요?",["proportion","비율","길이와 폭","0","비율"],["veneer","윤곽","세라믹 겉면","2","윤곽"],["shade","색감","잇몸 가까운 색","3","색감"],["edge","투명도","앞니 끝","3","투명감"]],
  ["앞니 모양을 정할 때","무엇을 비교할까요?",["scan","구강스캔","치아의 윤곽","1"],["smile","미소","웃을 때 보이는 선","2"],["proportion","크기","앞니 폭과 길이","3"]],
  ["내 치아를 남기는 데","무엇이 중요할까요?",["enamel","법랑질","치아 바깥층","1"],["veneer","세라믹","얇은 세라믹","2"],["bond","접착면","치아와 맞닿는 면","3"]],
  ["라미네이트를 붙일 때","어디를 살필까요?",["bond","접착면","치아와 닿는 곳","1"],["veneer","두께","세라믹","2"],["bite","맞물림","씹는 힘","3"],["margin","경계","잇몸과 닿는 부분","4"]],
  ["옆 치아와 어울리려면","어디를 비교할까요?",["shade","색감","잇몸 가까운 색","0","색감"],["edge","투명도","치아 끝","0","투명도"],["surfaceLight","표면","빛이 반사되는 면","0","표면"]]
 ],
 white:[
  ["치아색의 차이,","어디서 생길까요?",["stain","겉면","표면 착색","1","표면"],["innerShade","안쪽","치아 안쪽의 색","1","내부"],["swatch","색 비교","현재 치아색","2","현재 치아색"]],
  ["미백 전 시림이 있다면","어디를 살필까요?",["pulp","신경","치아 속 신경","1","신경"],["surface","충치","겉면 충치","2","충치"],["crack","미세 파절","치아 표면의 금","2","파절"]],
  ["미백 후의 색과 시림,","무엇을 확인할까요?",["stain","착색","표면 착색","1"],["crownShade","기존 보철","보철한 치아","3"],["recede","시림","노출된 뿌리","5"],["swatch","치아색","색상 비교","6"]],
  ["씌운 치아와 자연치아,","색이 어떻게 다를까요?",["crownShade","크라운","기존 크라운","0"],["swatch","치아색 비교","주변 자연치아","1"]],
  ["미백을 시작하기 전","어디를 살필까요?",["surface","충치","치아 표면","0"],["pulp","신경 상태","치아 안쪽","0"]]
 ],
 warranty:[
  ["치료 기록과 대조해","보증 조건을 확인합니다",["record","치료 기록","치료한 항목","1"],["calendar","보증 기간","치료 날짜","1","기간"],["estimate","비용 조건","기록된 조건","1","비용"]],
  ["보철물과 뿌리에","다른 기준을 적용합니다",["implantCap","보철물","위쪽 보철물","1","보철물"],["implantBody","몸체","뼈 속 임플란트","1"],["record","보증 기준","치료 항목별 조건","1","보증 기준"]],
  ["흔들리는 부위를","먼저 확인합니다",["loose","보철물","움직이는 부분","1","보철물"],["screw","연결부","연결 나사","1","나사"],["implantBody","몸체","뼈 속 부분","1"]],
  ["보증이 끝난 뒤에도","검진을 이어갑니다",["recall","정기검진","검진 일정","1","정기검진"],["implantGum","주변 잇몸","잇몸과 보철의 경계","1","주변"]],
  ["치료 부위와 날짜로","보증 기간을 확인합니다",["record","치료 항목","치료받은 부위","1","부위"],["calendar","치료 시기","기록된 치료일","1","시기"]]
 ],
 gum:[
  ["붓고 피나는 잇몸,","어디까지일까요?",["gingivitis","잇몸 표면","잇몸의 염증","1","치은염"],["pocket","잇몸 아래","치아와 잇몸 사이","2","잇몸 아래까지"],["periodontitis","잇몸뼈","뼈의 변화","2","치주염"]],
  ["치아가 흔들린다면","무엇을 살필까요?",["boneLow","남은 뼈","뿌리를 받치는 뼈","2","남아"],["mobility","움직임","치아 흔들림","2","흔들"],["canals","치아 내부","치아 뿌리","3","치아 자체"]],
  ["치주과가 살피는 곳은","어디일까요?",["gingivitis","잇몸","치아 주변 잇몸","1"],["pocket","치주낭","잇몸 사이의 틈","1"],["boneLow","잇몸뼈","치아를 받치는 뼈","2"]],
  ["스케일링을 할 때","어디를 확인할까요?",["tartar","치석","붙어 있는 치석","1","치석"],["pocket","치주낭","잇몸 안쪽","0","치주낭"],["brush","관리","칫솔과 잇몸 경계","1","칫솔질"]],
  ["치료 후 검진에서는","어디를 확인할까요?",["pocket","치주낭","잇몸 사이 틈","0","치주낭"],["gingivitis","잇몸","붓거나 피나는 부위","0","출혈"],["recall","정기검진","검진 일정","0","정기"]]
 ],
 clear:[
  ["투명장치를 뺐다가","어떻게 관리할까요?",["trayOff","장치 제거","분리한 투명장치","0","빼고"],["brush","치아 관리","치아와 잇몸 경계","0","양치"],["tray","재착용","치아를 감싸는 장치","0","다시 착용"]],
  ["앞니를 옮길 때","무엇을 확인할까요?",["crowd","현재 배열","겹쳐 있는 앞니","0","공간"],["align","이동 방향","앞니가 움직일 공간","1","방향"],["bite","맞물림","어금니 접촉","0","맞물림"]],
  ["투명장치의 모습,","어디가 보일까요?",["tray","투명장치","투명한 경계","0"],["attachment","부착물","치아 위 부착물","1","어태치먼트"],["elastic","고무줄","장치 연결 부위","1","고무줄"]],
  ["장치가 잘 맞지 않으면","어디를 확인할까요?",["trayGap","들뜬 부분","치아와 장치 사이","0"],["align","치아 이동","실제 치아 위치","1","실제"],["calendar","착용 일정","교체 시기","1","일정"]],
  ["교정 전 모의 이동,","어떻게 볼까요?",["crowd","현재 상태","겹친 앞니","0"],["align","이동 예시","예상 이동 방향","0","예상 이동"],["aligned","예상 배열","계획상 위치","0"]]
 ],
 braces:[
  ["앞니만 교정할 때","어디를 살필까요?",["crowd","앞니 공간","겹친 앞니","0"],["align","이동 범위","앞니가 옮겨갈 곳","0"],["bite","맞물림","어금니 접촉","1"]],
  ["발치 여부를 정할 때","무엇을 볼까요?",["crowd","겹침","치아가 겹친 정도","0","겹친"],["boneLow","잇몸뼈","치아를 받치는 뼈","0","잇몸뼈"],["align","공간","이동할 공간","1","공간"]],
  ["성인 치아교정 전","무엇을 확인할까요?",["gingivitis","잇몸","잇몸의 염증","1","염증"],["boneLow","잇몸뼈","뿌리 주변 뼈","0","잇몸뼈"],["align","이동 범위","움직이는 방향","1","범위"]],
  ["교정이 끝난 뒤","어떻게 유지할까요?",["aligned","배열","가지런한 치아","0"],["retainer","유지장치","치아를 잡아주는 선","0","유지장치"],["recall","검진","정기 확인","0","치열과 장치 상태"]],
  ["교정 진료를 받을 때","무엇을 확인할까요?",["bracket","교정장치","브래킷과 철사","0","장치의 힘"],["align","치아 위치","이동 방향","0","치아 위치"],["bite","맞물림","맞물리는 치아","1","맞물림"]]
 ],
 lifelong:[
  ["정기검진으로","잇몸 변화를 살핍니다",["gingivitis","붓기","염증 부위","1","붓기"],["boneLow","잇몸뼈","뼈의 높이","1","잇몸뼈"],["compare","이전과 비교","변화를 볼 위치","2","비교"]],
  ["이전 기록과 비교해","잇몸뼈를 살핍니다",["pocket","치주낭","잇몸 안쪽 깊이","1"],["compare","검사 기록","이전 높이와 비교","2"]],
  ["잇몸 상태에 맞춰","검진 간격을 정합니다",["pocket","잇몸 상태","치주낭 확인","0","치주질환"],["recall","검진 일정","다음 관리 시기","0","간격"]],
  ["잇몸을 관리할 때","혈당도 고려합니다",["glucose","혈당","혈당 조절 상태","1"],["gingivitis","잇몸","잇몸 염증","1"],["chart","건강 기록","진료 이력","3"]],
  ["임플란트 주변의","잇몸과 뼈를 살핍니다",["implantGum","잇몸","잇몸과 보철 경계","1"],["boneImplant","주변 뼈","임플란트 주변 뼈","1"],["recall","관리 간격","다음 검진","2"]]
 ],
 doctors:[
  ["내 증상에 맞는","진료과는 어디일까요?",["gingivitis","치주과","잇몸과 잇몸뼈","1"],["dentin","보존과","치아 속 손상","2"],["crowd","교정과","앞니의 배열","3"]],
  ["치주과에서는","어디를 살필까요?",["gingivitis","잇몸","잇몸 염증","1"],["boneLow","잇몸뼈","뿌리 주변의 뼈","1"],["implantGum","임플란트","주변 잇몸","1"]],
  ["보존과에서는","어디를 살필까요?",["dentin","충치","치아 속 충치","1"],["crack","균열","금이 간 곳","1"],["canals","신경관","치아 속 신경","1"]],
  ["교정과에서는","어디를 살필까요?",["crowd","앞니","치아 배열","0"],["bite","어금니","맞물림","1"],["align","공간","이동할 범위","1"]],
  ["임플란트 상담 전","무엇을 확인할까요?",["root","자연치아","치아 뿌리","1"],["boneLow","잇몸뼈","남은 뼈","1"],["axis","위치","치아가 놓일 방향","1"]]
 ],
 centers:[
  ["진료센터에 따라","어디를 살필까요?",["boneImplant","임플란트","임플란트 주변 뼈","0","임플란트센터"],["canals","보철·보존","치아 속 신경관","0","보철·보존센터"],["smile","심미보철","앞니의 형태","0","심미보철센터"],["impact","사랑니","사랑니와 옆 치아","0","사랑니센터"]],
  ["임플란트센터에서","어디를 살필까요?",["root","남은 치아","뿌리 상태","0"],["ridgeLow","뼈의 높이","남아 있는 뼈","0"],["implantLoad","씹는 위치","힘을 받는 부위","1"]],
  ["보철·보존센터에서","무엇을 볼까요?",["crack","균열","금이 간 곳","1"],["deep","충치","충치 깊이","1"],["inlay","수복","회복할 범위","1"]],
  ["심미보철센터에서","어디를 살필까요?",["proportion","비율","치아의 폭과 길이","0"],["smile","미소","앞니와 입술선","1"],["shade","색","치아의 색감","1"]],
  ["사랑니센터에서","어디를 살필까요?",["impact","방향","사랑니와 옆 치아","0","사랑니센터"],["nerve","신경","아래턱 신경 위치","0","아래턱 신경"],["buried","매복","사랑니가 묻힌 깊이","1","검사 결과"]]
 ]
}
function chartLayers(stages,kit){
 const {fill,crown,use,radial,vertical,gradient,key}=kit
 const diagramInk='#285580',deep='#193f59',rose='#c7645f',ivory='#fff6d9'
 const P=(d,f='none',s='none',w=3,a='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${a}/>`
 const E=(x,y,rx,ry,f,s='none',w=2,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" ${a}/>`
 const B=(x,y,w,h,r,f,s='none',sw=2,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${a}/>`
 const G=(tr,body,a='')=>`<g transform="${tr}" ${a}>${body}</g>`
 const T=(x,y,b,scale=1)=>G(`translate(${x} ${y}) scale(${scale})`,b)
 const move=(m,b,start=0,end=.78)=>`<g data-track="${m}" data-ease="${start},${end}">${b}</g>`
 const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const outline=(d,f,w=4)=>P(d,f,'#fff',w+4)+P(d,f,diagramInk,w)
 const shine=(x,y,w,h)=>E(x,y,w,h,'#fff','none',0,'opacity=".64"')
 const shade=(x,y,w,h=18)=>E(x,y,w,h,fill('shadow'))
 const arrows=(x,y,a=90,len=56,col=diagramInk)=>G(`translate(${x} ${y}) rotate(${a})`,P(`M${-len} 0H0M-14 -12L0 0 -14 12`,'none','#fff',12)+P(`M${-len} 0H0M-14 -12L0 0 -14 12`,'none',col,6))
 const dash=(d,col=diagramInk)=>P(d,'none',col,3,'stroke-dasharray="9 7"')
 const measure=(x,y,len,dir=0)=>G(`translate(${x} ${y}) rotate(${dir})`,P(`M0 -13V13 M${len} -13V13 M1 0H${len}`,'none','white',8)+P(`M0 -13V13 M${len} -13V13 M1 0H${len}`,'none',diagramInk,4))
 const ring=(x,y,w=36,h=w)=>E(x,y,w,h,'#4479ac1a','#fff',7)+E(x,y,w,h,'none',diagramInk,4)
 const flash=(x,y,r=50)=>move(`pulse ${x} ${y}`,E(x,y,r,r,fill('pinGlow')))
 const bank=(top=300,l=117,r=681,gum=239)=>P(`M${l} ${top} Q${l} ${top-30} ${l+30} ${top-30}H${r-30}Q${r} ${top-30} ${r} ${top}V403Q${r} 442 ${r-30} 444Q400 465 ${l+30} 444Q${l} 442 ${l} 402Z`,fill('bone'),'#c69768',2)+P(`M${l+9} ${top-14}H${r-9}V401Q${r-9} 430 ${r-31} 433Q400 452 ${l+31} 433Q${l+9} 430 ${l+9} 400Z`,fill('trab'),'#fae8c8',5)+P(`M${l} ${top+10}V${gum+25}Q${l} ${gum} ${l+29} ${gum}H${r-27}Q${r} ${gum} ${r} ${gum+25}V${top+10}Q${r-65} ${top-5} 495 ${top+3}Q350 ${top+14} ${l} ${top+10}Z`,fill('gum'),'#cd7668',2)+P(`M${l+16} ${gum+17}Q${l+30} ${gum+5} ${l+47} ${gum+8}L${r-28} ${gum+8}`,'none','#ffc6be',5)
 const gradients=[
  gradient('titanium','0:536272 7:a4b6c4 15:eff8fe 23:ffffff 32:c2ced7 57:718393 73:475b68 89:bac9d1 100:657c87'),
  vertical('resin','0:fffefe 35:edf6fe 80:c5dce5 100:99b7c8'),
  radial('dentin','0:fff1ca 47:ffe3af 85:ecc592 100:d9ab70',.47,.29,.78),
  gradient('nerve','0:9d3845 24:ed8172 42:fcaa8a 65:d86053 100:a53439'),
  radial('decay','0:583226 49:89482d 74:a56b36 100:dda453',.48,.23,.81),
  radial('infection','0:e8453d:.95 52:d54b44:.64 100:e35c48:0',.52,.5,.5),
  vertical('glass','0:e3f9ff:.88 50:c3e3f1:.43 90:a2d5e1:.52 100:f3fcff:.91'),
  gradient('navyAccent','0:507da3 52:285783 100:173959',0,0,.8,1),
  gradient('blue','0:476780 50:264660 100:0d263f',0,0,1,1),
  vertical('paper','0:ffffff 90:f8fafc 100:d7e6ee'),
  vertical('front','0:dfb492 15:f7e3c8 57:fffbf1 81:fffef6 100:d4e2eb'),
  vertical('cool','0:dce3ef 46:fff 90:fafcff 100:cadce2'),
  vertical('warm','0:e7bc81 50:efd5a9 88:f4e3ce 100:e9dacf'),
  radial('skin','0:fff9f0 68:f8e4cf 100:edc7ae',.35,.55,.62)
 ].join('')
 const toothShape='M393 108C350 86 328 82 296 99C251 122 266 185 285 221C299 248 299 270 295 299C291 344 283 386 304 424Q316 456 333 430C359 390 356 301 408 295C457 293 456 387 484 429C503 462 518 428 521 403C535 342 503 291 527 237C553 182 569 136 532 105C493 73 454 88 424 102Q406 113 393 108Z'
 const inside='M399 133Q363 117 332 120C282 124 292 174 312 216C328 247 314 282 314 312C311 348 302 392 319 421C348 366 339 278 407 275C475 270 465 369 499 421C507 387 505 351 499 314Q491 257 506 218C526 180 547 119 490 118Q453 117 425 132Q410 138 399 133Z'
 const chamber='M350 166C340 186 350 217 348 246C345 308 318 349 320 423C348 359 352 273 399 263C454 248 462 361 499 425C491 362 469 302 469 253C469 220 481 186 470 162Q449 197 423 190L400 185Q369 200 350 166Z'
 function cutaway(type){
  let s=shade(403,444,194,19),pt=[406,153],side=0
  const plain=type==='root'||type==='fracture'
  s+=P(toothShape,fill('enamel'),'#bc9774',3)+P(toothShape,fill('sides'))+
   P('M282 148Q301 84 354 100L398 116Q437 112 472 97Q534 89 544 146C503 108 462 149 416 141C372 147 342 97 282 148Z',fill('cusp'))
  if(!plain)s+=P(inside,fill('dentin'),'#cfaa72',2)+P(chamber,fill('nerve'),'#bc5444',2)+P('M323 415Q340 263 365 243C385 219 383 223 410 222Q451 221 458 273T495 405','none','#ffcf9b',4)+P('M326 402Q350 255 370 236Q411 211 445 237L467 321','none','#c74949',3)
  s+=P('M288 125Q313 85 359 106M467 105Q511 89 533 125','none','#fff',6)
  if(['surface','dentin','deep'].includes(type)){
   const depths={surface:[10,21],dentin:[21,49],deep:[49,69]}[type],d=depths[1]
   s+=move('grow 408 109 '+Math.max(.1,depths[0]/d),P(`M382 105Q407 116 437 101C430 112 433 ${110+d*.46} 424 ${109+d*.66}Q418 ${108+d} 406 ${107+d}Q391 ${108+d*.89} 392 ${108+d*.48}Z`,fill('decay'),'#925026',2)+P(`M394 108L403 ${109+d*.68}L423 106Q406 111 394 108Z`,'#503128'),.04,.58)
   pt=[364,104+d];side=0
   s+=P('M389 106Q409 114 431 104','none','#442e23',6)
   s+=move('fade',P(`M373 ${104+d}H393`,'none',diagramInk,3),.36,.61)
  }
  if(type==='side'){s+=P('M282 124Q271 165 287 199Q322 186 331 158Q309 128 282 124Z',fill('decay'),'#ae7336')+tooth(111,97,1.13);pt=[348,159];side=1}
  if(type==='enamel'){s+=P('M302 220C272 147 274 83 356 104L394 117','none','#527fb1',9,'opacity=".68"');pt=[288,153]}
  if(['pulp','canals','branch','apex','canalFill'].includes(type)){
   if(type==='pulp'){s+=E(412,222,92,78,fill('infection'))+flash(403,220,80);pt=[407,216]}
   if(type==='canals'){pt=[350,294];s+=move('fade',P('M325 396Q346 271 375 243Q410 220 443 244Q465 293 493 397','none','#b93b3b',9))}
   if(type==='branch'){s+=P('M447 247Q482 256 477 308T515 397M480 358L467 383','none','#a63e43',7);pt=[475,306];side=1}
   if(type==='apex'){s+=E(321,420,69,55,fill('infection'))+move('pulse 322 418',E(324,421,36,32,'none','#b64641',4));pt=[323,425]}
   if(type==='canalFill'){s+=move('fade',P(chamber,'#e6aa73','#b9794c',2)+P('M323 410Q346 287 370 248L386 211M433 211Q472 257 493 408','none','#cb723d',7)+P('M337 161Q412 138 492 161L490 222Q439 239 331 220Z',fill('resin'),'#c4ab8d',1)+crown('molar',263,81,1.42,1.21,true));pt=[473,355];side=1}
  }
  if(['resin','inlay','crown'].includes(type)){
   const big=type==='inlay'
   if(type==='crown'){s+=move('drop 0 -87',crown('molar',254,76,1.51,1.27,true),0,.64);pt=[304,148]}
   else{
    let d=big?'M339 95Q366 96 402 110Q443 107 472 94L451 152L365 151Z':'M372 102Q404 117 446 102L428 138L386 138Z'
    s+=P(d,'#b58861')+move('drop 0 -70',P(d,fill('resin'),'#456f98',4))
    pt=[403,big?132:122]
   }
  }
  if(type==='crack'||type==='fracture'){s+=P('M462 92L435 142L449 157L425 206L436 231','none','#864e33',6)+P('M440 151L473 175L472 194','none','#996e47',4);pt=[445,152];side=1}
  if(type==='root'){pt=[486,369];side=1;s+=ring(483,366,44,70)}
  if(type==='innerShade'){s+=P(inside,'#bc842b','none',1,'opacity=".18"');pt=[325,182]}
  if(type==='anaesthetic'){s+=E(315,367,106,108,fill('pinGlow'))+ring(321,370,68,67);pt=[318,373]}
  return [s,...pt,side]
 }

 const tooth=(x,y,w=1,kind='premolar',angle=0)=>{
  const m=kind==='molar'
  const root=m?'M26 95C21 158 40 171 30 247Q25 289 45 286Q54 283 67 218Q80 172 104 174Q132 178 139 217C148 258 158 285 172 287C187 285 170 208 175 169L179 95Z':'M23 91L25 166Q34 237 52 281Q62 302 72 280Q90 233 103 156L108 91Z'
  const pulp=m?'M45 100L155 100L164 263Q132 90 80 160Q60 177 39 265Z':'M47 111H81L62 257Z'
  return T(x,y,G(`rotate(${angle} ${m?100:65} 170)`,P(root,'#d1aa7f','#ffe4ba',10)+P(root,fill('root'),'#b78161',2.6)+P(pulp,'#b57254','none',0,'opacity=".29"')+crown(kind,0,0)),w)
 }
 const handTool=()=>G('rotate(-24 232 216)',B(52,188,273,29,14,fill('navyAccent'))+B(48,184,180,22,11,fill('resin'))+rep(10,j=>B(56+16*j,204,14,40-j%3*4,4,'#deebfc','#527ea8',1)))
 function gums(type){
  const low=['periodontitis','boneLow','compare','mobility','pocket'].includes(type),neck=['wear','wearSmall','recede','neckRepair','brush'].includes(type)
  const inflamed=['periodontitis','gingivitis','pocket'].includes(type)
  const h=low?329:278,top=neck?259:low?238:213
  let s=bank(h,122,678,top)+tooth(146,104,1.1)+(type==='mobility'?move('sway 408 332',tooth(295,91,1.21,'molar')):tooth(295,91,1.21,'molar'))+tooth(538,112,1.02)
  const front=`M122 ${top+1}Q157 ${top-16} 179 ${top+7}Q233 ${top+34} 294 ${top-13}C335 ${top+13} 386 ${top+39} 456 ${top+15}Q499 ${top+3} 534 ${top-12}Q601 ${top+29} 645 ${top+4}Q678 ${top-11} 678 ${top+1}V${h+9}Q565 ${h-7} 533 ${h}Q409 ${h+19} 290 ${h}Q177 ${h-6} 122 ${h+10}Z`
  s+=P(front,fill('ridge'),'#c26e61',1,'opacity=".78"')+P(`M303 ${top+3}Q406 ${top+57} 524 ${top+1}`,'none','#ffcfbf',5)
  let pt=[320,225,0]
  if(low){s+=P(`M136 ${h+2}Q407 ${h+10} 659 ${h+3}`,'none','#e8bc8e',3);pt=[346,h+20,0]}
  if(inflamed){s+=E(304,top+19,97,74,fill('infection'))+P(`M260 ${top}Q290 ${top-28} 316 ${top-7}L349 ${top+17}Q306 ${top+2} 255 ${top+28}Z`,'#da5949','none',0,'opacity=".62"');if(!low)pt=[290,top+8,0]}
  if(type==='pocket'){s+=P('M299 223Q315 259 326 310Q288 273 277 239Z','#873f36')+measure(268,221,91,90);pt=[309,274,1]}
  if(type==='tartar'){s+=P('M301 185Q314 181 328 201L356 220Q330 224 300 204Q288 198 301 185Z','#b78344','#c4955f');pt=[320,205,0]}
  if(type==='mobility'){s+=move('sway 401 253',arrows(306,62,180,86)+arrows(507,62,0,86));pt=[452,145,1]}
  if(type==='compare'){s+=dash('M138 274Q379 299 663 275')+measure(570,281,54,90);pt=[569,318,1]}
  if(neck){
   pt=[335,239,0]
   if(type==='recede'){s+=move('fade',dash('M288 194Q402 262 529 193')+measure(543,204,55,90));pt=[476,245,1]}
   if(type==='wear'||type==='wearSmall'||type==='neckRepair'){
    const notch=type==='wearSmall'?'M316 205L338 217L323 235Z':'M314 200L376 214L322 248Z'
    s+=P(notch,'#af6841','#c88e50',3)+P('M320 206L332 214L325 221Z','#eed397')
    if(type==='neckRepair')s+=move('fade',P(notch,fill('resin'),'#416f9d',3))
    pt=[type==='wearSmall'?301:300,216,0]
   }
   if(type==='brush'){s+=move('drop -58 -25',T(49,46,handTool()));pt=[303,229,1]}
  }
  return [s,...pt]
 }
 function thirdMolar(type){
  const up=type==='erupt',low=type==='buried'||type==='nerve',tilt=up?0:type==='partial'?-31:-54
  let s=bank(292,58,752,218)+tooth(80,119,1.01)+tooth(211,103,1.085,'molar')
  let pt=[500,202,1]
  const mol=up?tooth(453,102,1.055,'molar'):tooth(low?478:473,low?194:94,low?.79:.94,'molar',tilt)
  s+=mol
  s+=P('M60 234Q118 262 214 214Q298 269 414 223L426 282Q356 308 207 274Q127 295 60 272Z',fill('gum'),'none',0,'opacity=".65"')
  const cover=up?'M424 221Q536 260 685 211L751 231V292Q591 273 420 286Z':low?'M419 221Q485 150 700 145Q746 145 752 195L752 213Q593 193 425 253Z':'M443 250Q505 278 616 198Q729 145 751 207V284Q636 257 452 294Z'
  s+=P(cover,fill('gum'),'#cc8274',2,'opacity=".71"')
  if(!up)s+=P(low?'M425 248Q566 195 752 208L740 353L544 321L419 319Z':'M462 291Q625 230 731 247L721 362L605 338Z',fill('trab'),'none',0,'opacity=".36"')
  if(type==='impact'){pt=[426,222,0];s+=ring(421,224,34,40)}
  if(type==='partial'){pt=[480,139,1]}
  if(up){pt=[550,140,1]}
  if(type==='wisGum'){s+=E(535,238,84,56,fill('infection'));pt=[519,242,1]}
  if(type==='wisNumb'){s+=flash(607,324,118)+ring(605,309,105,66);pt=[604,302,1]}
  if(type==='pressure'){s+=move('drop 28 -19',arrows(563,161,135,77));pt=[501,202,0]}
  if(type==='buried'){s+=measure(709,150,177,90);pt=[538,271,1]}
  if(type==='nerve'||type==='buried'){
   const route='M84 420C253 410 398 438 537 419Q702 409 734 356'
   s+=P(route,'none','#f8ecd1',30)+P(route,'none','#d69138',21)+P(route,'none','#ffe17e',13)
   if(type==='nerve'){s+=move('fade',P('M480 423Q679 420 733 357','none','#e78b38',8));pt=[632,407,1]}
  }
  return [s,...pt]
 }
 function joint(type){
  const face='M305 110Q321 45 430 41Q560 32 610 134Q646 207 598 281L583 324L591 445H389L382 399Q343 406 290 388C252 381 283 349 267 338Q263 332 275 318L262 308L274 285C270 279 250 274 241 267Q227 258 248 241L285 194Q279 153 305 110Z'
  let s=P(face,fill('skin'),'#cba795',3)+P('M304 182Q322 165 356 181M308 194Q329 205 345 192M282 297L320 306L277 313','none','#805a4c',4)+E(522,215,23,42,'#e7bea2','#c79e88',3)+P('M513 208Q543 178 534 218L522 236','none','#f9ebd5',7)
  const upper='M317 222C342 222 382 180 413 197Q439 202 448 183Q464 164 482 188L473 202Q454 212 437 211Q397 215 381 265L317 270Z'
  const mandible='M310 317Q410 320 431 291L452 242Q437 227 447 218C457 202 485 214 482 234L476 342Q475 367 457 370L322 394Q295 394 296 359Z'
  const row=rep(5,i=>B(309+i*23,282,24,23,7,fill('enamel'),'#b19575',1.6))
  const disc='M441 203Q456 196 477 202Q486 206 482 212Q455 207 441 212Q435 210 441 203Z'
  s+=P(upper,fill('bone'),'#b78e69')+G('translate(0 -17)',row)
  const lower=P(mandible,fill('bone'),'#bd946c',3)+P(mandible,fill('trab'),'none',0,'opacity=".39"')+G('translate(1 9)',row)
  s+=type==='jawOpen'?move('rotate -14 462 225',lower):lower
  s+=P(disc,'#386b9d','#224b74',2)
  let pt=[461,205,1]
  if(type==='jawOpen'){s+=move('fade',arrows(236,371,90,71));pt=[304,338,0]}
  if(type==='temple'||type==='muscle'){
   s+=P('M415 245Q425 186 364 133C352 92 438 65 499 103Q537 139 438 173L431 241Z','#cd705e','#bd6452',2,'opacity=".62"')+rep(7,i=>P(`M${370+i*20} 116Q427 166 423 229`,'none','#f3c8af',2))
   pt=[426,144,0]
  }
  if(type==='masseter'||type==='muscle'){
   s+=P('M404 218L465 223L456 344L400 355Z','#cb6759','#b85544',2,'opacity=".8"')+rep(6,i=>P(`M${409+i*9} 226L${403+i*9} 343`,'none','#f0ad94',2));pt=[431,283,1]
  }
  if(type==='jawJoint'||type==='disc')s+=flash(462,207)+ring(462,207,50,48)
  if(type==='jawBone'){s+=P(mandible,'#467eb536',diagramInk,4);pt=[435,348,1]}
  return [s,...pt]
 }
 function fixture(x,y,w=1){
  const post='M-48 0H48L41 150Q38 184 0 190Q-38 184 -41 150Z'
  let s=P(post,fill('titanium'),'#556774',2.6)
  for(let i=0;i<10;i++){
   const a=9+i*16,b=52-i*.67-Math.max(0,i-7)*3.3
   s+=P(`M${-b+6} ${a}L${b-6} ${a-5}Q${b+4} ${a-5} ${b} ${a+2}L${-b} ${a+11}Q${-b-6} ${a+8} ${-b+6} ${a}Z`,fill('steel'),'#677682',1.5)
  }
  return T(x,y,s+B(-52,-9,104,14,4,fill('titanium'),'#627783'),w)
 }
 function abut(x,y,w=1){
  return T(x,y,P('M-45 -65H45L38 -24L48 -6L40 0H-40L-49 -6L-39 -25Z',fill('titanium'),'#536270',2)+B(-52,-56,104,10,2,fill('steel')),w)
 }
 function implant(type){
  if(type==='sinus'){
   let s=P('M130 253Q110 162 237 120Q405 73 564 108Q696 124 670 268L660 321Q514 346 415 340Q280 332 152 322Z',fill('bone'),'#ab8866')+P('M148 247Q127 154 262 123L569 117Q675 135 651 304Q428 341 160 305Z',fill('trab'))+P('M247 87Q429 42 614 109C639 160 574 253 508 264C431 283 312 265 273 217Q212 155 247 87Z',fill('paper'),'#74aeb4',6)+P('M152 306Q380 344 661 309L657 353Q402 384 151 354Z',fill('gum'))+rep(4,i=>G(`translate(${175+i*116} 442) scale(.85 -.85)`,crown('premolar',0,0)))
   return [s,448,220,1]
  }
  const lack=['ridgeLow','graft','graftWide','socket'].includes(type),loss=['periBone'].includes(type),scope=type==='graftWide'?155:93
  let s=bank(264,91,709,199)+tooth(116,95,1.14)+tooth(536,95,1.14)
  let pt=[399,320,0]
  if(lack){
   s+=P('M251 194Q301 326 395 325Q522 330 551 194L534 173H261Z','#f7fbfd')+
   P('M247 202C290 286 337 311 402 309C490 307 531 265 552 202L550 264Q532 344 415 359Q267 350 241 250Z',fill('ridge'),'#cd7367',2)
   pt=[398,339,0]
   if(type==='ridgeLow')s+=dash('M256 209H540')+measure(423,214,92,90)
   if(type==='socket')s+=P('M352 312Q394 299 448 313L419 393Q390 431 362 388Z','#c19277','#916b53',4)
   if(type==='graft'||type==='graftWide'){
    const graft=P(`M${400-scope} 246Q400 190 ${400+scope} 246Q479 329 397 330Q331 318 ${400-scope} 246Z`,'#ebd8af','#958967')+
     rep(58,i=>{const y=232+Math.floor(i/10)*15,x=400+((i%10)-4.5)*scope/5.9*(1-(y-232)/173);return E(x,y+(i*13)%8,8+i%5,7+i%4,i%3?'#f7ebd7':'#e6c08c','#bd9e75',1)})+
     P(`M${400-scope} 246Q399 188 ${400+scope} 246`,'none',diagramInk,5)
    s+=move('fade',graft);pt=[386,270,0]
   }
   return [s,...pt]
  }
  const tilted=type==='axis',loose=type==='loose',part=type==='screw',low=loss?61:0
  if(loss)s+=P('M283 187L352 272H447L515 184Z','#f7fafc')+P('M285 201L360 270H443L519 194Q479 345 397 335Q311 318 285 201Z',fill('gum'))
  const base=fixture(399,242)+abut(399,241)
  const cap=crown('molar',285,72,1.135,1.03,true)
  if(type==='boneImplant'||type==='integrate'){
   s+=P('M340 246L338 337Q350 450 405 447Q468 436 461 244','none','#fff',10)+move('fade',P('M338 246L339 361Q344 442 402 443Q456 438 460 356L460 246','none',diagramInk,6))
   pt=[454,343,1]
  }
  if(type==='single')pt=[390,312,0]
  if(tilted)s+=move('rotate 9 399 225',G('rotate(-9 399 225)',base+cap+dash('M399 34V440')))+arrows(445,45,0,80)
  else s+=base+(part?G('translate(0 -62)',cap):loose?move('sway 398 203',cap):type==='implantCap'?move('drop 0 -55',cap):cap)
  s+=G(`translate(0 ${low})`,P('M98 212Q181 261 272 199C322 183 355 230 397 226Q474 217 529 199Q602 243 699 207L706 263Q604 286 529 271Q492 266 456 272Q387 255 347 271Q303 280 246 271Q170 282 95 261Z',fill('ridge'),'none',0,'opacity=".58"'))
  if(type==='implantCap'||loose){pt=[408,133,1];if(loose)s+=arrows(460,57,0,49)+arrows(330,57,180,47)}
  if(type==='implantLoad'){s+=move('drop 0 -32',arrows(398,87,90,52));pt=[395,92,0]}
  if(part){s+=B(389,143,20,115,5,fill('titanium'),diagramInk,3)+B(380,140,38,16,4,fill('steel'),diagramInk,3);pt=[403,176,0]}
  if(type==='implantGum'||type==='peri'||loss){
   if(type!=='implantGum')s+=E(450,230+low,98,68,fill('infection'))
   pt=[450,loss?334:227,1]
  }
  if(type==='adjacent'){s+=ring(213,155,80,85);pt=[196,123,0]}
  return [s,...pt]
 }
 function arch(type){
  let pt=[409,283,0]
  const few=type==='few',mix=type==='mixed',rem=['removable','anchors','snap'].includes(type)
  const temp=type==='temporary'
  let s=bank(335,47,753,265)
  if(few||mix){
   s+=tooth(90,108,1.09,'premolar')+tooth(562,115,1.045,'premolar')
   if(mix)s+=fixture(389,284,.79)+abut(389,282,.85)+rep(2,i=>crown('premolar',254+i*132,124,1.02,1.03,true))
   else s+=P('M223 259Q400 280 564 258L559 293H227Z',fill('gum'))
   s+=ring(171,191,85,88);return [s,165,159,0]
  }
  const free=type==='cantilever'
  const slots=rem?[244,556]:free?[183,405,560]:[151,322,480,647]
  if(type!=='removable')s+=slots.map(x=>fixture(x,297,.7)+(rem?B(x-22,240,44,57,17,fill('titanium'),'#617486')+E(x,245,26,16,fill('steel'),'#65767e'):abut(x,295,.72))).join('')
  let top=P('M84 220Q407 195 717 220Q738 272 693 275Q414 296 112 276Q66 274 84 220Z',rem?fill('base'):temp?fill('resin'):fill('gum'),'#ce9584',2)+rep(6,i=>crown('premolar',74+i*109,125+(i===0||i===5?0:9),.824,1.02,true))
  if(rem){
   const height=type==='snap'?0:-57
   if(type==='snap')s+=move('drop 0 -61',top,.09,.74)
   else s+=T(0,height,top)
   if(type==='removable'){s+=arrows(408,255,90,42);pt=[423,278,1]}
   else {s+=ring(244,256,48,45);pt=[245,246,0]}
  }else{
   s+=top
   if(type==='bridgeLoad'||free){
    s+=move('drop 0 -41', (free?[674]:[150,400,648]).map(x=>arrows(x,134,90,55,free?rose:diagramInk)).join(''))
    if(free)s+=measure(562,322,132)
    pt=free?[663,179,1]:[396,154,0]
   }else if(type==='spanHalf'||type==='spanAll'){
    const wid=type==='spanHalf'?323:653
    s+=move('fade',B(73,99,wid,229,44,'#32689c18',diagramInk,5,'stroke-dasharray="12 8"'));pt=[187,157,0]
   }else if(temp){pt=[428,259,1]}
   else {s+=flash(480,308,80);pt=[478,320,1]}
  }
  return [s,...pt]
 }
 const frontPath='M-58 16C-48 3 -31 -13 0 -13C41 -13 62 21 60 66L54 151Q48 177 25 176L-26 176Q-56 176 -57 155C-59 127 -68 36 -58 16Z'
 function incisor(i,color='front'){
  return P(frontPath,fill(color),'#bb9a75',2)+P(frontPath,fill('sides'),'none',0,'opacity=".48"')+
  P('M-51 85Q-51 34 -29 18Q-43 48 -43 122Q-50 142 -51 85Z','#ffffffa3')+
  P('M-40 165Q0 172 44 164','none','white',4)+P('M29 68Q38 107 25 151','none','#f2e4cc',2)
 }
 function front(type){
  const crooked=['crowd','align'].includes(type),braces=type==='bracket',smile=type==='smile'
  let s=P('M70 158Q381 90 730 158L723 277L98 278Z',fill('gum'),'#cb776d',2)
  const units=[[119,.73,4,11],[207,.8,17,7],[331,1.13,0,0],[469,1.13,0,0],[590,.8,17,-7],[679,.73,4,-11]]
  const build=i=>{
   let [x,sc,dy,r]=units[i]
   let color=type==='crownShade'&&i===2?'cool':type==='swatch'&&i===2?'warm':'front'
   const b=T(x,198+dy,G(`rotate(${r} 0 0)`,incisor(i,color)),sc)
   let from=i===2?-25:i===3?-8:0
   return crooked&&from?(type==='align'?move(`straight ${x} 202 ${from} ${i===2?34:-13}`,b):G(`translate(${i===2?34:-13} 0) rotate(${from} ${x} 202)`,b)):b
  }
  s+=[0,5,1,4,3,2].map(build).join('')
  s+=P('M71 186Q113 148 159 218Q219 149 257 215Q317 137 400 215Q482 140 538 216Q584 150 639 216Q692 138 730 191L726 136Q403 56 73 141Z',fill('ridge'),'#ce8172',2)
  s+=P('M91 150Q145 126 256 128Q403 87 698 141','none','#ffd9c8',7,'opacity=".64"')
  let pt=[336,305,0]
  if(smile){
   const lip='M33 252Q256 79 344 102Q401 121 453 102Q530 87 767 252Q645 397 537 407Q412 453 266 402Q116 384 33 252Z M63 255Q407 440 737 255Q492 179 407 205Q287 184 63 255Z'
   s=`<defs><clipPath id="${key}-lip"><path d="M33 252Q256 79 344 102Q401 121 453 102Q530 87 767 252Q645 397 537 407Q412 453 266 402Q116 384 33 252Z"/></clipPath></defs>`+P('M33 249Q200 156 401 158Q641 177 767 249L628 377L266 402Q100 365 33 249Z','#713b3b')+`<g clip-path="url(#${key}-lip)">${G('translate(40 62) scale(.9 .76)',s)}</g>`+P(lip,fill('base'),'#b76469',2,'fill-rule="evenodd"')+P('M171 336Q390 453 641 338','none','#ffc2b7',8)
   pt=[340,292,0]
  }
  if(['edge','shade','margin','surfaceLight','scan','proportion'].includes(type)){
   if(type==='edge'){s+=P('M277 376Q340 390 389 373','none','#9ed9e8',17);pt=[331,384,0]}
   if(type==='shade'||type==='margin'){s+=P('M268 206Q325 155 391 207','none',type==='shade'?'#dea25e':diagramInk,9);pt=[344,187,1]}
   if(type==='proportion'){s+=measure(268,415,125)+measure(245,204,181,90);pt=[244,259,0]}
   if(type==='scan'){s+=move('sweep 530 0',B(125,130,10,296,5,'#467ebd')+B(90,128,79,296,6,'#7db4fd22'));pt=[436,367,1]}
   if(type==='surfaceLight'){s+=move('sweep 49 0',P('M285 221Q274 263 302 361L335 352Q302 305 331 223Z','#ffffffd8'));pt=[334,293,0]}
  }
  if(['veneer','bond'].includes(type)){
   const veneer=P(frontPath,fill('cool'),'#8cb7bf',3)+P('M-42 135Q-59 42 -22 12Q-43 62 -29 162Z','#ffffffdc')+P('M-41 162Q2 174 37 162','none','#cedde5',6)
   s+=T(330,195,P(frontPath,type==='bond'?'#86b1e261':'#94becc50',diagramInk,4),1.14)+move('drop -48 68',T(333,198,veneer,1.12),.08,.84);pt=[312,324,0]
  }
  if(type==='stain'){s+=P('M268 226Q336 204 390 213Q357 220 280 260Z','#c79d5c','none',0,'opacity=".72"')+P('M280 237L294 301M371 219L362 241','none','#b4854e',7);pt=[298,235,0]}
  if(type==='swatch'){s+=T(414,264,B(-17,68,34,123,12,fill('titanium'))+P('M-48 13Q-40 -21 0 -22Q46 -22 51 13L43 100Q8 115 -43 101Z',fill('cool'),'#b19e80',2));pt=[401,262,1]}
  if(type==='crownShade'){s+=dash('M264 213Q333 157 397 219');pt=[333,281,0]}
  if(type==='crowd'||type==='align'){s+=move('fade',arrows(267,408,180,108)+arrows(520,408,0,106));pt=[357,312,1]}
  if(type==='aligned')s+=dash('M403 94V424')
  if(type==='retainer'||braces){
   const wire='M92 263Q406 315 703 263'
   if(braces)s+=units.map(([x],i)=>T(x,[262,278,288,288,278,262][i],B(-26,-25,52,51,7,fill('titanium'),'#657584')+B(-14,-19,28,39,5,fill('steel'),'#60758a'))).join('')
   s+=P(wire,'none','#566978',10)+P(wire,'none','#e1ebed',4)
   if(!braces)s+=P('M93 264L89 201 M702 264L713 199','none','#738999',9)
   pt=[331,289,0]
  }
  if(['tray','trayOff','trayGap','attachment','elastic'].includes(type)){
   const guard=P('M69 217Q111 171 156 221Q207 178 267 217Q315 156 398 223Q469 153 538 217Q593 175 638 224Q695 170 727 214L727 333Q698 364 632 351L552 366Q508 418 400 399Q302 420 245 366L161 358Q96 365 75 326Z',fill('glass'),'#62a6b7',4)+P('M90 322Q134 353 173 340L259 361Q304 403 402 389Q486 406 551 357L685 334','none','white',7)
   const dy=type==='trayGap'?45:0
   s+=type==='trayOff'?move('sweep 0 58',guard):type==='tray'?move('drop 0 62',guard):T(0,dy,guard)
   if(type==='attachment'||type==='elastic')s+=B(288,264,43,35,6,fill('paper'),'#90afba',2)+B(472,269,43,35,6,fill('paper'),'#90afba',2)
   if(type==='elastic'){s+=P('M311 278L185 393Q171 409 183 412Q189 416 209 399L320 288Z','#e1bb7b','#b98853');pt=[256,341,0]}
   else pt=type==='attachment'?[304,276,0]:[460,type==='trayGap'?421:type==='trayOff'?432:392,1]
  }
  return [s,...pt]
 }
 function contactArt(type){
  let jaw=rep(3,i=>crown('molar',127+183*i,231+(i===1?0:2),.89,1.13))+P('M110 324Q209 392 304 326Q400 399 493 326Q611 387 689 323L689 415Q400 477 109 411Z',fill('gum'),'#d48d7c')
  let upper=G('translate(0 455) scale(1 -1)',jaw)
  const spl=type==='splint'
  return [jaw+(spl?G('translate(0 -24)',upper)+P('M129 215Q266 193 398 213T673 210L665 247Q520 266 382 247T126 245Z',fill('glass'),'#3a99ac',4):move('drop 0 -35',upper))+arrows(398,184,90,72)+arrows(398,281,-90,63),396,spl?227:234,0]
 }

 function consult(type){
  const navy=fill('blue'),accentFill=fill('navyAccent'),paper=fill('paper'),metal=fill('titanium'),skin=fill('skin')
  const tick=(x,y,r=53)=>T(x,y,move('fade',E(0,0,56,56,accentFill,'white',8)+P('M-25 2L-7 19L25 -18','none','#fff',11),.18,.52),r/53)
  const chip=(x,y,angle)=>G(`translate(${x} ${y}) rotate(${angle})`,B(-72,-28,144,56,28,paper,'#778fa3',2)+P('M0 -28H-44A28 28 0 0 0 -44 28H0Z',accentFill)+B(-54,-19,101,9,5,'#ffffff96'))
  const heart=P('M0 32Q-56 -1 -34 -24Q-16 -42 0 -22Q16 -42 34 -24Q56 -1 0 32Z','#dc716b')
  const stand=shade(400,446,279,28)
  const sheet=stand+B(227,102,351,333,29,navy)+B(241,118,323,302,21,paper)+B(320,88,164,58,19,metal,'#b2bac0')+B(357,107,90,16,8,'#344e60')
  if(['chart','estimate','record'].includes(type)){
   let s=sheet+(type==='chart'?T(309,206,heart):T(261,161,crown('premolar',0,0,.64,.69)))+B(380,184,128,14,7,navy)+B(380,211,91,12,6,'#a1b6c4')
   s+=rep(3,i=>T(280,277+46*i,B(0,-10,154+(i%2)*30,14,6,'#c5d5df')+(type==='estimate'?B(205,-10,42,14,6,accentFill):P('M197 -5L205 4L221 -13','none',diagramInk,6))))
   s+=type==='record'?tick(540,367,67):type==='estimate'?ring(508,313,49,83):ring(311,200,59,54)
   return [s,...type==='chart'?[309,203,0]:type==='record'?[444,278,1]:[503,272,1]]
  }
  if(['schedule','recall','calendar'].includes(type)){
   let s=stand+B(181,120,437,313,36,navy)+B(187,120,426,300,31,paper)+P('M187 219V148Q187 116 218 116H580Q613 116 613 148V219Z',accentFill)+rep(3,i=>B(256+132*i,91,24,76,12,metal,'#adc1d7'))
   s+=rep(15,i=>B(221+75*(i%5),246+54*Math.floor(i/5),54,36,9,(i===3||i===11&&type==='schedule')?'#abc6e6':'#e2e9ee'))
   s+=move('drop 0 -41',ring(473,264,39,34))+(type==='recall'?tick(565,377,69):type==='schedule'?dash('M491 298Q519 359 346 370')+arrows(329,371,180,53):tick(474,264,21))
   return [s,473,263,1]
  }
  if(type==='meds'){
   const bottle=B(228,144,214,284,37,paper,'#9bb5be',3)+B(244,91,181,72,16,accentFill,'#183f64')+rep(13,i=>B(254+13*i,102,4,47,2,'#ffffff53'))+B(230,224,210,139,2,navy)+P('M310 249H356V272H380V313H356V338H310V313H287V272H310Z','#fff')+B(242,173,14,226,7,'#ffffff64')
   return [stand+bottle+move('drop 0 -110',chip(482,396,8)+chip(550,323,-46)),537,331,1]
  }
  if(type==='monitor'||type==='pressureCheck'||type==='glucose'||type==='recovery'){
   const sugar=type==='glucose',press=type==='pressureCheck',recover=type==='recovery'
   let s=stand+B(355,323,90,97,21,metal)+B(248,404,311,34,16,navy)+B(167,109,468,253,35,navy)+B(175,107,449,242,32,paper,'#aec7d6',3)+B(195,126,410,189,19,'#133448')
   s+=rep(11,i=>P(`M${224+35*i} 143v154`,'none','#26485a',2))+rep(5,i=>P(`M207 ${149+35*i}H592`,'none','#26485a',2))
   if(sugar)s+=move('drop 0 -20',P('M403 148C392 172 341 214 352 251C366 316 467 300 455 234Q452 215 403 148Z',fill('nerve'))+P('M367 246Q369 270 390 275','none','#f9c3c1',8))+tick(529,342,65)
   else if(press)s+=E(387,221,78,78,paper)+rep(9,i=>G(`rotate(${-128+i*32} 387 221)`,P('M387 150V164','none','#527485',5)))+move('rotate 137 387 221',P('M387 221L334 246','none',rose,8))+E(387,221,12,12,navy)+P('M589 318Q714 444 569 421','none','#647684',10)+G('rotate(-15 539 388)',B(469,337,136,93,26,accentFill)+B(490,337,36,93,11,'#446e97'))
   else s+=P('M217 235H259L275 194L300 265L331 159L355 283L377 231H415L429 210L454 244L475 190L501 238H565','none','#afd4ff',7)+move('sweep 334 0',B(216,148,7,147,4,'#cedfff8f'),.02,.94)+(recover?tick(528,341,75):T(552,169,heart,.73))
   return [s,...sugar?[398,239,0]:press?[391,219,0]:recover?[528,336,1]:[334,222,0]]
  }
  if(type==='signal'){
   const hand='M312 391C290 355 251 295 234 259Q222 223 257 232L308 282L296 151Q294 117 325 123Q340 126 341 158L354 232L351 107Q354 76 378 82Q396 84 395 111L399 226L410 120Q415 86 439 97Q452 102 452 124L446 243L468 174Q474 151 493 155Q513 161 508 190L490 298Q486 359 451 395Z'
   return [stand+move('drop 0 64',P(hand,skin,'#b98862',4)+P('M309 282Q359 294 358 344M360 273Q414 253 457 265','none','#ce976e',4)+B(301,373,164,61,21,accentFill)+rep(3,i=>G(`rotate(${i*39-41} 392 227)`,P('M539 226L580 226','none',diagramInk,9)))),445,248,1]
  }
  if(type==='noDrive'){
   const car=E(397,265,144,144,'none',navy,36)+P('M266 245H527M397 265V397','none','#395872',38)+E(397,265,57,48,navy)
   return [stand+car+move('fade',E(397,265,176,176,'none','#c7574e',16)+P('M269 143L521 389','none','#c7574e',18)),504,176,1]
  }
  const bust=(x,y,jacket,flip)=>T(x,y,G(`scale(${flip} 1)`,P('M-115 93Q-108 -5 -21 -12V-33H24V-12Q106 -10 115 93Q0 118 -115 93Z',jacket,'#83a5b9',3)+P('M-25 -44V-8L6 55L32 -9V-45',skin)+E(5,-83,54,67,skin,'#aa856e',2)+P('M-46 -54Q-83 -136 -18 -155Q45 -173 65 -114Q14 -113 2 -129L-35 -85Z',navy)+E(33,-85,4,5,deep)+P('M26 -51Q34 -48 44 -55','none','#ac7164',4)))
  let s=stand+bust(258,329,accentFill,1)+bust(539,329,type==='companion'?navy:paper,-1)
  if(type==='talk')s+=move('drop 0 -26',B(317,78,161,89,33,navy)+P('M414 157L439 186L439 157Z',navy)+rep(3,i=>E(365+i*33,122,8,8,'#fff')))
  else s+=tick(399,357,60)
  return [s,...type==='talk'?[399,119,0]:[533,260,1]]
 }

 // Small, static views share the same shapes and gradients as the Q&A illustrations.
 function stepArt(type){
  const paper=fill('paper'),silver=fill('steel'),navy=fill('navyAccent')
  if(type==='paste'){
   const tube=G('rotate(19 370 175)',P('M188 92H515L478 249Q366 286 226 249Z',paper,'#708da2',5)+
    B(186,79,333,24,4,silver)+P('M201 138Q279 116 367 162T501 146L484 209Q403 240 322 190Q260 157 215 204Z',navy)+
    B(293,257,119,41,10,navy)+rep(7,i=>P('M'+(305+15*i)+' 264v24','none','#93b1ca',3)))
   return shade(406,453,274,30)+tube+G('rotate(-5 400 360)',
    B(152,386,544,40,20,navy)+B(474,376,234,61,29,fill('glass'),'#658da5',3)+
    rep(14,i=>B(165+17*i,330+i%3*3,18,62-i%3*3,4,paper,'#81aac2',2))+
    P('M181 332Q197 283 274 300Q315 322 355 300Q385 301 394 332Z','#a2d8cc','#5d9e96',4))
  }
  if(type==='dam')return shade(400,446,254,26)+
    P('M136 100Q400 42 664 100Q718 267 664 411Q400 462 136 411Q85 266 136 100Z','#8bcabf','#518c87',5)+
    P('M148 118L303 205M651 118L501 205M147 395L308 318M652 395L496 318','none','#bee8dc',12)+
    E(400,264,174,121,silver,'#647882',6)+E(400,264,145,98,'#668283')+crown('molar',268,146,1.32,1.5)+
    P('M250 300Q400 417 550 300','none','#eef6fc',14)
  if(type==='gauze')return shade(403,449,261,31)+G('rotate(-13 397 246)',
    B(177,146,444,276,20,'#d4dfe5','#8299a6',4)+B(177,121,444,281,20,'#e8f1f7','#94aebd',4)+
    B(177,94,444,284,20,paper,'#7995a6',4)+rep(21,i=>P('M'+(195+i*20)+' 108v257','none','#e1eaf0',4))+
    rep(13,i=>P('M191 '+(113+i*20)+'h416','none','#d2dfe9',4))+
    B(324,199,147,49,6,'#5c9786')+B(373,150,49,147,6,'#5c9786'))
  if(type==='gel')return front('shade')[0]+
    P('M83 214Q212 165 398 203T704 215','none','#7fbdb0',23)+
    G('rotate(-38 429 303)',B(394,299,80,28,12,navy)+B(469,304,150,18,6,silver)+B(602,289,193,48,12,navy))
  if(type==='timer')return shade(402,452,230,23)+E(400,259,180,180,silver,'#668396',4)+
    E(400,259,157,157,paper,navy,6)+rep(12,i=>G('rotate('+(i*30)+' 400 259)',P('M400 115v22','none',navy,8)))+
    P('M400 165V259L481 300','none',navy,16)+E(400,259,17,17,navy)
  return paintScene(type)[0]
 }
 if(kit.forSteps){
  const drawings=stages.map(type=>{
   const art=stepArt(type)
   return `<g id="${key}step-${type}">${art}</g>`
  })
  return '<defs>'+gradients+drawings.join('')+'</defs>'
 }
 function paintScene(type){
  if('surface side deep dentin anaesthetic resin inlay crown pulp apex canalFill canals branch crack fracture enamel innerShade root'.split(' ').includes(type))return cutaway(type)
  if('wear recede wearSmall neckRepair brush boneLow gingivitis pocket periodontitis mobility tartar compare'.split(' ').includes(type))return gums(type)
  if('erupt impact wisGum wisNumb pressure partial buried nerve'.split(' ').includes(type))return thirdMolar(type)
  if('disc jawOpen jawJoint temple masseter muscle jawBone'.split(' ').includes(type))return joint(type)
  if('axis boneImplant implantCap graft implantGum single ridgeLow integrate sinus graftWide loose screw implantBody peri periBone implantLoad socket adjacent'.split(' ').includes(type))return implant(type)
  if('bridgeLoad bridge mixed few temporary spanAll spanHalf cantilever removable fixed anchors snap'.split(' ').includes(type))return arch(type)
  if('proportion veneer shade edge scan smile bond margin surfaceLight stain swatch crownShade trayOff tray crowd align attachment elastic trayGap aligned retainer bracket'.split(' ').includes(type))return front(type)
  if('bite splint'.split(' ').includes(type))return contactArt(type)
  if('signal schedule estimate recall monitor chart recovery talk pressureCheck meds companion noDrive glucose record calendar'.split(' ').includes(type))return consult(type)
  throw new Error('알 수 없는 그림 '+type)
 }
 return '<defs>'+gradients+'</defs>'+stages.map(([type],i)=>{
  const [art,x,y,side]=paintScene(type),lx=side?647:153
  const line='M'+lx+' 83V'+Math.min(y-6,Math.max(93,Math.round(y*.53)))+'L'+x+' '+y
  const leader=move('trace',P(line,'none','#faffff',10,'pathLength="1"')+P(line,'none','#295579',4,'pathLength="1"'),0,.23)
  const detail=['surface','dentin','deep','side','crack','fracture','wearSmall','wear','resin','inlay','tartar','apex','pocket','screw'].includes(type)
  const r=detail?11:15
  const pin=move('fade',flash(x,y,detail?30:44)+E(x,y,r,r,'#163f67','#fff',5)+E(x,y,r*.3,r*.3,'#fff'),.12,.24)
  return '<g class="learn-scene" data-frame="'+i+'" data-side="'+side+'"'+(i?' style="display:none"':'')+'>'+art+leader+pin+'</g>'
 }).join('')
}


// 말풍선과 본문 사이에 모식도를 붙입니다. 환자용 원고와 그림의 짧은 표지는 별개입니다.
function attachLesson(html,k,i,level=4){
 const plan=visualLessons[k]?.[i]
 if(!plan)return html
 const id=++studySerial
 const guide=`<section class="study guided" data-topic="${k}" data-num="${i}" data-keep>${drawHeader(level,id,plan).replace(/>\s+</g,'><')}</section>`
 if(html.includes('class="letter-body"'))return html.replace(/<section class="letter-body"[^>]*>/,start=>start+guide)
 if(html.endsWith('</p>')&&html.indexOf('</p>')===html.length-4)return html+'<section class="letter-body guided-short">'+guide+'</section>'
 return html.replace('</p>',()=>'</p>'+guide)
}
function lessonPanel(lesson,id,head){
 const [lead,title,...parts]=lesson
 const text=lead+' '+title
 const svg=studyDrawing(id,parts)
 const sides=Array.from(svg.matchAll(/data-side="(\d)"/g),m=>m[1])
 const units=s=>[...s].reduce((a,c)=>a+(c===' '?.3:c==='?'||c===','?.45:1),0)
 const size=(s,width,max)=>Math.min(max,width/units(s)).toFixed(2)+'cqw'
 const pts=parts.map(([,name,tip],i)=>`<span class="lesson-flag" data-dir="${sides[i]}" data-label="${tip}" style="--flag-size:${size(tip,38,5.4)}" aria-hidden="true" ${i?'hidden':''}></span>`).join('')
 const stops=parts.map(([,name,tip],i)=>`<button type="button" class="oc-tab" data-chapter="${i}" data-label="${name}" style="--tab-size:${size(name,88/parts.length,5.1)}" aria-label="${name} 그림 보기" aria-pressed="${i===0}" aria-controls="oc-model-${id}"><span class="oc-meter"></span></button>`).join('')
 return `<span class="oc-player" role="group" aria-label="${text} 설명용 모식도" style="--count:${parts.length};--hsize:${size(title,62,7.45)};--lsize:${size(lead,61,5.73)}">${head}
  <span class="oc-view"><span class="oc-screen" id="oc-model-${id}" role="img" aria-label="${parts[0][2]}">${svg}${pts}</span>
  <button class="oc-next" type="button" aria-controls="oc-model-${id}" aria-label="다음 장면 보기"></button></span>
  <span class="oc-stops" role="group" aria-label="그림으로 보고 싶은 부분 선택">${stops}</span></span>`
}
function initAtlasGroup(group,plan){
 const root=group.closest('.read-copy')
 const parts=plan.slice(2)
 const steps=parts.map(([,name,label])=>[name,label,`${name}, ${label} 모식도`,3900])
 const flags=[...group.querySelectorAll('.lesson-flag')]
 const next=group.querySelector('.oc-next')
 const panes=[...group.querySelectorAll('.learn-scene')].map(el=>({
  el,moves:[...el.querySelectorAll('[data-track]')].map(node=>{
   const [kind,...v]=node.dataset.track.split(' ')
   const [start,stop]=node.dataset.ease.split(',').map(Number)
   return {node,kind,v:v.map(Number),start,stop}
  })
 }))

 const lead=root.querySelector('.prose-lead')
 const rows=[...root.querySelectorAll('p.prose-line,p.prose-box,p.prose-close,[data-consults] p.prose-lead')].filter(el=>!el.matches('.study'))
 const lines=[lead,...rows]
 const link=parts.map(part=>Math.min(rows.length,Number(part[3])))
 let current=0
 const preferred=new WeakMap()
 const ties=lines.map((line,j)=>{
  const ids=link.flatMap((n,i)=>j===n?[i]:[])
  if(!line||!ids.length)return []
  const words=line.querySelectorAll('.answer-key')
  for(const word of words){
   const matches=ids.filter(i=>parts[i][4]&&word.textContent.includes(parts[i][4]))
   if(matches.length===1)preferred.set(word,matches[0])
   else if(matches.length>1)preferred.set(word,matches)
  }
  const action=ev=>{
   if(ev.target.closest('button,a')||window.getSelection()?.toString())return
   if(ev.type==='keydown'){
    if(ev.key!==' '&&ev.key!=='Enter')return
    ev.preventDefault()
   }
   const word=ev.target.closest('.answer-key')||ev.target.closest('.service-row')?.querySelector('.answer-key')
   const pick=word?preferred.get(word):null
   const list=Array.isArray(pick)?pick:ids
   const c=typeof pick==='number'?pick:list[(list.indexOf(current)+1)%list.length]
   studyActions.get(group)?.jump(c,true)
  }
  if(!line.querySelector('button,a')){
   line.tabIndex=0;line.setAttribute('role','button')
   line.setAttribute('aria-controls',group.querySelector('.oc-screen').id)
   line.setAttribute('aria-description',ids.map(i=>steps[i][0]).join(', ')+' 그림 보기')
   line.addEventListener('keydown',action)
  }
  line.addEventListener('click',action)
  line.classList.add('lesson-ref')
  return ids
 })
 function select(i){
  current=i
  panes.forEach(({el},j)=>{el.style.display=i===j?'':'none';flags[j].hidden=i!==j})
  next.setAttribute('aria-label','다음 장면 보기, '+steps[(i+1)%steps.length][0])
  lines.forEach((line,j)=>{
   if(!ties[j].length)return
   if(link[i]===j)line.setAttribute('aria-current','step')
   else line.removeAttribute('aria-current')
   for(const key of line.querySelectorAll('.answer-key')){
    const pick=preferred.get(key)
    key.classList.toggle('lesson-hit',link[i]===j&&(pick===i||Array.isArray(pick)&&pick.includes(i)))
   }
  })
 }
 function paint(i,t){
  for(const {node,kind,v:[x,y,a,d],start,stop} of panes[i].moves){
   const s=Math.min(1,Math.max(0,(t-start)/(stop-start))),p=s*s*(3-2*s),q=1-p
   let tr
   switch(kind){
    case 'trace':node.setAttribute('stroke-dasharray','1');node.setAttribute('stroke-dashoffset',(1-p).toFixed(3));continue
    case 'fade':node.setAttribute('opacity',p.toFixed(3));continue
    case 'pulse':tr=`translate(${x} ${y}) scale(${.7+.3*p+.58*Math.sin(Math.PI*p)}) translate(${-x} ${-y})`;break
    case 'drop':tr=`translate(${q*x} ${q*y})`;break
    case 'sweep':tr=`translate(${p*x} ${p*y})`;break
    case 'grow':tr=`translate(${x} ${y}) scale(1 ${a*q+p}) translate(${-x} ${-y})`;break
    case 'sway':tr=`rotate(${Math.sin(p*Math.PI*4)*3.2*q} ${x} ${y})`;break
    case 'rotate':tr=`rotate(${p*x} ${y} ${a})`;break
    case 'straight':tr=`translate(${q*d} 0) rotate(${q*a} ${x} ${y})`;break
   }
   if(tr&&node.getAttribute('transform')!==tr)node.setAttribute('transform',tr)
  }
 }
 return {steps,select,paint}
}

function studyDrawing(serial,stages,forSteps=false){
 // 아래턱 부분틀니를 옆에서 본 개념도. 같은 모식도가 비교 화면에 여러 번 표시될 수 있습니다.
 const key='jaw-'+serial+'-'
 const fill=k=>'url(#'+key+k+')'
 const gradient=(name,colors,x1='0',y1='0',x2='1',y2='0',radial=false)=>{
  const stops=colors.split(' ').map(c=>{let [p,color,a]=c.split(':');return `<stop offset="${p}%" stop-color="#${color}" stop-opacity="${a||1}"/>`}).join('')
  return radial?`<radialGradient id="${key+name}" cx="${x1}" cy="${y1}" r="${x2}">${stops}</radialGradient>`:
    `<linearGradient id="${key+name}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops}</linearGradient>`
 }
 const vertical=(k,c)=>gradient(k,c,0,0,0,1)
 const radial=(k,c,x,y,r)=>gradient(k,c,x,y,r,0,true)
 const gradients=[
  radial('enamel','0:ffffff 28:fffefa 55:fffaf0 75:f7ebd6 91:e8d3b3 100:c5a487',.38,.24,.84),
  radial('ceramic','0:ffffff 35:fbfdff 68:f2f4f1 88:e4e5de 100:b8bbb6',.38,.22,.84),
  gradient('sides','0:8e694b:.26 6:ac8667:.10 15:ffffff:.25 33:ffffff:0 61:ffffff:0 81:f5dca6:.13 98:926c52:.26'),
  vertical('cusp','0:f8edda 31:fffefc 67:ffffff:.75 100:ffffff:0'),
  gradient('root','0:ab7958 7:dfb992 18:f1d4ac 35:fff0d2 57:faeace 78:eecfa5 93:d6ab83 100:a37255'),
  gradient('pulp','0:dea17f 48:efb78a 100:db8a70',0,0,.16,1),
  vertical('cortex','0:cca16f 20:f3d4a7 40:e9c696 78:f2d4a9 97:e0b47b 100:b9956a'),
  vertical('bone','0:e2c192 31:f6dfb9 69:f5ddb7 100:f4d8aa'),
  radial('pore','0:b7804b:.69 55:ca955e:.6 90:dfb07e:.38 100:e6be8b:0',.48,.3,.67),
  vertical('gum','0:bd6559 14:db8079 31:f3a29b 56:f5b0a2 84:f3b59c 100:e69b7c'),
  vertical('ridge','0:ec9892 25:ffcdc2 50:f7afa5 80:df857d 100:ad5e51'),
  radial('base','0:ffc1c3 39:f5a4a7 72:e98389 93:c76569 100:b45357',.47,.56,.65),
  vertical('steel','0:607381 16:99a9b0 38:f9feff 54:e6edef 70:8799a1 84:586874 100:adb7bc'),
  radial('reflect','0:ffffff 50:ffffff 81:edf4f9 100:d5e0ea',.45,.34,.62),
  gradient('plinth','0:a6b8cb 3:d5e0e7 9:f8fbfe 27:e0eaf1 42:f7fbff 71:cedce5 88:abbfce 98:dae8f3 100:9bafc2'),
  radial('ambient','0:344961:.34 58:476a86:.2 83:3d5b71:.085 100:3c617a:0',.5,.5,.5),
  radial('contact','0:684325:.64 55:633c24:.47 81:754828:.2 100:463429:0',.5,.5,.5),
  radial('shadow','0:593923:.27 68:613527:.09 100:513019:0',.5,.5,.5),
  radial('pinGlow','0:588fc9:.48 62:588fc9:.21 100:79a3d9:0',.5,.5,.5),
  gradient('sheen','0:ffffff:0 50:ffffff:.73 100:ffffff:0',0,0,.8,.3),
  vertical('neck','0:a36247:.39 55:c48060:.11 100:c48060:0')
 ].join('')
 // 작은 불규칙한 골소주 사이의 공간을 밝고 어둡게 표현합니다.
 let pores=''
 for(let j=0;j<7;j++)for(let i=0;i<10;i++){
  const n=(29*i+17*j+i*j*3)%13,a=n*29-130
  const x=i*17+(j%2?11:4)+(n%5),y=j*15+6+n%4
  pores+=`<g transform="translate(${x} ${y}) rotate(${a}) scale(${(.57+n%5*.119).toFixed(2)} ${(.56+n%7*.075).toFixed(2)})"><path d="M-7 0 Q-6-7 1-5 Q9-3 6 3 T-4 5 Q-8 5-7 0Z" fill="${fill('pore')}"/><path d="M-7 3 Q-3 9 4 5" fill="none" stroke="#ffefd0" stroke-width="2.6" opacity=".84"/></g>`
 }
 const mandible='M31 260Q29 244 51 248L218 241Q254 240 281 264C314 294 481 298 532 264Q553 246 593 238L733 231Q770 239 769 270L765 383C764 420 742 444 692 449Q405 473 110 449Q41 446 36 400Z'
 const trabecula='M44 280Q80 291 129 273Q171 269 223 281C277 278 287 326 367 328L438 328C533 324 508 286 574 280Q668 276 755 263L751 383Q748 423 699 432Q398 455 103 432Q52 427 49 385Z'
 const gums='M30 255Q28 231 51 214Q76 206 106 222Q123 226 139 209Q178 207 214 220Q249 210 271 230C295 258 320 272 361 271Q419 269 459 271C507 271 522 251 542 231Q576 209 616 221Q650 236 697 213Q749 192 767 240L769 276Q737 259 703 275Q674 291 636 286C587 278 564 278 527 307C480 345 334 344 287 310Q251 284 218 285Q191 292 158 278Q138 268 117 281Q92 294 68 283Q47 270 31 285Z'
 const gumFront='M31 256Q32 228 51 219Q69 259 103 250Q122 245 139 210Q164 251 194 253C235 259 252 226 265 227C297 245 293 267 356 272L471 272Q502 273 544 249C571 271 603 269 647 253Q702 239 731 215Q767 213 769 273Q735 259 703 275Q663 302 618 287C562 266 548 297 517 316C478 342 344 342 287 310Q247 281 214 288Q185 292 158 278Q138 267 117 281Q92 294 68 283Q47 270 31 285Z'
 const bicuspid='M4 32C5 16 17 6 33 6Q48 0 66 8C78 14 89 6 101 10Q128 12 131 32C136 51 128 78 116 97Q104 118 81 119Q58 123 35 111C15 98-5 54 4 32Z'
 const cuspid='M2 48Q9 32 32 10Q48-9 60 2Q78 17 100 45Q115 69 94 104Q77 132 49 126Q15 124 5 91Q-2 72 2 48Z'
 const molar='M3 36C11 14 32 7 51 11Q65 12 83 5Q98-1 116 7Q131 14 151 8C178 3 198 17 200 37C202 56 197 87 181 104Q162 122 137 119L86 121C45 121 27 116 14 96Q-1 71 3 36Z'
 const shape=(id,d,attrs='')=>`<path id="${key+id}" d="${d}" ${attrs}/>`
 const use=(n,attrs='')=>`<use href="#${key+n}" ${attrs}/>`
 const crown=(id,x,y,sx=1,sy=1,repl=false)=>{
  const W=id==='incisor'?107:id==='molar'?201:133,h=id==='incisor'?126:120
  const furrows=id==='molar'?'M9 36Q18 15 47 23Q67 36 84 26T122 22Q146 34 158 24T194 31M60 30Q68 42 66 75M131 27Q118 46 122 72M83 25L101 12 114 25':
    id==='incisor'?'M11 44Q36 31 53 13L68 28Q87 37 98 47M52 14Q41 48 49 90':
    'M8 31Q28 11 44 21Q65 36 78 26C98 10 115 16 127 29M48 22Q54 12 65 14L77 23M65 30Q70 43 64 66'
  const lips=id==='molar'?'M11 36Q17 16 45 19Q68 31 89 18Q100 11 119 18Q136 27 155 19Q180 11 194 31L186 51Q133 34 100 54Q68 40 18 62Z':
   id==='incisor'?'M12 47Q30 24 53 5Q67 16 85 34Q46 16 24 74Z':
   'M11 28Q28 7 44 15Q65 4 80 17Q115 8 125 29C101 18 91 27 72 43Q65 39 51 31Q30 25 15 47Z'
  return `<g transform="translate(${x} ${y}) scale(${sx} ${sy})">
   ${use(id,`fill="${fill(repl?'ceramic':'enamel')}" stroke="${repl?'#b9b7af':'#c4a783'}" stroke-width="1.7"`)}
   ${use(id,`fill="${fill('sides')}"`)}
   <path d="${lips}" fill="${fill('cusp')}" opacity=".94"/>
   <path d="${furrows}" stroke="${repl?'#a6a9ac':'#c9a67b'}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".26" fill="none"/>
   <path d="${furrows}" stroke="#fdfbf7" transform="translate(0 3.2)" stroke-width="2" opacity=".75" fill="none"/>
   <ellipse cx="${W*.24}" cy="${h*.43}" rx="${W*.085}" ry="16" fill="white" opacity=".72" transform="rotate(13 ${W*.24} 50)"/>
   <ellipse cx="${W*.8}" cy="${h*.31}" rx="${W*.087}" ry="5.5" fill="#fff" opacity=".87" transform="rotate(-19 ${W*.8} 37)"/>
   <path d="M${W*.10} 62Q${W*.24} ${h-.5} ${W*.62} ${h-8}" stroke="white" stroke-width="2.7" opacity=".48" fill="none" stroke-linecap="round"/>
   </g>`
 }
 const socket=(id,pulp)=>`<g>${use(id,`fill="#aa7948" stroke="#fff4d2" stroke-width="16" opacity=".74"`)}
    ${use(id,`fill="${fill('root')}" stroke="#b88765" stroke-width="4"`)}
    <path d="${pulp}" fill="${fill('pulp')}" opacity=".64"/></g>`
 const defs=`<defs>${gradients}
  <pattern id="${key}trab" width="170" height="105" patternUnits="userSpaceOnUse">${pores}</pattern>
  ${shape('incisor',cuspid)}${shape('molar',molar)}${shape('premolar',bicuspid)}
  ${shape('canine-root','M57 226Q96 215 121 224Q120 284 111 336C105 366 97 411 82 414C75 415 73 407 73 390Q73 328 59 284Z')}
  ${shape('pre-root','M163 226Q204 218 247 225L232 315C225 366 209 399 205 412Q197 428 189 403C185 360 171 335 166 302Z')}
  ${shape('mol-root','M572 222Q655 226 725 224C727 262 708 294 707 329Q704 367 703 390C701 412 691 418 685 395C679 360 678 323 653 310C618 297 612 359 601 392Q593 414 586 405C579 391 588 356 579 325Q574 300 572 222Z')}
  ${shape('trab-shape',trabecula)}${shape('gum-front',gumFront)}
  ${shape('saddle','M258 225Q284 211 307 215C358 198 373 215 409 212C464 209 495 201 541 220Q562 224 556 237Q540 244 528 255C514 269 487 277 460 275Q405 273 360 275Q318 277 301 260Q278 237 260 238Q252 233 258 225Z')}
  ${shape('clipL','M277 225C240 244 151 254 146 214Q145 201 154 191')}
  ${shape('clipR','M536 225C593 256 715 245 736 218Q742 210 733 196')}
 </defs>`
 const clasp=n=>`<g fill="none" stroke-linecap="round">${use(n,'stroke="#652d2a" stroke-opacity=".22" stroke-width="17" transform="translate(0 5)"')}${use(n,'stroke="#505e67" stroke-width="14"')}${use(n,`stroke="${fill('steel')}" stroke-width="11.5"`)}${use(n,'stroke="#fcffff" stroke-width="3.2" transform="translate(-.5 -2.6)" opacity=".89"')}</g>`
 const line=(d,dotX,dotY)=>`<path d="${d}" stroke="#fff" stroke-width="7" fill="none"/><path d="${d}" stroke="#1e4871" stroke-width="3.7" fill="none"/><circle cx="${dotX}" cy="${dotY}" r="9" fill="#1d4771" stroke="#fff" stroke-width="4"/>`
 if(forSteps)return `<svg aria-hidden="true" width="0" height="0" style="position:absolute;overflow:hidden">${defs}${chartLayers(stages,{key,fill,crown,use,gradient,vertical,radial,forSteps})}</svg>`
 let drawing=`<svg class="oc-art" viewBox="0 0 800 530" fill="none" aria-hidden="true" focusable="false">${defs}
   <g aria-hidden="true">
    <ellipse cx="407" cy="479" rx="395" ry="50" fill="${fill('ambient')}"/>
    <ellipse cx="400" cy="470" rx="369" ry="45" opacity=".86" fill="${fill('ambient')}"/>
    <path d="M10 440L10 454C10 479 168 502 400 502S790 481 790 454V440Z" fill="${fill('plinth')}" stroke="#aec1ce" stroke-opacity=".46"/>
    <path d="M12 454C12 477 169 499 400 499S788 477 788 454" stroke="white" opacity=".72" stroke-width="1.7"/>
    <ellipse cx="400" cy="440" rx="390" ry="47" fill="${fill('reflect')}" stroke="white" stroke-width="3"/>
    <ellipse cx="413" cy="447" rx="373" ry="39" fill="${fill('ambient')}"/>
    <ellipse cx="411" cy="453" rx="314" ry="27" fill="${fill('shadow')}"/>
    <ellipse cx="403" cy="454" rx="281" ry="17" opacity=".9" fill="${fill('contact')}"/>
   </g>
`
 if(stages)return drawing+chartLayers(stages,{key,fill,crown,use,gradient,vertical,radial})+'</svg>'
 drawing+=`   <path d="${mandible}" fill="${fill('cortex')}" stroke="#c29c7b" stroke-width="1.8"/>
   ${use('trab-shape',`fill="${fill('bone')}" stroke="#fae6bd" stroke-width="6"`)}
   ${use('trab-shape',`fill="${fill('trab')}"`)}
   <path d="${gums}" fill="${fill('gum')}" stroke="#cc7a68" stroke-width="1.4"/>
   <path d="M261 232C289 260 303 269 361 271Q408 269 457 271C492 271 517 255 537 234L547 260Q510 317 449 320Q340 327 305 302L256 263Z" fill="${fill('ridge')}"/>
   ${socket('canine-root','M80 235L98 225Q101 314 85 383Q88 312 80 235Z')}
   ${socket('pre-root','M194 233L216 233Q216 322 199 391Q197 330 194 233Z')}
   <g data-move="molar" transform="rotate(-20 646 276)">
    ${socket('mol-root','M596 227L705 222C694 268 695 313 694 377Q684 284 647 289C603 283 608 322 594 384C597 308 593 257 596 227Z')}
    ${crown('molar',546,136)}
    <g data-move="pivot" opacity="0">${use('molar',`transform="translate(546 136)" stroke="#28517b" stroke-width="5.5" fill="#7aa8d8" fill-opacity=".12"`)}</g>
   </g>
   ${crown('incisor',34,127,1,1.01)}
   ${crown('premolar',139,135)}
   ${use('gum-front',`fill="${fill('ridge')}" opacity=".52"`)}
   <path d="M48 220Q76 271 112 249Q134 239 139 213Q160 257 204 258Q242 256 263 230C306 262 291 277 395 275C513 280 512 257 547 232" stroke="#ffd3bd" stroke-width="4.5" stroke-linecap="round" opacity=".77"/>
   <path d="M159 263Q210 282 253 249M287 267Q319 304 397 294T514 275M65 265Q83 276 110 264" stroke="#fff9f1" opacity=".49" stroke-width="4.2" stroke-linecap="round"/>
   <g data-move="keep" opacity="1">
     <ellipse cx="203" cy="203" rx="135" ry="144" fill="${fill('pinGlow')}" opacity=".4"/>
     ${use('pre-root','fill="#88addb" fill-opacity=".21" stroke="none"')}
     <path d="M163 230Q168 295 178 346Q184 374 190 406Q199 427 207 407Q241 315 247 228" stroke="#2d5b86" stroke-opacity=".78" stroke-width="4.4" stroke-dasharray="8.5 7"/>
     ${use('premolar',`transform="translate(139 135)" stroke="#1d4771" stroke-width="5.5" fill="${fill('enamel')}" fill-opacity=".18"`)}
     <path data-move="trace" d="M162 229C144 206 132 164 156 149Q179 132 205 142C277 124 292 184 247 232" pathLength="1" stroke="#9fc8f0" stroke-width="8" stroke-linecap="round" stroke-dasharray=".19 1"/>
     <circle data-move="glint" cx="212" cy="161" r="11" fill="none" stroke="#4679ad" stroke-width="3.6"/>
     ${line('M205 77V122L212 161',212,161)}
   </g>
   <g data-move="ridge" opacity="0">
    <ellipse cx="399" cy="333" rx="173" ry="115" fill="${fill('pinGlow')}"/>
    <path d="M272 242Q305 275 360 274L460 274Q512 274 533 246Q525 276 503 309Q450 350 319 322L290 302Z" fill="#f97a70" fill-opacity=".42"/>
    <path d="M271 238Q303 273 359 272L458 272Q508 273 535 240" stroke="#214f7b" stroke-linecap="round" stroke-width="6"/>
    <path d="M287 311C341 343 457 351 525 310" stroke="#fff6e6" stroke-dasharray="8 8" stroke-width="4"/>
    <g data-move="gumLabel">${line('M298 90V165L351 238V296',351,296)}</g>
    <g data-move="boneLabel">${line('M482 90V154L447 227V388',447,388)}</g>
   </g>
   <g data-move="space" opacity="0">
    <g data-move="old">${use('molar','transform="rotate(-20 646 276) translate(546 136)" fill="#365d86" fill-opacity=".06" stroke="#2b5279" stroke-width="3.2" stroke-dasharray="9 9" opacity=".7"')}</g>
    <g stroke="#234c74" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
     <path d="M564 103Q605 67 676 80M653 60L677 80 649 94"/>
     <g data-move="measure" stroke-width="4.7">
      <path d="M294 207H516M281 185V232M529 185V232M310 195L294 207 310 219M500 195L516 207 500 219"/>
     </g>
    </g>
   </g>
   <g data-move="insert" opacity="0">
    <ellipse cx="409" cy="278" rx="151" ry="32" fill="${fill('shadow')}" data-move="contact"/>
    <g data-move="bridge" transform="translate(0 -114)">
     ${use('saddle',`fill="${fill('base')}" stroke="#ab565c" stroke-width="2.8"`)}
     <path d="M287 234Q335 275 402 235Q488 273 532 228" stroke="#ffdbd5" stroke-width="4" opacity=".7"/>
     ${crown('premolar',275,138,.986,.91,true)}
     ${crown('premolar',408,135,1.03,.94,true)}
     ${clasp('clipL')}${clasp('clipR')}
    </g>
    <g data-move="fall" stroke="#1e4870" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round">
     <path d="M353 187V240M337 223L353 240 369 223M463 187V240M447 223L463 240 479 223"/>
    </g>
    <g data-move="seated">
     ${line('M409 79V101L461 159',461,159)}
     <path d="M307 264Q327 277 358 277L460 277Q497 277 514 264" fill="none" stroke="#28537b" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    </g>
   </g>
  </svg>`
 return drawing
}
function drawHeader(level,id,lesson=null){
 const [lead,title]=lesson||['틀니를 만들기 전,','어디를 살필까요?']
 const labels=[['left','남길 자연치아'],['mucosa','잇몸'],['bone','잇몸뼈'],['align','필요한 경우 교정'],['gap','틀니가 들어갈 공간'],['fitted','부분틀니']]
 const head=`<span class="study-title"><span class="study-type" role="heading" aria-level="${level}" aria-label="${lead} ${title}" data-lead="${lead}" data-title="${title}"></span>`+
   `<button type="button" class="oc-play" data-play="play" aria-label="애니메이션 과정 재생" data-label="과정 재생">
     <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path class="oc-start" fill="currentColor" d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z"/><path class="oc-pause" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" d="M7 5V19M17 5V19"/><path class="oc-repeat" d="M4 10A8.4 8.4 0 1 1 5 17M3 4V11H10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></span>`
 if(lesson)return lessonPanel(lesson,id,head)
 const diagram=`<span class="oc-view"><span class="oc-screen" id="oc-model-${id}" role="img" aria-label="${studyChapters[0][2]}">${studyDrawing(id)}`+labels.map(([k,n])=>`<span data-flag="${k}" data-label="${n}" aria-hidden="true"></span>`).join('')+'</span>'+
   studyChapters.map((entry,i)=>`<button class="oc-touch" data-chapter="${i}" type="button" aria-label="그림에서 ${entry[0]} 장면 재생" tabindex="-1"></button>`).join('')+'</span>'
 const stages=studyChapters.map(([txt,tip],i)=>`<button type="button" class="oc-tab" data-chapter="${i}" data-label="${txt}" aria-label="${tip.replace(/ 보기$/,' 재생')}" aria-pressed="${!i}" aria-controls="oc-model-${id}"><span class="oc-meter"></span></button>`).join('')
 return `<span class="oc-player" data-keep role="group" aria-label="부분틀니 치료 과정 예시">${head}${diagram}<span class="oc-stops" role="group" aria-label="원하는 장면 선택">${stages}</span></span>`
}
function dentureExplanation(prose,level){
 return prose.replace(/<p class="prose-line">(산본중심치과에서는 보존과가 [\s\S]*?치료하고, )(치주과가 [\s\S]*?관리하며, )(필요한 경우 교정과가 [\s\S]*?)<\/p>/,(_,a,b,c)=>{
  const id=++studySerial
  const rows=[a,b,c].map((s,i)=>{
   const line=s.replace(/(보존과|치주과|교정과)(?=가 )/,'<b class="study-dept">$1</b>')
   return `<span class="study-item" data-region="${i+1}"><button type="button" class="study-toggle" data-chapter="${i}" aria-controls="oc-model-${id}" aria-description="위 그림에서 해당 장면 재생"><span class="study-copy">${line}</span></button></span>`
  }).join('')
  return `<p class="prose-line study" data-phase="0">${drawHeader(level,id).replace(/>\s+</g,"><")}<span class="study-text">${rows}</span></p>`
 })
}
function introAnswer(text,keys){
 // 원문에서 각 빈 줄로 구분된 증상과 그 바로 아래 담당 의료진을 같은 행에 표시합니다.
 const items=text.split('\n\n')
 return items.map((s,i)=>{
  const line=s.indexOf('\n')
  const message=storyInk(s.slice(0,line),keys[i+1])
  const credit=storyInk(s.slice(line+1),keys[i+1])
  return '<p class="prose-'+(i?'line':'lead')+'">'+message+'\n<span class="doctor-signature">'+credit+'</span></p>'
 }).join('\n\n')
}
function formatServiceLines(prose){
 return prose.replace(/(<p class="prose-(?:lead|line|close)">)([\s\S]*?)(<\/p>)/g,(_,open,s,close)=>{
  const parts=s.split('\n')
  if(parts.length===1)return open+s+close
  return open+parts.map((piece,i)=>'<span class="service-row">'+piece+'</span>').join('\n')+close
 })
}
function splitClinicalAnswer(prose){
 if(prose.includes('class="doctor-signature"'))return '<section class="letter-body" data-consults><section class="reply-detail">'+prose+'</section></section>'
 const end=prose.indexOf('</p>')+4
 if(end<4||!prose.includes('class="prose-lead"')||!prose.slice(end).trim())return prose
 let rest=prose.slice(end)
 if(!rest.includes('class="prose-line study"')){
  const tail=rest.indexOf('<p class="prose-close">')
  const cut=tail<0?rest.length:tail
  const main=rest.slice(0,cut)
  if(main.trim())rest='<section class="reply-detail">'+main+'</section>'+rest.slice(cut)
 }
 return prose.slice(0,end)+'<section class="letter-body">'+rest+'</section>'
}
function initStudy(root){
 if(studyShutdown){studyShutdown();studyShutdown=null}
 if(!root||!root.querySelectorAll||typeof window!=='object'||!window.document)return
 const sessions=Array.from(root.querySelectorAll('.study')).map(bindStudy)
 if(sessions.length)studyShutdown=()=>sessions.forEach(stop=>stop())
}
function bindStudy(group){
 const plan=visualLessons[group.dataset.topic]?.[Number(group.dataset.num)]
 const guide=plan?initAtlasGroup(group,plan):null
 const timeline=guide?guide.steps:studyChapters
 const player=group.querySelector('.oc-player'),view=player.querySelector('.oc-view'),picture=player.querySelector('.oc-screen')
 const play=player.querySelector('.oc-play'),tabs=Array.from(player.querySelectorAll('.oc-tab'))
 const flags=Object.fromEntries(Array.from(group.querySelectorAll('[data-flag]'),el=>[el.dataset.flag,el]))
 const shape=Object.fromEntries(Array.from(group.querySelectorAll('[data-move]'),el=>[el.dataset.move,el]))
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
 const length=timeline.map(e=>e[3])
 const limit=x=>Math.min(Math.max(0,x),1)
 const smooth=x=>{x=limit(x);return x*x*(3-2*x)}
 let chapter=0,ms=0,running=!motion.matches,mode='sequence',seen=false,frame=0,last=0,ended=false,closed=false
 const set=(element,n,x)=>{if(element.getAttribute(n)!==String(x))element.setAttribute(n,x)}
 const opacity=(node,v)=>set(shape[node],'opacity',limit(v).toFixed(3))
 const flag=(node,v)=>{const value=limit(v).toFixed(3);if(flags[node].style.opacity!=value)flags[node].style.opacity=value}
 function caption(){
  const state=running?'pause':ended?'again':mode==='single'&&ms===length[chapter]?'all':ms===0&&chapter===0?'play':'resume'
  const name={play:'과정 재생',pause:'일시정지',again:'다시 보기',resume:'이어 보기',all:'전체 재생'}[state]
  play.dataset.play=state;play.dataset.label=name;play.setAttribute('aria-label',(guide?'그림 ':'부분틀니 애니메이션 ')+name)
 }
 function mark(){
  guide?.select(chapter)
  group.dataset.phase=String(chapter)
  picture.setAttribute('aria-label',timeline[chapter][2])
  for(const [i,b] of tabs.entries()){
   b.setAttribute('aria-pressed',String(i===chapter))
   b.style.setProperty('--oc-complete',i<chapter?'1':'0')
  }
 }
 function draw(){
  const p=limit(ms/length[chapter])
  const t=p
  tabs[chapter].style.setProperty('--oc-complete',p.toFixed(4))
  if(guide){guide.paint(chapter,!running&&ms===0&&motion.matches?1:p);return}
  const tilt=chapter>2?1:chapter<2?0:smooth((t-.16)/.53)
  const angle=-20*(1-tilt)
  set(shape.molar,'transform',`rotate(${angle.toFixed(2)} 646 276)`)
  const tooth=chapter===0?1:0
  opacity('keep',tooth);flag('left',tooth)
  set(shape.trace,'stroke-dashoffset',-t*.94)
  set(shape.glint,'r',(10+28*smooth((t-.05)*1.7)).toFixed(1))
  opacity('glint',.7*(1-smooth((t-.08)*1.8)))
  const ridge=chapter===1?1:0
  const bone=ridge*smooth((t-.2)*5)
  opacity('ridge',ridge);opacity('boneLabel',bone);flag('mucosa',ridge);flag('bone',bone)
  const align=chapter===2?1:0
  opacity('space',align);opacity('old',tilt*align);opacity('pivot',align*.96)
  const measuring=align*smooth((t-.07)*5)
  opacity('measure',measuring)
  const factor=.834+.166*tilt
  set(shape.measure,'transform',`translate(281 0) scale(${factor.toFixed(4)} 1) translate(-281 0)`)
  flag('align',align);flag('gap',align*smooth((t-.36)*4))
  const fit=chapter===3?1:0
  const travel=smooth((t-.18)/.51)
  opacity('insert',fit*smooth(t*13))
  opacity('fall',fit*(1-smooth((t-.18)*5)))
  set(shape.bridge,'transform',`translate(0 ${(-113*(1-travel)).toFixed(1)})`)
  opacity('contact',fit*(.2+.78*travel))
  const done=fit*smooth((t-.66)/.15)
  opacity('seated',done);flag('fitted',done)
 }
 function work(ts){
  frame=0
  if(closed||!running||!seen||document.hidden||!group.isConnected)return
  if(last)ms+=Math.min(ts-last,110)
  last=ts
  if(ms>=length[chapter]){
   if(mode==='single'||chapter===length.length-1){
    ms=length[chapter];running=false;ended=chapter===length.length-1
    caption()
   }else{
    ms-=length[chapter];chapter+=1;mark()
   }
  }
  draw()
  if(running)frame=requestAnimationFrame(work)
 }
 function refresh(){
  cancelAnimationFrame(frame);last=0
  caption()
  if(!closed&&running&&seen&&!document.hidden)frame=requestAnimationFrame(work)
 }
 function cue(i,manual){
  chapter=i;ms=0;mode=manual?'single':'sequence'
  ended=false;running=true
  // 동작 줄이기가 켜져 있으면 자동 재생은 생략하고 직접 재생을 눌렀을 때만 움직입니다.
  mark();draw();refresh()
 }
 function playToggle(){
  if(running){running=false;refresh()}
  else if(ended||mode==='single'&&ms===length[chapter])cue(0,false)
  else{running=true;refresh()}
 }
 function jump(i,fromText){
  cue(i,true)
  if(fromText){
   const box=group.closest('.read-area,.scroll')
   if(box){
    const rect=player.getBoundingClientRect(),scope=box.getBoundingClientRect()
    if(rect.top<scope.top||rect.bottom>scope.bottom)box.scrollTop+=rect.top-scope.top-10
   }
  }
 }
 function motionChanged(){
  running=false;ms=length[chapter];mode='single';ended=chapter===length.length-1
  draw();refresh()
 }
 const watcher=new IntersectionObserver(list=>{
  const entry=list[list.length-1]
  seen=entry.isIntersecting&&entry.intersectionRatio>=.48
  refresh()
 },{threshold:[0,.48,.75,1]})
 watcher.observe(view)
 document.addEventListener('visibilitychange',refresh)
 motion.addEventListener?.('change',motionChanged)
 studyActions.set(group,{jump,playToggle,next:()=>cue((chapter+1)%length.length,true)})
 mark();draw();refresh()
 return ()=>{
  closed=true;cancelAnimationFrame(frame);watcher.disconnect()
  document.removeEventListener('visibilitychange',refresh)
  motion.removeEventListener?.('change',motionChanged);studyActions.delete(group)
 }
}
function handleStudyClick(e){
 const b=e.target.closest('.study button')
 if(!b)return false
 const controls=studyActions.get(b.closest('.study'))
 if(!controls)return false
 if(b.matches('.oc-play'))controls.playToggle()
 else if(b.matches('.oc-next'))controls.next()
 else if(b.hasAttribute('data-chapter'))controls.jump(Number(b.dataset.chapter),b.matches('.study-toggle'))
 return true
}
function focusAnswerSketch(){
 const section=document.querySelector('.study')
 const scroller=section?.closest('.read-area,.scroll')
 if(!scroller)return
 scroller.scrollTop+=section.getBoundingClientRect().top-scroller.getBoundingClientRect().top-13
}
function answerProse(k,index,text){
 if(k==='doctors'&&index===0)return introAnswer(text,getKeys(k,index))
 const prose=renderProse(text,getKeys(k,index))
 if(k==='doctors'||k==='centers')return formatServiceLines(prose)
 if(k==='dentures'&&index===4)return dentureExplanation(prose,4)
 if(k!=='full'||index!==1)return prose
 return prose.replace(/\((?:이해 돕는|움직이는) 모식도\)/g,tag=>'<button type="button" class="diagram-ref" data-diagram-ref aria-controls="archResult">'+tag+'</button>')
}
function showDiagram(ref){
 const panel=modal.querySelector('.arch-panel')
 if(!panel)return
 const button=panel.querySelector('[data-arch][aria-pressed="true"]')
 const back=panel.querySelector('[data-reader-return]')
 if(back){
   back.hidden=false
   back.onclick=()=>{ref.focus({preventScroll:true});ref.scrollIntoView({block:'center'});back.hidden=true}
 }
 button?.focus({preventScroll:true});panel.scrollIntoView({block:'start'})
}
function answerView(section,step){
 const rows=qa[section]
 if(!rows?.[step])return
 const {key:k,index}=questions[section]?.sources?.[step] || {key:section,index:step}
 const [q,a]=rows[step]
 const team=responders[k][index]
 const shot=answerPhotos[k]?.[index]||'diagnose'
 const link=questions[k]?.specialtyLink
 const featuredDepartment=link?.index===index ? link.department : null
 const specialtyDept=featuredDepartment || (
   k==='decay'&&index>3?'보존과':k==='gum'&&index===1?'치주과':'')
 const specialty=specialtyDept?specialtyDept+' 전문의 특화영역':''
 const badge=specialty?`<span class="special-issue">${specialtyMark}${specialty}</span>`:''
 const label=statements.has(k)?'안내':'질문'
 const body=`<section class="read-area" data-join="card" data-tone="navy" tabindex="0" aria-label="${statements.has(k)?'상세 안내':'답변'}">
   <div class="qa-photo shot-${shot}${badge?' has-specialty':''}">${pic(shot,'','',false)}${badge}<h3>${colorQuestion(q,getKeys(k,index)[0])}</h3></div>
   <div class="reader-body">
    ${doctorReply(team,byDoctor,id=>pic(id,'','',false),a,attachLesson(splitClinicalAnswer(answerProse(k,index,a)),k,index,4),featuredDepartment)}${dialogExtras(k,index)}
   </div>
   </section><div class="read-foot">
    <button type="button" data-change="${(step+rows.length-1)%rows.length}"><svg width="17" height="17" aria-hidden="true" viewBox="0 0 20 20"><path d="m13 4-6 6 6 6"/></svg>이전 ${label}</button>
    <button type="button" data-close>${icon('list',17)}${label} 전체 보기</button>
    <button type="button" data-change="${(step+1)%rows.length}">다음 ${label}<svg width="17" height="17" aria-hidden="true" viewBox="0 0 20 20"><path d="m7 4 6 6-6 6"/></svg></button>
   </div>`
 showModal(`<span>${topic(k)}</span> <small data-keep>${step+1} / ${rows.length}</small>`,body,'qa-dialog')
 modal.classList.toggle('large-reading',expandedText)
 modal.querySelector('.read-area').scrollTop=0
 modal.querySelector('.read-area').focus({preventScroll:true})
 initStudy(modal)
 if(location.hash==='#'+section+'/q'+(step+1)+'/points'){
  requestAnimationFrame(focusAnswerSketch)
  document.fonts?.ready.then(()=>{if(location.hash==='#'+section+'/q'+(step+1)+'/points')focusAnswerSketch()})
 }
}

function openAnswer(i,replace=false){
 if(!qa[current]?.[i])return
 const url='#'+current+'/q'+(i+1)
 const state={fromBubbles:!replace||!!history.state?.fromBubbles,topic:current}
 if(replace)history.replaceState(state,'',url)
 else history.pushState(state,'',url)
 answerView(current,i)
}
function getLocation(){
 const [id,part]=location.hash.slice(1).split('/')
 const k=Object.hasOwn(titles,id)?id:'doctors'
 const i=/^q\d+$/.test(part||'')?Number(part.slice(1))-1:-1
 return [k,qa[k]?.[i]?i:-1]
}
let arrivalAnimation;
function changePage(){
 if(location.hash.endsWith('/from-search')){render();return}
 const [k,i]=getLocation()
 if(k===current&&qa[k]){
   if(i>=0)answerView(k,i)
   else if(modal.open&&modal.classList.contains('qa-dialog'))modal.close()
   return
 }
 render()
}
modal.addEventListener('close',()=>{
 if(!modal.open)initStudy(null)
 if(modal.open||!modal.classList.contains('qa-dialog'))return
 const [k,i]=getLocation()
 if(k===current&&i>=0){
    if(history.state?.fromBubbles)history.back()
    else history.replaceState(null,'','#'+k)
 }
})

const archSteps=[
 ['남길 치아','남길 수 있는 치아를 먼저 찾습니다.','치아마다 손상 정도와 뿌리, 주변 조직이 다릅니다. 흰색은 남은 치아, 점선은 치아가 없는 자리입니다.'],
 ['잇몸뼈와 식립 위치','잇몸뼈가 얼마나 받쳐줄 수 있는지 봅니다.','임플란트를 놓을 자리의 뼈 두께와 높이, 신경 위치를 확인합니다. 주황색 원은 빈자리에서 지지할 위치를 검토하는 예시입니다.'],
 ['보철과 맞물림','여러 치아가 힘을 나누어 받도록 계획합니다.','마지막에 치아가 놓일 자리에서 거꾸로 수술 위치를 정합니다. 주황색으로 표시한 보철물이 반대편 치아와 어떻게 맞물리는지 임시치아로 확인합니다.']
];
let archIndex=0;
function archGraphic(){
 const points=[[43,167],[44,128],[52,93],[65,63],[86,41],[112,27],[139,22],[167,22],[194,27],[220,41],[241,63],[254,93],[262,128],[263,167]];
 const [label,h,d]=archSteps[archIndex];
 return `<div class="arch-inside"><svg class="arch" aria-hidden="true" viewBox="0 0 306 210">
 <path d="M43 168C42 -30 264 -30 263 168" fill="none" stroke="#ecc8bf" stroke-width="50" stroke-linecap="round" transform="translate(0 9)"/>
 ${points.map(([x,y],i)=>{
   const t=Math.min(i,13-i),r=[20,19,16,15,14,14,14][t],gap=[0,1,2,3,4,9,10,11,12,13].includes(i),anchor=[1,4,9,12].includes(i);
   const empty=gap&&archIndex<2;
   return `<g transform="translate(${x} ${y+6}) rotate(${(i<7?1:-1)*[0,4,14,30,48,68,85][t]})">
    <rect x="-${r-2}" y="-${r-2}" width="${r*2-4}" height="${r*2-4}" rx="${r*.57}" fill="${empty?'#f6e5dc':gap?'#ffe3bd':'#fffefa'}" stroke="${!gap?'#bba998':empty?'#c39076':'#c15121'}" stroke-width="1.5" stroke-dasharray="${empty?'4 3':'none'}"/>
    ${archIndex===1&&anchor?'<circle r="9" fill="#b85226"/><circle r="4" fill="white"/>':!empty&&t<4?'<path d="M-6 -4Q0 0 6 -4M0 -2V5" stroke="#bfa894" stroke-width="1.4" fill="none"/>':''}
   </g>`;
 }).join('')}</svg>
 <div><h3>${h}</h3><p>${d}</p></div></div>`;
}
function archPanel(){
 return `<div class="arch-panel"><button type="button" class="return-prose" data-reader-return hidden>읽던 곳으로 돌아가기</button><div class="arch-spec">${archSteps.map(([lbl],i)=>`<button aria-pressed="${i===archIndex}" data-arch="${i}">${lbl}</button>`).join('')}</div><div id="archResult" aria-live="polite">${archGraphic()}</div><small>이해를 돕기 위한 예시로 실제 식립 위치와 수는 환자마다 다릅니다.</small></div>`;
}

// The clinical copy lives in processInfo. The same cutaway is used throughout the example.
function consultationDefs(){
 return `<svg width="0" height="0" style="position:absolute;overflow:hidden" aria-hidden="true">
      <defs>
        <linearGradient id="sbc-enamel" x1=".04" y1=".25" x2=".95" y2=".6">
          <stop stop-color="#d9cbb6"/><stop offset=".16" stop-color="#fffef9"/><stop offset=".48" stop-color="#ece2cf"/><stop offset=".81" stop-color="#fffdf8"/><stop offset="1" stop-color="#cabcaa"/>
        </linearGradient>
        <radialGradient id="sbc-dentin" cx=".48" cy=".16" r=".94">
          <stop stop-color="#ffe6b4"/><stop offset=".4" stop-color="#edbd81"/><stop offset="1" stop-color="#fff1d3"/>
        </radialGradient>
        <linearGradient id="sbc-pulp" x2=".3" y2="1"><stop stop-color="#b34336"/><stop offset=".42" stop-color="#ed8872"/><stop offset="1" stop-color="#ac4838"/></linearGradient>
        <radialGradient id="sbc-cavity"><stop stop-color="#4d2a1f"/><stop offset=".76" stop-color="#80452a"/><stop offset="1" stop-color="#bc804c"/></radialGradient>
        <linearGradient id="sbc-fill" x2=".1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#afd6cf"/></linearGradient>
        <g id="sbc-tooth" stroke-linejoin="round">
          <path d="M50 15C35 14 27 2 13 14C-1 26 10 45 13 59C15 73 14 99 24 118C28 125 33 125 34 116C36 101 40 75 50 74C61 75 63 100 66 116C68 126 73 125 77 117C86 97 84 73 87 59C91 43 101 26 87 14C74 2 64 14 50 15Z" fill="url(#sbc-enamel)" stroke="#bba58b" stroke-width="1.1"/>
          <path d="M15 28Q20 11 38 19L49 22 65 18Q80 11 85 28" fill="none" stroke="#fff" stroke-opacity=".82" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M19 39C17 21 27 19 40 26Q50 31 60 26C77 18 85 26 81 40C74 65 85 82 71 116C70 97 64 67 50 66C34 67 31 97 29 116C16 86 26 63 19 39Z" fill="url(#sbc-dentin)" stroke="#d4a567" stroke-width=".8"/>
          <path d="M28 112C28 80 36 70 32 47Q32 41 36 45Q50 54 64 45Q68 41 68 47C65 65 71 84 72 112C67 79 63 60 50 60C36 60 32 83 28 112Z" fill="url(#sbc-pulp)"/>
          <path d="M36 51Q49 57 64 50" fill="none" stroke="#ffad9b" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <path id="sbc-early" d="M35 13Q50 17 64 13L58 19 54 22 48 20 43 21Z" fill="#cb9d68" stroke="#905a33" stroke-width="1"/>
        <path id="sbc-mid" d="M35 12Q50 18 65 12L61 21 65 27 60 37 53 39 47 37 39 39 34 31 39 23Z" fill="url(#sbc-cavity)"/>
        <path id="sbc-deep" d="M31 11Q50 18 68 11L65 18 71 26 65 37 60 43 51 45 44 43 36 39 31 29 35 23Z" fill="url(#sbc-cavity)"/>
        <path id="sbc-hole" d="M33 11Q50 16 67 11L66 31Q64 41 57 41H42Q32 41 32 30Z" fill="#fff" stroke="#bd925d" stroke-width="1.1"/>
        <g id="sbc-restored">
          <path d="M33 11Q50 16 67 11L66 31Q64 41 57 41H42Q32 41 32 30Z" fill="url(#sbc-fill)" stroke="#438077" stroke-width=".95"/>
          <path d="M38 17Q49 21 61 17" stroke="white" fill="none" stroke-width="2.7" stroke-linecap="round"/>
        </g>
        <path id="sbc-arrow" d="M1 9H15M10 4L15 9 10 14" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" fill="none"/>
      </defs>
    </svg>`
}
// The publisher's photo plate is used intact. Each view frames just one chewing surface.
const occlusalPhotos={
 watch:['226 167 162 162','M240 249Q238 224 253 210C265 198 292 179 319 182Q340 182 359 207C373 222 375 249 375 269C375 297 342 317 311 317Q273 318 256 294Q244 279 240 249Z'],
 repair:['399 342 152 152','M411 419Q412 399 426 380L438 368Q452 354 464 352Q476 350 498 360C516 366 533 378 540 398Q544 420 542 444Q541 458 513 470Q470 491 449 484C427 478 422 455 415 443Z'],
 test:['60 331 174 174','M71 416C72 375 109 360 137 353C162 347 201 366 211 388L219 406Q234 434 209 453Q193 470 177 475C147 488 127 492 99 471Q70 451 71 416Z']
}
function occlusalPhoto(key){
 const [frame,outline]=occlusalPhotos[key]
 return `<svg class="occlusal-photo" viewBox="${frame}" aria-hidden="true" focusable="false">
  <defs><clipPath id="occlusal-${key}"><path d="${outline}"/></clipPath></defs>
  <image width="550" height="494" href="assets/occlusal-duong-2021.jpg" clip-path="url(#occlusal-${key})"/>
 </svg>`
}

function cavityConsultation(info,steps){
 const q=info.consultation
 const doctor=docs.findIndex(([id])=>id===q.doctor)
 const [,name,position,,specialty]=docs[doctor]
 const choices=['watch','repair','test']
 const first=choices[0]
 const shortcuts=questionPreview?'':careLinks('decay')
 const tooth=(state,crown=false)=>`<svg viewBox="${crown?'0 4 100 60':'0 0 100 128'}" aria-hidden="true" focusable="false">
    <use href="#sbc-tooth"/>
    ${state==='hole'?'<use href="#sbc-mid"/>':state==='restored'?'<use href="#sbc-hole"/>':''}
    <use href="#sbc-${state}"/>
   </svg>`
 const figures=(states,captions)=>`<div class="cavity-sequence">${states.map((state,i)=>`
    <figure>${tooth(state,true)}<figcaption>${captions[i]}</figcaption></figure>`).join(
    '<svg class="cavity-arrow" viewBox="0 0 18 18" aria-hidden="true"><use href="#sbc-arrow"/></svg>')}</div>`
 const option=key=>`<button class="cavity-pick" type="button" data-tooth="${key}" aria-pressed="${key===first}" aria-controls="sbc-${key}">
   ${occlusalPhoto(key)}
   <strong>${q[key].label}</strong>
   <span class="cavity-tick" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2.4 7.4l3 3 6-6.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  </button>`
 const panel=key=>{
  const item=q[key]
  return `<section class="cavity-answer" id="sbc-${key}" aria-labelledby="sbc-title-${key}" ${key===first?'':'hidden'}>
    <h2 id="sbc-title-${key}">${item.title}</h2>
    <p>${item.body}</p>
    ${key==='repair'?figures(['mid','hole','restored'],item.captions):''}
    <p class="cavity-after"><b>${item.follow}</b> ${item.next}</p>
    ${questionPreview&&key==='test'?`<button type="button" class="cavity-nerve" data-care-path="1" aria-haspopup="dialog">${item.action} ${icon('chevron',18)}</button>`:''}
    ${key==='repair'?`<details class="cavity-extra">
      <summary>${item.more}${icon('plus',17)}</summary>
      <div>${steps.filter(([,,item])=>['anaesthetic','recall'].includes(item.art)).map(([name,desc])=>`<h3>${name}</h3>${bodyText(desc)}`).join('')}</div>
     </details>`:''}
   </section>`
 }
 return `<section class="cavity-consult" id="cavity-consult" aria-labelledby="cavity-title">
  ${consultationDefs()}
  <div class="wrap cavity-layout">
    <div class="cavity-prompt">
     <div class="cavity-heading">
      <div class="cavity-brand"><img src="../assets/imgGroup2.svg" width="17" height="18" alt="">${info.clinic}<span>·</span>${q.category}</div>
      <h1 id="cavity-title">${q.lead} <span><em>${q.stress}</em> ${q.question}</span></h1>
     </div>
     <div class="cavity-staff">
      <button type="button" class="cavity-photo" data-profile="${doctor}" aria-haspopup="dialog" aria-label="${name} ${position} 약력 보기">${pic(q.doctor,'','',false)}</button>
      <div>
       <button class="cavity-credit" type="button" data-profile="${doctor}" aria-haspopup="dialog"><span>${specialty}</span> <b>${name} ${position}</b>${icon('right',14)}</button>
       <p>${q.reply} <span>${q.hint}</span></p>
      </div>
     </div>
    </div>
    <div class="cavity-examples">
     <div class="cavity-choices" role="group" aria-label="치아별 치료 계획 예시">${choices.map(option).join('')}</div>
     <div aria-live="polite" aria-atomic="true">${choices.map(panel).join('')}</div>
     ${shortcuts}
    </div>
  </div>
  ${shortcuts?'<div class="cavity-divider" aria-hidden="true"><img src="../assets/imgGroup2.svg" width="18" height="19" alt=""></div>':''}
 </section>`
}
function chooseTooth(button){
 const root=button.closest('.cavity-examples')
 for(const choice of root.querySelectorAll('[data-tooth]')){
  const selected=choice===button
  choice.setAttribute('aria-pressed',String(selected))
  document.getElementById(choice.getAttribute('aria-controls')).hidden=!selected
 }
}

// The comparison animation lives in the cavity introduction, independently of process dialogs.
let activeConsultation
function observeConsultation(){
 activeConsultation?.disconnect()
 const consult=main.querySelector('.cavity-consult')
 if(!consult||!('IntersectionObserver' in window))return
 activeConsultation=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('in-screen',entry.isIntersecting)
 },{rootMargin:'-64px 0px 0px'})
 activeConsultation.observe(consult)
 activeConsultation.observe(consult.querySelector('.cavity-sequence'))
}

function depthExamples(examples){
 if(!examples?.length)return ''
 return `<div class="depth-examples">${examples.map(({stage,title,text})=>`
  <figure>${tooth('decay',stage)}
   <figcaption><strong>${title}</strong><p>${text}</p></figcaption>
  </figure>`).join('')}</div>`
}
function processSpecialist(info){
 if(!info)return ''
 const index=docs.findIndex(([id])=>id===info.doctor)
 if(index<0)return ''
 const [id,name,position,,specialty]=docs[index]
 return `<aside class="process-specialist" aria-label="담당 의료진">
  ${pic(id,'','process-portrait')}
  <div>
   <strong class="process-specialty">${specialty}</strong>
   <button type="button" data-profile="${index}" aria-haspopup="dialog">
    <b>${name} ${position}</b><span>약력 보기 ${icon('right',15)}</span>
   </button>
   <p>${info.focus}</p>
  </div>
 </aside>`
}
function careLinks(k){
 const paths=flow[k]
 const info=data.processInfo[k]
 return `<div class="care-links" role="group" aria-label="치료 과정 보기">
  ${paths.map(([title],i)=>{
   const group=info.groups[i]
   const label=group.buttonLabel || (paths.length===1?questions[k].cta:`${title} 보기`)
   return `<button class="ask-cta" type="button" data-care-path="${i}" aria-haspopup="dialog" aria-controls="modal">
    ${scenePhoto(group.shortcutPhoto||group.cover,'link-photo',false)}
    <span>${label}</span>${icon('right',20)}
   </button>`
  }).join('')}
 </div>`
}

// The current service and group index select the steps. Nothing is mounted until requested.
function openCarePath(j){
 const path=flow[current]?.[j]
 if(!path)return
 const info=data.processInfo[current]
 const step=([name,,brief],i)=>`<li class="care-phase${brief.point?' key-phase':''}">
   <span class="phase-count" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
   <div class="phase-text">
    <h3>${brief.title||name}</h3>
    <p>${brief.summary}</p>
   </div>
   ${scenePhoto(brief.photo,'phase-photo',false)}
   ${brief.point&&brief.specialtyNote?`<p class="phase-specialty"><span aria-hidden="true">★</span>${brief.specialtyNote}</p>`:''}
  </li>`
 const [title,steps]=path
 const group=info.groups[j]
 const body=`<section class="care-path" id="path-${j}" aria-labelledby="journey-title-${j}">
   <div class="path-cover">
    ${scenePhoto(group.cover,'path-image',false)}
    <h2 id="journey-title-${j}"><span><img src="../assets/imgGroup2.svg" width="16" height="17" alt="">${info.clinic}${group.department?`<em>${group.department}</em>`:''}</span>${title}</h2>
   </div>
   <p class="path-lead">${group.lead}</p>
   <ol class="phase-list">${steps.map(step).join('')}</ol>
  </section>
  <p class="care-path-note">${data.processImageNote}</p>`
 showModal(title,body,steps.length>4?'path-dialog long-path':'path-dialog')
 modal.addEventListener('close',()=>{
  if(!modal.open&&modal.classList.contains('path-dialog'))modal.replaceChildren()
 },{once:true})
}

let liveModels
function mountProcessModels(k){
 liveModels?.abort()
 const container=main.querySelector('#process')
 if(!container||!flow[k])return
 liveModels=new AbortController()
 const {signal}=liveModels
 import('./journey-motion.js?v=46').then(({connectDiagrams})=>{
  if(signal.aborted)return
  const groups=[...container.querySelectorAll('.anatomy')].map(el=>flow[k][Number(el.dataset.groupIndex)])
  connectDiagrams(container,groups,signal)
 }).catch(error=>{
  // Keep the written treatment steps usable on a network failure.
  container.querySelectorAll('.anatomy').forEach(el=>el.hidden=true)
  console.warn('진료 모형을 불러오지 못했습니다.',error)
 })
}
function processSection(k,hasConsultation=false){
 if(!flow[k])return ''
 const info=data.processInfo[k]
 const step=([name,desc,brief],i)=>`<li>
  <details class="journey-step${brief.point?' spotlight':''}">
   <summary>
    <span class="journey-num">${String(i+1).padStart(2,'0')}</span>
    <span class="journey-title">
     ${brief.point?'<span class="clinic-point">산본중심 포인트</span>':''}
     <strong>${brief.title||name}</strong>
    </span>
    ${icon('plus',20)}
    ${brief.point?`<span class="journey-copy">${brief.summary}</span>`:''}
   </summary>
   <div class="journey-detail">${bodyText(desc)}${depthExamples(brief.depthExamples)}</div>
  </details>
 </li>`
 return `<div id="process" class="journeys${hasConsultation?' has-consultation':''}">${flow[k].map(([title,steps],j)=>{
  const group=info.groups[j]
  return `<section class="wrap journey" id="path-${j}" aria-labelledby="journey-title-${j}">
   <div class="journey-intro">
    <h2 id="journey-title-${j}"><span class="journey-brand"><img src="../assets/imgGroup2.svg" alt="" width="19" height="20">${info.clinic}</span> ${title}</h2>
    <p>${group.lead}</p>
    <div class="anatomy" data-group-index="${j}" aria-hidden="true"></div>
    ${processSpecialist(info.specialists?.[j])}
   </div>
   <ol class="journey-steps">${steps.map(step).join('')}</ol>
  </section>`
 }).join('')}<p class='journey-note'>치료 모형은 이해를 돕기 위해 AI로 만든 예시입니다.</p></div>`
}
function additional(k){
 if(k==='gum')return gumStages();
 if(k==='jaw')return `<div class="wrap section"><h2>증상별로 살펴보는 턱관절</h2><div class="specials">${jaw.map(([t,sym,,desc])=>`<article><h3>${t}</h3><strong>${sym.replaceAll(' / ',' · ')}</strong><p>${desc}</p></article>`).join('')}</div></div>`;
 if(k==='dentures')return `<section class="wrap section"><h2>틀니와 고정식 치료 비교</h2><div class="table-box" role="region" aria-label="치료 방법 비교표" tabindex="0"><table><thead><tr>${compare[0].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${compare.slice(1).map(([a,...rest])=>`<tr><th scope="row">${a}</th>${rest.map(t=>`<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
 return '';
}
function leadVisual(k){
 if(k==='white')return `<section class="wrap compare"><div class="pair">${['before','after'].map((picName,i)=>`<figure><button data-case="${i}" aria-label="${i?'미백 후':'미백 전'} 사진 확대">${pic(picName,i?'미백 후 치아':'미백 전 치아','',false)}${icon('plus',22)}</button><figcaption>${i?'미백 후':'미백 전'}</figcaption></figure>`).join('')}</div><p class="note">한 사례의 전후 사진입니다. 미백 결과는 개인별로 다르며 일시적인 치아 시림이나 잇몸 자극이 생길 수 있습니다.</p></section>`;
 if(k==='braces')return orthodontic();
 if(k==='warranty')return `<div class="wrap coverage"><article><h3>위에 씌운 보철물</h3><p>씹는 면이 깨지거나 나사가 풀렸는지 확인합니다. 조정이나 부품 교체로 해결할 수 있는지 먼저 봅니다.</p></article><article><h3>뼈 안의 임플란트 픽스처</h3><p>주변의 염증과 뼈, 임플란트 자체의 흔들림을 살핍니다. 보철물과 별도의 기준으로 보증을 검토합니다.</p></article><p class="note">보증 기간과 비용 지원은 치료 종류, 치료일, 보증 조건에 따라 다릅니다. 본인의 적용 범위는 병원에 문의해 주세요.</p></div>`;
 if(k==='veneer')return `<figure class="wrap veneer">${pic('veneer','라미네이트용 세라믹의 형태와 두께','',false)}<figcaption>앞니에 붙이는 얇은 세라믹</figcaption></figure>`;
 return '';
}

function treatment(k){
 const [title,intro]=intros[k], first=leadVisual(k)
 const service=(k==='jaw'||k==='wisdom')?`<nav aria-label="사랑니와 턱관절" class="top-switch"><div class="switch"><a href="#wisdom" ${k==='wisdom'?'aria-current="page"':''}>사랑니 발치</a><a href="#jaw" ${k==='jaw'?'aria-current="page"':''}>턱관절 치료</a></div></nav>`:''
 const detail=first?`<div id="moreInfo" class="feature-details"><div class="wrap intro treatment before-questions"><h2>${title}</h2><p>${intro}</p></div>${first}</div>`:''
 const more=group===2?`<details class="wrap finder"><summary>다른 임플란트 · 틀니 진료 찾기${icon('plus')}</summary>${guideList()}</details>`:''
 const consultation=k==='decay'&&data.processInfo[k]?.consultation&&flow[k]?.length===2
  ? cavityConsultation(data.processInfo[k],flow[k][0][1]) : ''
 return `${service}${consultation}${faq(k,consultation?'h2':'h1')}${detail}${k==='decay'?'':processSection(k)}${additional(k)}${more}`
}
function withIntro(k,build){
 return faq(k)+'<div id="moreInfo">'+build()+'</div>'
}

function maintenance(){
 const topics=[[life[1],life[2]+' '+life[3],'treatment'],['전신 건강도 함께 살핍니다',life[5]+' '+life[7],'talk'],['정기검진에서 이전 기록과 비교합니다',life[10]+' '+life[11],'care']];
 return `<div class="wrap section"><div class="intro"><h2>${life[0]}</h2><p>${life[12]}</p></div><div class="life">${topics.map(([t,d,img])=>`<article>${pic(img,t)}<div><h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div></div>`;
}


function contact(k){
 const actions={implant:['발치가 필요한지 먼저 확인해 보세요','발치 · 임플란트 상담하기'],full:['남길 수 있는 치아부터 함께 살펴봅니다','전체 치료계획 상담하기'],sleep:['치료가 두려우시면 상담부터 시작하세요','수면치료 가능 여부 상담하기'],bone:['잇몸뼈가 부족하다면 가능한 방법부터 알아보세요','고난도 임플란트 상담하기'],redo:['다시 심어야 할지, 유지할 수 있을지 확인해 보세요','기존 임플란트 상태 상담하기'],health:['복용약과 치료 이력에 맞춰 준비 사항을 안내합니다','내 건강 상태로 상담하기'],lifelong:['정기검진으로 잇몸을 관리합니다','내 잇몸 상태 확인하기']};
 const [call,btn]=actions[k]||['진료 상담 및 예약','진료 예약'];
 return `<section class="contact">${related[k]?`<div class="wrap rel-links">관련 진료 ${groups(related[k].filter(id=>id!=='jaw'&&id!=='wisdom'))}</div>`:''}
 <div class="contact-photo">${pic('lounge','','')}<div class="wrap contact-row"><div><h2>${call}</h2>
 <p>4호선 산본역 3번 출구 육교 앞 · 신명타워 6층</p></div>${book(btn,'book-white')}</div></div></section>`;
}
function render(){
 if(location.hash==="#content"&&current)return;
 const [hash,questionIndex]=getLocation();
 const fromSearch=location.hash.endsWith('/from-search');
 if(fromSearch) history.replaceState(history.state,'',location.hash.slice(0,-'/from-search'.length));
 arrivalAnimation?.cancel();
 current=Object.hasOwn(titles,hash)?hash:'doctors';
 group=menu.findIndex(m=>m.ids.includes(parent(current)));
 closeMega();if(modal.open)modal.close();refreshMenu();
 const k=current;
 document.title=(k==='jaw'?'턱관절 치료':names[k])+' | 산본중심치과';
 if(k==='centers' && questionIndex>0){
   center=centers.findIndex(c=>c.id==='q'+(questionIndex+1));
   if(center<0)center=0;
   centerScene=0;
 }
 const special={doctors:()=>faq(k),profiles:doctors,centers:centerPage,guide:guidePage,lifelong:()=>withIntro(k,maintenance)};
 if(flow[k] || k==='warranty' || k==='lifelong') main.dataset.careTone=k
 else delete main.dataset.careTone
 main.classList.toggle('q-page',!!qa[k]||k==='guide'||k==='profiles');main.innerHTML=heading(k)+(special[k]||treatment)(k)+contact(k);
 watchMobility()
 observeConsultation()
 mountProcessModels(k)
 if(k==='veneer')startCeramicDemo()
 window.scrollTo({top:0,left:0,behavior:'instant'});main.focus({preventScroll:true});
 const active=$('.sub-inner [aria-current]');
 if(active && active.parentElement.scrollWidth>active.parentElement.clientWidth)active.parentElement.scrollLeft=active.offsetLeft-(active.parentElement.clientWidth-active.offsetWidth)/2;
 parallax();
 if(questionIndex>=0){
  const topic=main.querySelector(`.decay-topic [data-ask="${questionIndex}"]`)?.closest('.decay-topic')
  const section=topic||$('#faq')
  section?.scrollIntoView({block:'start'})
  answerView(k,questionIndex)
 }
 if(fromSearch && main.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   arrivalAnimation=(questionIndex>=0?modal:main).animate([{opacity:0},{opacity:1}],{duration:720,easing:'ease-in-out',id:'search-arrival'});
 }
}
function scrollToNode(node){
 node?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.addEventListener('click',e=>{
 if(handleStudyClick(e))return
 const a=e.target.closest('a[href^="#"]');
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
   if(a.closest('.sub-inner.g2')&&!navScreen())$('[data-implant-toggle]').setAttribute('aria-expanded','false');
   if(modal.open)modal.close();closeMega();
   if(a.hash==='#content'){e.preventDefault();main.focus({preventScroll:true});scrollToNode(main);return}
   if(a.hash===location.hash){e.preventDefault();window.scrollTo(0,0);main.focus({preventScroll:true})}
 }
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('tooth' in d&&b.closest('.cavity-examples')){chooseTooth(b);return}
 if('implantToggle' in d){b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'));return}
 if('readerSize' in d){resizeReader(b);return}
 if('diagramRef' in d){showDiagram(b);return}
 if('ask' in d){openAnswer(+d.ask);return}
 if('change' in d){openAnswer(+d.change,true);return}
 if('close' in d)modal.close();
 if('book' in d)reserve();
 if('profile' in d)profile(+d.profile);
 if('person' in d && selectedDoctor!==d.person){
   selectedDoctor=d.person;
   document.querySelectorAll('[data-person]').forEach(item=>item.setAttribute('aria-pressed',item.dataset.person===selectedDoctor));
   $('#perspectives').innerHTML=profilePerspectives();
 }
 if('carePath' in d){b.focus({preventScroll:true});openCarePath(Number(d.carePath));return}
 if('jump' in d){let t=$('#'+d.jump);t.tabIndex=-1;t.focus({preventScroll:true});scrollToNode(t)}
 if('center' in d)selectCenter(+d.center);
 if('centerScene' in d){
   selectCenter(center,+d.centerScene);
   $(`[data-center-scene="${centerScene}"]`).focus({preventScroll:true});
 }
 if('enlargeScene' in d){
   const story=centers[center].scenes[centerScene];
   showModal(story.alt,pic(story.photo,story.alt,'tour-zoom',false),'map-dialog');
 }
 if('bite' in d){bite=+d.bite;document.querySelectorAll('[data-bite]').forEach((el,i)=>el.setAttribute('aria-pressed',i===bite));$('#bitePanel').innerHTML=bitePanel()}
 if('arch' in d){archIndex=+d.arch;document.querySelectorAll('[data-arch]').forEach((el,i)=>el.setAttribute('aria-pressed',i===archIndex));$('#archResult').innerHTML=archGraphic()}
 if('case' in d){const after=+d.case===1;showModal('치아미백 전후 비교',`${pic(after?'after':'before',after?'미백 후':'미백 전','case-large',false)}<div class="switch case-switch"><button data-case="0" aria-pressed="${!after}">미백 전</button><button data-case="1" aria-pressed="${after}">미백 후</button></div><p class="note">개인별로 결과가 다르며 일시적으로 시리거나 잇몸 자극이 생길 수 있습니다.</p>`,'map-dialog');modal.querySelector('[aria-pressed="true"]').focus({preventScroll:true})}
 if('floor' in d)showModal('원내 안내도',`<div class="enlarged">${pic('floor','원내 안내도','',false)}</div>`,'map-dialog');
 if(b.classList.contains('up'))scrollToNode(main)
});
modal.addEventListener('close',()=>{if(!modal.open)document.body.classList.remove('locked')});
modal.addEventListener('click',e=>{let r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()});
function parallax(){
 $('.up').hidden=scrollY<500;
 const el=$('.hero-photo img');
 if(el&&scrollY<650)el.style.setProperty('--shift',Math.max(0,scrollY)+'px');
}
window.addEventListener('scroll',parallax,{passive:true});
window.addEventListener('hashchange',changePage);
window.addEventListener('resize',()=>{if(!navScreen())closeMega();else if(modal.classList.contains('drawer')&&modal.open)modal.close()});
if('scrollRestoration' in history)history.scrollRestoration='manual';
buildHeader();footer();render();
// Older process bookmarks lead to the shortcuts without opening a dialog.
if(location.hash==='#decay'){
 const view=new URLSearchParams(location.search).get('view')
 const panel=view==='cavity'?$('#cavity-consult'):
  (view==='process'||view==='nerve')?$('.care-links')||$('.treatment-questions'):null
 if(panel){
  const align=()=>{if(panel.isConnected&&!modal.open)panel.scrollIntoView({block:'start',behavior:'instant'})}
  align()
  const top=window.scrollY
  document.fonts.ready.then(()=>{if(Math.abs(window.scrollY-top)<3)align()})
 }
}

}

