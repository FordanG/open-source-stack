import { buildCatalog } from './catalog-parser.js';
import { summaries } from './plain.js';
import { sites } from './sites.js';
import { logos } from './logos.js';

const $ = s => document.querySelector(s);
const feed = 'https://raw.githubusercontent.com/FordanG/open-source-stack/main/README.md';
const icons = 'calendar-days users folder-kanban message-circle chart-column panels-top-left shopping-bag cpu server key-round clipboard-list mail wallet workflow database code-xml files list-checks life-buoy monitor palette'.split(' ');
const dialog = $('dialog');
const results = $('#results');
const pageSize = 12;
const key = 'vendrato.stack.saved';
const date = day => new Date(day + 'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'});
const number = new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1});
const normalize = v => v.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const aliases = {
  'money':'finance', 'finances':'finance', 'spending':'budget', 'invoices':'invoic', 'invoice':'invoic', 'invoicing':'invoic',
  'meetings':'meeting', 'calendar':'calend', 'scheduling':'schedul', 'appointments':'booking',
  'newsletters':'newsletter', 'tasks':'task', 'sales':'sales', 'chatbots':'chat', 'passwords':'password',
  'photos':'photo', 'automation':'automat', 'emails':'email', 'charts':'chart', 'forms':'form',
  'databases':'database','documents':'document', 'notes':'note', 'dashboards':'dashboard'
};
let data, signature, pageLimit = pageSize, current, modalSource, timer, categoryIcons;
let saved = new Set();
let view = 'grid';
let persistent = true;
try {
  const store = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(store)) saved = new Set(store.filter(s => typeof s === 'string'));
  if (localStorage.getItem('vendrato.stack.view')==='list') view='list';
} catch { persistent=false; }

