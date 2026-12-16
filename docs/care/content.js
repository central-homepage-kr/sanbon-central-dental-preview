import { mountGuide } from './guide.js?v=48';

const home = new URLSearchParams(location.search).get('v') === 'a' ? '../a/' : '../';

// The public page only reads published content. A CMS can implement this loader
// with the same two objects and keep its editing routes separate.
async function loadContent() {
  const read = async name => {
    const response = await fetch('./' + name + '.json?v=48', { cache: 'no-cache' });
    if (!response.ok) throw new Error(name + ' ' + response.status);
    const result = await response.json();
    if (result.schema !== 1) throw new Error('Unsupported content format');
    return result;
  };
  return Promise.all([read('clinic'), read('services')]);
}

// Escape plain text inserted into the original templates. Questions and answers
// use the renderer's own text escaping to preserve inline emphasis.
function textFields(value) {
  if (Array.isArray(value)) return value.map(textFields);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k,v]) => [k,textFields(v)]));
  }
  if (typeof value !== 'string') return value;
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#39;');
}

function adapt(clinic, {services, details, faqHeading}) {
  for (const key of ['mapURL','booking','talk','kakao']) {
    if (new URL(clinic.contact[key]).protocol !== 'https:') throw new Error(key);
  }
  const {menu, names, contact, doctors, profileIntro} = textFields(clinic);
  const docs = doctors.map(d => [d.id,d.name,d.position,d.center,d.specialty,d.message,d.career,d.topics]);
  const data = {menu,names,contact,docs,profileIntro,doctorStories:Object.fromEntries(doctors.map(d=>[d.id,d.introduction])),...textFields(details),qa:{},questions:{},
    statements:new Set(),responders:{},readingKeys:{},faqHeading:textFields(faqHeading),answerPhotos:{}};
  for (const [key,page] of Object.entries(services)) {
    if (key === 'guide') {
      // A cached services file can still contain the earlier bubble layout.
      // Fall back to the service links without blocking unrelated pages.
      const cards=Array.isArray(page.cards)?page.cards:[];
      data.guideCards = textFields(cards.filter(c => c?.target !== key &&
        Object.hasOwn(services,c?.target) && c.text && /^guide-[1-9]$/.test(c.photo)));
      continue;
    }
    if (page.presentation === 'statement') data.statements.add(key);
    const rows = page.faq;
    const target = id => {
      const i = rows.findIndex(row => row.id === id);
      if (i < 0) throw new Error(key + ' / ' + id);
      return i;
    };
    // A specialty link is opt-in. Hide it if the linked answer or author changes.
    const link = page.specialtyLink;
    const linkIndex = link ? rows.findIndex(r => r.id === link.target &&
      r.doctors.length === 1 && r.doctors[0] === link.doctor) : -1;
    data.questions[key] = {
      specialtyLink:linkIndex >= 0 && link.topic && link.department ?
        {index:linkIndex,department:textFields(link.department),topic:textFields(link.topic)} : null,
      heading:textFields(page.heading), layout:textFields(page.layout||'upper'),
      top:target(page.target), cta:textFields(page.action),
      items:page.bubbles.map((b,i) => [target(b.target),b.text,page.focus[i]])
    };
    if (!rows.length) continue;
    rows.forEach((row,i) => {
      if (row.id !== 'q' + (i+1) || !row.answer.trim() ||
        !row.doctors.length || !row.doctors.every(id => doctors.some(d => d.id === id)) ||
        !/^[a-z0-9-]+$/.test(row.photo)) throw new Error(key + ' / ' + row.id);
    });
    data.qa[key] = rows.map(row => [row.question,row.answer]);
    data.responders[key] = rows.map(row => row.doctors);
    data.answerPhotos[key] = rows.map(row => row.photo);
    data.readingKeys[key] = rows.map(row => row.highlights);
  }
  // Link to existing answers, authors and diagrams, without creating duplicate medical copy.
  const roster=data.questions.doctors;
  if (roster) {
    roster.sources={};
    for (const {owner,service,target,text} of services.doctors.linkedQuestions || []) {
      const index=services[service]?.faq?.findIndex(r=>r.id===target);
      if (!data.responders[service]?.[index]?.includes(owner) || !text) continue;
      const i=data.qa.doctors.length;
      data.qa.doctors.push(data.qa[service][index]);
      roster.sources[i]={key:service,index};
      roster.items.push([i,text,null,owner]);
    }
  }
  return data;
}

try {
  mountGuide(adapt(...await loadContent()), home);
  document.dispatchEvent(new Event('clinic-ready'));
} catch (error) {
  console.error(error);
  document.querySelector('main').innerHTML = '<div class="load-error"><h1>진료안내를 불러오지 못했습니다.</h1><a href="">다시 시도</a><a href="' + home + '">홈으로</a><a href="tel:0313492882">031-349-2882</a></div>';
}
