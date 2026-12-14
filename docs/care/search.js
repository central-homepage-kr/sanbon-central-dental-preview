import {createIndex,normalize} from './question-index.js?v=2';

const variant=new URLSearchParams(location.search).get('v')==='a'?'a':'b';
document.querySelector('header a').href=variant==='a'?'../a/':'../';
const input=document.querySelector('input');
const list=document.querySelector('#list');
const count=document.querySelector('#caption');
const more=document.querySelector('#extra');
const chips=document.querySelectorAll('nav button');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const href=key=>'./?v='+variant+'#'+key+'/from-search';
let limit=5;

function author(d){
  return `<div class="person">
    <span class="photo"><img src="assets/${d.id==='kang'?'kang-profile.png':d.id+'.webp'}" alt=""></span>
    <div><small>${escape(d.specialty)}</small><b>${escape(d.name)} ${escape(d.position)}</b></div>
  </div>`;
}

function card(row){
  return `<article><a href="${href(row.key)}">
    <div class="type">${escape(row.name)}</div><h2>${escape(row.q)}</h2>
    <div class="team">${row.authors.map(author).join('')}</div>
    <p class="preview">${escape(row.lead)}</p>
    <span class="more">답변 전체 보기 <svg aria-hidden="true" fill="none" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.5"><path d="M1 10H18M11 3.5L18 10L11 16.5"/></svg></span>
  </a></article>`;
}

async function read(name){
  const response=await fetch('./'+name+'.json?v=39',{cache:'no-cache'});
  if(!response.ok)throw Error(name);
  return response.json();
}

async function init(){
  const search=createIndex(...await Promise.all([read('clinic'),read('services')]));
  function render(){
    const {rows,topics}=search(input.value);
    const q=normalize(input.value);
    chips.forEach(b=>b.setAttribute('aria-pressed',String(q===normalize(b.textContent))));
    count.textContent=!input.value.trim()?'진료실에서 자주 듣는 질문':
      (!rows.length && topics.length?'관련 안내':'관련 질문 '+rows.length+'개');
    const links=topics.map(t=>`<a class="topic-link" href="${href(t.id)}">${escape(t.name)} →</a>`).join('');
    list.innerHTML=rows.slice(0,limit).map(card).join('')+links||
      '<p class="empty">일치하는 질문이 없어요. ‘임플란트’나 ‘신경치료’처럼 짧게 입력해 보세요.</p>';
    more.hidden=rows.length<=limit;
  }
  input.oninput=()=>{limit=5;render()};
  document.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    input.blur();
    list.querySelector('a')?.focus({preventScroll:true});
  };
  chips.forEach(b=>b.onclick=()=>{
    input.value=b.getAttribute('aria-pressed')==='true'?'':b.textContent;
    limit=5;
    render();
  });
  more.onclick=()=>{
    const firstNew=limit;
    limit+=6;
    render();
    list.querySelectorAll('article a')[firstNew]?.focus({preventScroll:true});
  };
  render();
}

init().catch(error=>{
  console.error(error);
  count.textContent='질문을 불러오지 못했습니다.';
  list.innerHTML='<div class="empty"><a href="">다시 시도</a></div>';
});
