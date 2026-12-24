import { pets, filterPets } from './catalog.mjs';

const main = document.querySelector('#main');
const root = document.documentElement;
const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const mobileNav = document.querySelector('#mobile-nav');
const news = [
  { id: 'walks', title: 'Прогулки с собаками', date: '24 декабря', excerpt: 'Как подготовиться к знакомству с подопечными.', body: 'Волонтёры помогают подобрать питомца для прогулки и объясняют правила посещения. В действующем проекте детали можно уточнить у команды.' },
  { id: 'supplies', title: 'Пункты сбора помощи', date: '24 декабря', excerpt: 'Как и где передать необходимые вещи.', body: 'Корм, ветошь, пелёнки и амуниция нужны животным ежедневно. Актуальные места приёма перечислены на действующем сайте.' },
  { id: 'volunteers', title: 'День добрых дел', date: '16 декабря', excerpt: 'Пример новости о совместной помощи животным.', body: 'Встречи с волонтёрами и совместные прогулки помогают животным социализироваться.' },
];
const needs = [
  ['Корм', 'Сухие и влажные корма, в том числе лечебные.'],
  ['Ветошь', 'Чистые полотенца, пледы и постельное бельё.'],
  ['Амуниция', 'Ошейники, поводки и анатомические шлейки.'],
  ['Пелёнки', 'Одноразовые впитывающие пелёнки.'],
];
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sectionHeading(title, text = '', link = '') {
  return `<div class="section-heading"><div><h2>${title}</h2>${text ? '<p>'+text+'</p>' : ''}</div>${link}</div>`;
}
function intro(title, text) {
  return `<section class="page-intro"><div class="shell"><nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#home">Главная</a><span>›</span><span aria-current="page">${title}</span></nav><h1>${title}</h1><p>${text}</p></div></section>`;
}
function petCard(p) {
  return `<article class="pet-card"><div class="card-photo"><a href="#pet/${p.id}" class="photo-link" aria-label="Анкета: ${p.name}"><img src="placeholder.svg" alt="" width="480" height="320"></a><span class="badge species-badge">${p.species === 'dog' ? 'Собака' : 'Кошка'}</span><span class="badge demo-badge">Пример</span></div><div class="card-content"><h3 class="card-title">${p.name}</h3><p class="card-meta">${p.age} · ${p.sex} · ${p.size}</p><p>${p.summary}</p><a class="text-link" href="#pet/${p.id}">Познакомиться →</a></div></article>`;
}
function newsCard(n) {
  return `<article class="news-card"><div class="card-photo"><a class="photo-link" href="#article/${n.id}" aria-label="${n.title}"><img src="placeholder.svg" alt="" width="480" height="320"></a></div><div class="card-content"><time>${n.date}</time><h3 class="card-title"><a href="#article/${n.id}">${n.title}</a></h3><p>${n.excerpt}</p><a class="text-link" href="#article/${n.id}">Читать →</a></div></article>`;
}
function helpCards() {
  const ways = [['♡','Опекунство','Поддержите конкретного питомца.','#guardianship'],['▣','Корм и вещи','Передайте то, что сейчас нужно.','#needs'],['☀','Волонтёрство','Помогите с прогулками и заботой.','#contacts'],['↗','Рассказать о нас','Поделитесь анкетой или новостью.','#news']];
  return `<div class="grid grid-2">${ways.map(([i,t,d,h])=>`<a class="way-card" href="${h}"><span class="round-icon" aria-hidden="true">${i}</span><span><strong>${t}</strong><small>${d}</small></span><span class="way-arrow">→</span></a>`).join('')}</div>`;
}
function home() {
  return `<section class="hero"><div class="shell hero-inner"><div class="hero-content"><p class="hero-label">♡ Помощь бездомным животным</p><h1>Больше, чем помощь<span class="hero-dash"> —</span><br><em>новые истории жизни<span>.</span></em></h1><p class="hero-description">Помогаем бездомным собакам и кошкам выздороветь, снова доверять людям и найти свой дом.</p><div class="actions"><a class="button yellow" href="#help">♡ Поддержать</a><a class="button outline" href="#pets">Найти друга →</a></div></div><figure class="hero-visual"><div class="hero-backdrop"></div><div class="hero-photo"><img src="hero.webp" alt="Собака на траве" width="557" height="472"></div><svg viewBox="0 0 59 58" class="hero-spark" aria-hidden="true"><path d="M31 4c-1 15-3 23-12 27-4 2-9 3-15 4 16 0 25 3 28 19 3-18 9-24 23-25C38 27 34 20 31 4Z" fill="#FFDA55" stroke="#242D3D" stroke-width="2"/></svg><figcaption>♡ Не ищи породу — ищи друга</figcaption></figure></div></section>
  <section class="shell section">${sectionHeading('Они ищут дом','Познакомьтесь с теми, кто ждёт своего человека.','<a class="text-link" href="#pets">Все питомцы →</a>')}<div class="grid grid-3">${pets.slice(0,3).map(petCard).join('')}</div></section>
  <section class="section tinted"><div class="shell">${sectionHeading('Как можно помочь','Выберите способ, который подходит вам.')}${helpCards()}</div></section>
  <section class="section shell">${sectionHeading('Новости','','<a class="text-link" href="#news">Все новости →</a>')}<div class="grid grid-3">${news.map(newsCard).join('')}</div></section>`;
}
function catalog() {
  return intro('Ищут дом','Демонстрационный каталог собак и кошек.')+`<section class="shell section"><div class="catalog-toolbar"><label>Поиск<input id="search" type="search" placeholder="Имя или характер"></label><label>Размер<select id="size"><option value="all">Любой</option><option>Маленький</option><option>Средний</option><option>Крупный</option></select></label></div><div class="pills" aria-label="Вид питомца"><button class="pill" data-species="all" aria-pressed="true">Все</button><button class="pill" data-species="dog" aria-pressed="false">Собаки</button><button class="pill" data-species="cat" aria-pressed="false">Кошки</button></div><p class="catalog-count muted" id="count" aria-live="polite"></p><div class="grid grid-3" id="cards"></div></section>`;
}
function initCatalog() {
  const search = document.querySelector('#search'), size = document.querySelector('#size');
  let species = 'all';
  const refresh = () => { const matches = filterPets({species, query: search.value, size:size.value}); document.querySelector('#count').textContent = 'Найдено: '+matches.length; document.querySelector('#cards').innerHTML = matches.length ? matches.map(petCard).join('') : '<p class="panel">Питомцы не найдены. Измените фильтры.</p>'; };
  search.addEventListener('input',refresh); size.addEventListener('change',refresh);
  document.querySelectorAll('[data-species]').forEach(button=>button.addEventListener('click',()=>{species=button.dataset.species;document.querySelectorAll('[data-species]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));refresh();}));refresh();
}
function detail(p) {
  return intro(p.name, 'Демонстрационная анкета • '+(p.species==='dog'?'Собака':'Кошка'))+`<section class="shell section pet-layout"><div class="gallery-main"><img src="placeholder.svg" alt="" width="480" height="320"></div><div class="panel stack"><h2>${p.name}</h2><p class="card-meta">${p.age} · ${p.sex} · ${p.size}</p><p>${p.summary}</p><p>${p.story}</p><p class="notice">Это демонстрационные сведения. Реальные анкеты доступны на действующем сайте.</p><a class="button yellow" href="#pets">К каталогу</a></div></section>`;
}
const screens = {
  home, pets: catalog,
  help: ()=>intro('Как помочь','Помогайте временем, вещами и заботой.')+'<section class="shell section">'+helpCards()+'</section>',
  needs: ()=>intro('Актуальные нужды','Пример списка вещей для ухода за животными.')+`<section class="shell section"><div class="grid grid-2">${needs.map(([name,desc])=>`<article class="panel"><h2>${name}</h2><p>${desc}</p><a class="text-link" href="#contacts">Уточнить передачу →</a></article>`).join('')}</div></section>`,
  guardianship: ()=>intro('Опекунство','Уход за конкретным питомцем.')+`<section class="shell section"><article class="panel guardian-card"><div class="gallery-main"><img src="placeholder.svg" alt=""></div><div class="guardian-copy"><h2>Забота каждый день</h2><p>Демонстрация карточки индивидуальной помощи. Актуальные потребности животных публикуются на действующем сайте.</p><a class="button yellow" href="#contacts">Узнать больше →</a></div></article></section>`,
  about: ()=>intro('О нас','Команда помогает бездомным собакам и кошкам.')+`<section class="shell section"><article class="about-story"><div class="about-band"><div><h2>Больше, чем помощь</h2><p>Портфолио-версия показывает интерфейс проекта: каталог, карточки, новости и способы поддержки.</p><p>Сайт разработан для удобного знакомства с животными и информирования посетителей.</p></div><div class="about-photo"><img src="hero.webp" alt="Собака на траве" style="width:100%;height:100%;object-fit:cover"></div></div><div class="actions"><a class="button yellow" href="#pets">Познакомиться с питомцами</a><a class="button outline" href="#partners">Партнёры</a></div></article></section>`,
  partners: ()=>intro('Спонсоры и партнёры','Демонстрация раздела сотрудничества.')+`<section class="shell section"><div class="grid grid-3">${['Ветеринарная клиника','Зоомагазин','Груминг-салон'].map(n=>`<article class="partner-card"><span class="round-icon">♡</span><h2 class="card-title">${n}</h2><p>Пример карточки партнёра.</p></article>`).join('')}</div></section>`,
  news: ()=>intro('Новости','Примеры публикаций команды.')+`<section class="shell section"><div class="grid grid-3">${news.map(newsCard).join('')}</div></section>`,
  contacts: ()=>intro('Контакты','Демонстрационная версия не собирает заявки.')+`<section class="shell section"><div class="panel"><h2>Связаться с командой</h2><p>Реальные контакты и способы связи находятся на действующем сайте.</p><a href="https://hvostikihelp.ru/contacts" class="button yellow" target="_blank" rel="noopener noreferrer">Открыть действующий сайт ↗</a></div></section>`
};
function render() {
  const [route, id] = (location.hash.slice(1) || 'home').split('/');
  if (route === 'pet') {const p=pets.find(p=>p.id===id);main.innerHTML=p?detail(p):intro('Анкета не найдена','Вернитесь в каталог.');}
  else if(route==='article'){const n=news.find(n=>n.id===id);main.innerHTML=n?intro(n.title,n.excerpt)+`<section class="shell section"><article class="prose-content"><p>${n.body}</p><a class="button outline" href="#news">К новостям</a></article></section>`:intro('Новость не найдена','Вернитесь в ленту.');}
  else main.innerHTML=Object.hasOwn(screens,route)?screens[route]():intro('Страница не найдена','Перейдите на главную.');
  if(route==='pets')initCatalog();
  document.querySelectorAll('.desktop-nav a, .mobile-nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+route));
  mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');
  if(location.hash!=='#main')window.scrollTo({top:0,behavior:'instant'});
}
function setTheme(dark) {root.dataset.theme=dark?'dark':'light';theme.setAttribute('aria-pressed',String(dark));theme.textContent=dark?'☀':'☾';}
try {setTheme(localStorage.getItem('theme')==='dark');}catch{setTheme(false);}
theme.addEventListener('click',()=>{const dark=root.dataset.theme!=='dark';setTheme(dark);try{localStorage.setItem('theme',dark?'dark':'light');}catch{}});
menu.addEventListener('click',()=>{mobileNav.hidden=!mobileNav.hidden;menu.setAttribute('aria-expanded',String(!mobileNav.hidden));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');}});
window.addEventListener('hashchange',()=>{if(location.hash!=='#main')render();});
render();