function node(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','icon' + (name==='bookmark'?' mark':''));
  svg.setAttribute('aria-hidden','true');
  const ref = document.createElementNS(svg.namespaceURI,'use');
  ref.setAttribute('href','/assets/icons.svg#'+name);
  svg.append(ref);
  return svg;
}
function link(text, url, cls='') {
  const a=node('a',cls,text);
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
  return a;
}
function button(label, cls, action) {
  const el=node('button',cls,label);
  el.type='button';
  el.addEventListener('click',action);
  return el;
}
function monogram(p) {
  const letters=p.name.split(/[\s-]+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();
  const el=node('span','brandicon monogram color'+(p.name.charCodeAt(0)%5),letters);
  el.setAttribute('aria-hidden','true');
  return el;
}
function logo(p) {
  if (!logos.has(p.slug)) return monogram(p);
  const el=node('span','brandicon'+(p.slug==='karakeep'?' dark':''));
  const img=node('img');
  img.alt='';
  img.width=48;
  img.height=48;
  img.addEventListener('error',()=>el.replaceWith(monogram(p)),{once:true});
  img.src='/logos/'+p.slug+'.webp';
  el.append(img);
  return el;
}
function params() { return new URLSearchParams(location.search); }
function route(changes, {replace=false, reset=false, scroll=false}={}) {
  const url=new URL(location.href);
  url.hash='';
  if(reset) url.search='';
  for(const [k,v] of Object.entries(changes)) v?url.searchParams.set(k,v):url.searchParams.delete(k);
  history[replace?'replaceState':'pushState']({},'',url);
  pageLimit=pageSize;
  show();
  if(scroll) window.scrollTo(0,0);
}
function toast(text) {
  $('#toast').hidden=false;
  $('#toast').textContent=text;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#toast').hidden=true,2300);
}
function updateSaves() {
  const count=data.projects.filter(p=>saved.has(p.slug)).length;
  $('#totalSaved').textContent=count;
  $('#totalSaved').classList.toggle('filled',count>0);
  for(const btn of document.querySelectorAll('[data-save]')) {
    const yes=saved.has(btn.dataset.save);
    btn.setAttribute('aria-pressed',yes);
    btn.title=yes?'Remove from saved':'Save tool';
    btn.setAttribute('aria-label',(yes?'Unsave ':'Save ')+btn.dataset.name);
    if(btn.id==='saveDetail') btn.replaceChildren(icon('bookmark'),yes?'Saved':'Save');
  }
}
function saveButton(p, full=false) {
  const btn=button('',full?'outline':'save',()=>{
    const add=!saved.has(p.slug);
    if(add) saved.add(p.slug); else saved.delete(p.slug);
    try {localStorage.setItem(key,JSON.stringify([...saved]));}
    catch {persistent=false;}
    const status=(add?'Saved ':'Removed ')+p.name+(persistent?'':' for this visit only');
    if (dialog.open) $('#modalStatus').textContent=status;
    else toast(status);
    if (current.saved) draw();
    else updateSaves();
  });
  btn.dataset.save=p.slug;
  btn.dataset.name=p.name;
  if(full)btn.id='saveDetail';
  btn.append(icon('bookmark'));
  return btn;
}
function describe(p) {
  return summaries[p.slug] || p.description;
}
function openModal(item) {
  const u=new URL(location.href);
  u.searchParams.set('tool',item);
  history.pushState({panel:true},'',u);
  displayModal(item);
}
function closeModal() {
  if(history.state?.panel)history.back();
  else {
    const url=new URL(location.href);
    url.searchParams.delete('tool');
    history.replaceState({},'',url);
    dialog.close();
  }
}
function displayModal(slug) {
  if(!slug){if(dialog.open) dialog.close();return;}
  const panel=$('#panel');
  const title=node('h2',null);
  title.id='dialogTitle';
  const p=data.projects.find(p=>p.slug===slug);
  panel.replaceChildren();
  if (slug==='about'){
    title.textContent='About this collection';
    const source=node('p');
    source.append('Vendrato curates the ',link('Open Source Stack','https://github.com/FordanG/open-source-stack'),'. This directory checks for new entries when you open it. Star counts reflect when each project was listed.');
    const credits=node('p','footnote');
    credits.append('Product names and logos belong to their owners. Icons from ',link('Dashboard Icons','https://github.com/homarr-labs/dashboard-icons'), ' and ',link('Lucide','https://lucide.dev/'),'.');
    panel.append(title,node('p','introtext','Find tools for a job, see how they work and keep a shortlist on this device. No GitHub account needed.'),node('h3',null,'What does self-hosting mean?'),node('p',null,'You run the software on a computer or server you control. You handle updates, backups and hosting costs. Some projects also sell managed plans.'),node('h3',null,'How are tools selected?'),source,node('p',null,'Check the current license, maintenance status and setup requirements before choosing a tool.'),credits);
  } else if(!p){
    title.textContent='Tool unavailable';
    panel.append(title,node('p','introtext','This tool is missing from the current collection. Try searching by name or browsing a category.'),button('Browse tools','primary detail-actions',()=>route({},{reset:true,scroll:true})));
  } else {
    title.textContent=p.name;
    const head=node('div','cardtop');
    const labels=node('div');
    labels.append(title,node('p','topic',p.category));
    head.append(logo(p),labels);
    const actions=node('div','detail-actions');
    const website=Object.hasOwn(sites,p.slug)?sites[p.slug]:p.website;
    if(website){
      actions.append(link(/docs\.|\/docs\//.test(website)?'Read docs':'Visit website',website,'primary'));
    } else {
      actions.append(link('View on GitHub',p.url,'primary'));
    }
    actions.append(saveButton(p,true));
    const share=button('','outline',async()=>{
      const address=new URL('/',location.origin);
      address.searchParams.set('tool',p.slug);
      try{await navigator.clipboard.writeText(address.href);$('#modalStatus').textContent='Tool link copied';}
      catch {
        const input=node('input');input.readOnly=true;input.value=address.href;input.setAttribute('aria-label','Tool link');
        $('#modalStatus').replaceChildren('Copy this address ',input);input.focus();input.select();
      }
    });
    share.append(icon('link'),'Copy link');
    actions.append(share);
    const status=node('div');status.id='modalStatus';status.setAttribute('role','status');
    panel.append(head,node('p','introtext',describe(p)),actions,status);
    if(p.status)panel.append(node('h3',null,'Project status'),node('p',null,p.status));
    if(p.why)panel.append(node('h3',null,'When to use it'),node('p',null,p.why));
    if(p.hosting && !p.status)panel.append(node('h3',null,'How to run it'),node('p',null,p.hosting));
    if(p.features.length || p.stack){
      const more=node('details','details');
      more.append(node('summary',null,'Features and technical details'));
      if(p.features.length) {
        const ul=node('ul');
        for (const feature of p.features) ul.append(node('li',null,feature));
        more.append(ul);
      }
      if(p.stack)more.append(node('p',null,'Built with '+p.stack));
      panel.append(more);
    }
    const tail=node('div','footnote');
    tail.append(node('p',null,'License · '+p.license),node('p',null,'Added '+date(p.added)+(p.stars?' · '+p.stars.toLocaleString('en-US')+' stars when listed':'')));
    if(website){
      const refs=node('p');
      refs.append(link('Source code on GitHub',p.url));
      if(p.website && p.website!==website)refs.append(' · ',link('Setup guide',p.website));
      tail.append(refs);
    }
    panel.append(tail);
    updateSaves();
  }
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $('#close').focus({preventScroll:true});
}
function card(p) {
  const article=node('article','card');
  const top=node('div','cardtop');
  const h=node('h3');
  const title=button(p.name,'title',()=>{
    modalSource=title;
    openModal(p.slug);
  });
  h.append(title);
  top.append(logo(p),h,saveButton(p));
  const meta=node('div','meta');
  meta.append(node('span','tag',p.category));
  if(p.stars){
    const count=node('span','counter');
    count.title=p.stars.toLocaleString('en-US')+' GitHub stars when listed';
    count.setAttribute('aria-label',count.title);
    count.append(icon('star'),number.format(p.stars));
    meta.append(count);
  }
  article.append(top,node('p','desc',describe(p)),meta);
  return article;
}
function categoryMenu(){
  const totals=new Map(data.categories.map(c=>[c,0]));
  const source=data.projects.filter(p=>!current.saved || saved.has(p.slug));
  source.forEach(p=>totals.set(p.category,totals.get(p.category)+1));
  const list=$('#categories'), select=$('#category');
  list.replaceChildren(); select.replaceChildren();
  const choices=[['',source.length], ...[...totals].filter(([,count])=>count).sort(([a],[b])=>a.localeCompare(b))];
  for(const [cat,count] of choices){
    const name=cat || (current.saved?'All saved':'All tools');
    const b=button('','cat',()=>{
      route({category:cat});
      if($('#browse').getBoundingClientRect().top<0) $('#browse').scrollIntoView();
      [...document.querySelectorAll('.cat')].find(t=>t.getAttribute('aria-pressed')==='true')?.focus({preventScroll:true});
    });
    b.setAttribute('aria-pressed',current.cat===cat);
    b.append(icon(categoryIcons[cat]||'layers'),name,node('span',null,count));
    list.append(b);
    select.append(new Option((cat || 'All categories')+' ('+count+')',cat));
  }
  select.value=current.cat;
  $('#categoryLabel').textContent=current.cat||'Categories';
}
function draw(){
  if(!data)return;
  if(current.saved && current.cat && !data.projects.some(p=>saved.has(p.slug)&&p.category===current.cat)){
    current.cat='';
    const u=new URL(location.href);u.searchParams.delete('category');history.replaceState(history.state,'',u);
  }
  const parts=normalize(current.query).split(' ').filter(Boolean).map(t=>aliases[t] || t);
  let filtered=data.projects.filter(p=>(!current.saved || saved.has(p.slug))&&(!current.cat || current.cat===p.category)&&parts.every(word=>p.search.includes(word)));
  if(current.sort==='az')filtered.sort((a,b)=>a.name.localeCompare(b.name));
  else if(current.sort==='stars')filtered.sort((a,b)=>b.stars-a.stars);
  else filtered.sort((a,b)=>b.added.localeCompare(a.added));
  $('#resultTitle').firstChild.textContent=(current.cat || (current.saved?'Saved tools':parts.length?'Search results':'All tools'))+' ';
  $('#count').textContent='('+filtered.length+')';
  $('#sort').value=current.sort;
  $('#sortLabel').textContent=$('#sort').selectedOptions[0].text;
  $('#grid').setAttribute('aria-pressed',view==='grid');
  $('#list').setAttribute('aria-pressed',view==='list');
  results.classList.toggle('rows',view==='list');
  $('#scope').hidden=!current.saved;
  $('#scope').textContent=persistent?'Saved in this browser on this device.':'Saving is only available for this visit.';
  $('#notice').textContent=filtered.length+(filtered.length===1?' tool found':' tools found');
  $('#more').hidden=filtered.length<=pageLimit;
  $('#more span').textContent='Showing '+Math.min(pageLimit,filtered.length)+' of '+filtered.length;
  results.replaceChildren(...filtered.slice(0,pageLimit).map(card));
  if (!filtered.length){
    const blank=current.saved && !data.projects.some(p=>saved.has(p.slug));
    const box=node('div','empty');
    box.append(icon(blank?'bookmark':'search'),node('h3',null,blank?'No saved tools yet':'No matching tools'),
      node('p',null,blank?'Use the bookmark on a tool to save it here.':'Try another keyword or choose a different category.'),
      button(blank?'Browse tools':'Clear filters','outline',()=>route(blank?{}:{q:'',category:''},{reset:blank})));
    results.append(box);
  }
  categoryMenu();
  updateSaves();
}
function show(){
  if(!data)return;
  const qs=params();
  current={saved:qs.get('saved')==='1',cat:data.categories.includes(qs.get('category'))?qs.get('category'):'',
    query:(qs.get('q')||'').slice(0,120),sort:['az','stars'].includes(qs.get('sort'))?qs.get('sort'):'new'};
  $('#query').value=current.query;
  $('#clear').hidden=!current.query;
  for(const id of ['saved','all']){
    if((id==='saved')===current.saved)$('#'+id).setAttribute('aria-current','page');
    else $('#'+id).removeAttribute('aria-current');
  }
  draw();
  displayModal(qs.get('tool'));
}
function install(catalog){
  signature=JSON.stringify(catalog);
  data=catalog;
  categoryIcons=Object.fromEntries(data.categories.map((name,i)=>[name,icons[i]||'box']));
  for(const p of data.projects){
    p.search=normalize([p.name,p.repo,p.category,describe(p),p.description,p.why,p.license,p.stack,p.hosting,p.status,...p.features].join(' '));
  }
  $('#lead').textContent='Explore '+data.projects.length+' self-hosted tools across '+data.categories.length+' categories.';
  $('#last').textContent='Last updated '+date(data.updated);
  show();
}
async function refresh(){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),7500);
  try{
    const res=await fetch(feed,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!res.ok)throw Error('No feed');
    const live=buildCatalog(await res.text());
    if(live.updated < data.updated)throw Error('Stale feed');
    if(JSON.stringify(live)!==signature) install(live);
  }catch{
    $('#last').textContent='Saved catalog from '+date(data.updated);
  }finally{clearTimeout(timeout);}
}
async function init(){
  try {
    const res=await fetch('/catalog.json');
    if(!res.ok)throw Error('Catalog unavailable');
    install(await res.json());
    refresh();
  } catch{
    const box=node('div','empty');
    box.append(icon('circle-alert'),node('h3',null,'Couldn’t load the collection'),node('p',null,'Check your connection and try again.'),button('Try again','outline',init));
    results.replaceChildren(box);
  }
}
$('#query').addEventListener('input',e=>route({q:e.target.value},{replace:true}));
$('#clear').onclick=()=>{route({q:''},{replace:true});$('#query').focus();};
$('#category').onchange=e=>route({category:e.target.value});
$('#sort').onchange=e=>route({sort:e.target.value==='new'?'':e.target.value});
for (const id of ['grid','list']) $('#'+id).onclick=()=>{
  view=id;
  try{localStorage.setItem('vendrato.stack.view',view);}catch{}
  draw();
};
for (const el of document.querySelectorAll('.tabs a'))el.addEventListener('click',e=>{
  if(e.metaKey || e.ctrlKey || e.shiftKey)return;
  e.preventDefault();
  route({saved:el.id==='saved'?'1':''},{reset:true,scroll:true});
});
$('#showMore').onclick=()=>{
  const from=pageLimit;
  pageLimit+=pageSize;
  draw();
  results.children[from]?.querySelector('button')?.focus({preventScroll:true});
};
$('#about').onclick=()=>{if(data){modalSource=$('#about');openModal('about');}};
dialog.addEventListener('cancel',e=>{e.preventDefault();closeModal();});
dialog.addEventListener('click',e=>{if(e.target===dialog)closeModal();});
dialog.addEventListener('close',()=>{if(modalSource?.isConnected)modalSource.focus({preventScroll:true});});
$('#close').onclick=closeModal;
$('#backToTop').onclick=e=>{
  e.preventDefault();
  window.scrollTo(0,0);
  $('#top').focus({preventScroll:true});
};
window.addEventListener('popstate',()=>{
  if(!data)return;
  if(dialog.open && !params().get('tool')){dialog.close();return;}
  show();
});
window.addEventListener('keydown',e=>{
  if(e.key==='/' && !e.ctrlKey && !e.metaKey && !dialog.open && e.target!==$('#query')){e.preventDefault();$('#query').focus();}
});
init();
