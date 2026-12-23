(async function(){
'use strict';
const codes=['CAS','ENG','VAL'], lang=['es','en-GB','ca-valencia'], query=new URLSearchParams(location.search);
const rootPath=new URL('./',location.href).pathname;
const prefKey='paleo.lang:'+rootPath, positionKey='paleobiologia:last-reading:'+rootPath;
let chosen=query.get('lang');
try{if(!codes.includes(chosen))chosen=localStorage.getItem(prefKey);else localStorage.setItem(prefKey,chosen)}catch{}
const k=Math.max(0,codes.indexOf(chosen));
const t=(...v)=>v[k], el=(parent,tag,value,cls)=>{
 const n=document.createElement(tag); if(value!=null)n.textContent=value;if(cls)n.className=cls;parent.append(n);return n
}, link=(p,text,href)=>{
 const a=el(p,'a',text);if(!/^(?:https:|mailto:|#|[a-zA-Z0-9_-]+[./?])/.test(href))return a;
 a.href=href;return a
};
const res=await fetch('assets/libro-trilingue.json');
if(!res.ok)throw Error('Book '+res.status);
const {chapters,questions,titles,glossary,refs,licence,intro}=await res.json();
const ids=chapters.flatMap(c=>c.sections.map(x=>x[0]));
if(ids.length!==364)throw Error('Incomplete book');
document.documentElement.lang=lang[k];
const title=t('Paleobiología Esencial','Essential Palaeobiology','Paleobiologia essencial');
document.title=title+' · Humberto G. Ferrón';
const root=document.createElement('div');root.id='paleo';
const head=el(root,'header'),bar=el(head,'nav');
const target=query.get('passage')||decodeURIComponent(location.hash.slice(1));
let active=target;
const to=(code,id)=>'index.html?lang='+code+'#'+encodeURIComponent(id||'inicio');
const languages=codes.map((code,i)=>{
 const a=link(bar,code,to(code,target));a.lang=lang[i];a.title=['Castellano','English','Valencià'][i];
 if(k===i)a.setAttribute('aria-current','page');
 return a
});
const menu=el(bar,'select');menu.setAttribute('aria-label',t('Ir a','Jump to','Ves a'));
function option(id,name){el(menu,'option',name).value=id}
option('inicio',t('Inicio','Home','Inici'));
option('lectura',t('Introducción','Introduction','Introducció'));
chapters.forEach((c,i)=>option(c.sections[0][0],(i+1)+' · '+c.title[k]));
const pages={glosario:t('Glosario','Glossary','Glossari'),tutores:t('Tutores','Tutors','Tutors'),practicas:t('Aplicaciones y prácticas','Activities and practicals','Aplicacions i pràctiques'),descargas:t('Descargas','Downloads','Descàrregues'),referencias:t('Bibliografía','References','Bibliografia'),licencia:t('Licencia','Licence','Llicència'),contacto:t('Contacto','Contact','Contacte')};
for(const [id,name] of Object.entries(pages))option(id,name);
menu.onchange=()=>{location.hash=menu.value;document.getElementById(menu.value)?.scrollIntoView();menu.selectedIndex=0};
link(bar,'App','app/?lang='+codes[k]);
const print=el(bar,'button',t('Imprimir','Print','Imprimeix'));
print.onclick=async()=>{const imgs=[...root.querySelectorAll('img')];imgs.forEach(x=>x.loading='eager');await Promise.allSettled(imgs.map(x=>x.decode()));window.print()};
const main=el(root,'main');
function section(id,heading,tag='h2'){const s=el(main,'section');s.id=id;if(heading)el(s,tag,heading);return s}
const home=section('inicio');
el(home,'small','HUMBERTO G. FERRÓN · UNIVERSITAT DE VALÈNCIA');
el(home,'h1',title);
el(home,'p',t('El registro fósil, sus preguntas y las herramientas que nos permiten reconstruir la evolución de la vida en la Tierra.','What can fossils tell us about the history of life on Earth? Explore the questions and the tools we use to answer them.','El registre fòssil, les preguntes que ens planteja i les eines que ens permeten reconstruir l’evolució de la vida a la Terra.'));
const links=el(home,'div',null,'choices');
link(links,t('Comenzar la lectura','Start reading','Comença la lectura'),'#lectura');
for(const id of ['practicas','descargas','glosario','tutores','contacto'])link(links,pages[id],'#'+id);
link(links,t('App móvil','Mobile app','Aplicació mòbil'),'app/?lang='+codes[k]);
const search=el(home,'input');search.type='search';search.placeholder=t('Buscar en el libro','Search the book','Busca en el llibre');search.setAttribute('aria-label',search.placeholder);
const results=el(home,'div',null,'matches');results.setAttribute('aria-live','polite');
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
search.oninput=()=>{
 results.replaceChildren();let n=0,q=norm(search.value.trim());if(!q)return;
 for(const c of chapters)for(const [id,rows] of c.sections){
  const hit=rows.map(r=>r[k+1]).find(s=>s&&norm(s).includes(q));if(!hit)continue;
  const i=norm(hit).indexOf(q);if(++n<=50)link(results,id+' · '+hit.slice(Math.max(0,i-24),i+82),'#'+id)
 }
 el(results,'small',n+t(' pasajes',' passages',' passatges'))
};
const index=el(home,'ol');chapters.forEach(c=>link(el(index,'li'),c.title[k],'#'+c.sections[0][0]));
const fig=new Map();
for(const c of chapters)for(const [,rows] of c.sections)for(const [type,,,,info] of rows)if(type==='img')fig.set(info.id.replace(/^#/,''),fig.size+1);
const resource=name=>'recursos/'+name+'-'+['es','en','va'][k]+'.html';
function inline(parent,s){
 for(const bit of s.split(/(\[[^\]\n]*?\]\((?:https?:\/\/|#)[^)\n]+\)|\[[^\]\n]*?@[\w-]+[^\]\n]*?\]|@[\w-]+|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\x60[^\x60]+\x60)/g)){
 if(!bit)continue;
 const m=bit.match(/^\[(.*?)\]\((.*)\)$/);
 if(m){let href=m[2];if(href.includes('practicas/rarefaccion.html'))href=resource('rarefaccion');link(parent,m[1],href);continue}
 if(bit.startsWith('@fig-')){link(parent,'Fig. '+fig.get(bit.slice(1)),'#'+bit.slice(1));continue}
 if(bit.startsWith('[@')||bit.startsWith('@')&&refs[bit.slice(1)]){
 let wrap=bit.startsWith('[');if(wrap)parent.append('(');
 (wrap?bit.slice(1,-1):bit).split(';').forEach((item,i)=>{
 if(i)parent.append('; ');const key=item.match(/@([\w-]+)/)?.[1],r=refs[key];if(!r){parent.append(item);return}
 const authors=r.author.split(' and ').map(x=>x.split(',')[0]);
 const short=authors.length>2?authors[0]+' et al.':authors.join(t(' y ',' and ',' i '));
 link(parent,short+(r.year?(wrap?', '+r.year:' ('+r.year+')'):'')+(item.split('@'+key)[1]||''),'#ref-'+key)
 });if(wrap)parent.append(')');continue}
 if(bit.startsWith('**'))el(parent,'strong',bit.slice(2,-2));
 else if(bit.startsWith('*'))el(parent,'em',bit.slice(1,-1));
 else if(bit.charCodeAt(0)===96)el(parent,'code',bit.slice(1,-1));
 else parent.append(bit)
 }}
const start=section('lectura',t('Introducción','Introduction','Introducció'));
for(const row of intro)inline(el(start,'p'),row[k]);
for(const [i,c] of chapters.entries()){
 for(const [id,rows] of c.sections){
 const sec=section(id);sec.className='passage';
 if(id===c.sections[0][0])el(sec,'h2',(i+1)+' · '+c.title[k]);
 for(const row of rows){
 const type=row[0],s=row[k+1],info=row[4];if(type==='anchor'||!s||type.startsWith('h')&&row[1]===c.title[0])continue;
 if(type==='img'){
 const f=el(sec,'figure');f.id=info.id.replace(/^#/,'');const img=el(f,'img');
 img.loading='lazy';img.alt=info.alt[k];img.src=info.src.startsWith('https://')?info.src:'es/'+info.src;
 const cap=el(f,'figcaption');el(cap,'strong','Fig. '+fig.get(f.id)+'. ');inline(cap,s);continue}
 if(type==='code'){
 el(el(sec,'pre'),'code',s);const a=el(sec,'a',t('Descargar código R','Download R code','Descarrega el codi R'));a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(s);a.download=id+'-'+lang[k]+'.R';continue}
 if(type==='table'){
 const table=el(el(sec,'div',null,'scroll'),'table');
 s.trim().split('\n').filter(l=>!/^[:| \t-]+$/.test(l)).forEach((l,i)=>{const tr=el(table,'tr');for(const v of l.replace(/^\s*\||\|\s*$/g,'').split('|'))inline(el(tr,i?'td':'th'),v.trim())});continue}
 inline(el(sec,/^h[2-5]$/.test(type)?type:'p'),s)
 }
 if(id==='C1-B06.P060')link(sec,t('Simular la deriva genética','Simulate genetic drift','Simula la deriva genètica'),resource('deriva'));
 for(const [tid,pid,qs] of questions)if(pid===id){
 const box=el(sec,'details');box.id='scope-'+tid;el(box,'summary',tid+' · '+titles.find(x=>x[0]===tid)[2+k]);
 const list=el(box,'ul');qs.forEach(q=>el(list,'li',q[k]));
 link(box,t('Abrir tutor en castellano','Open tutor in Spanish','Obri el tutor en castellà'),'es/introduccion.html#tutor-'+tid)
 }
 }}
const tutorList=el(section('tutores',pages.tutores),'ol');
titles.forEach(r=>link(el(tutorList,'li'),r[k+2],'#scope-'+r[0]));
const gl=section('glosario',pages.glosario),gt=el(el(gl,'div',null,'scroll'),'table');
for(const [i,row] of [['Castellano','English','Valencià'],...glossary.sort((a,b)=>a[k].localeCompare(b[k]))].entries()){
 const tr=el(gt,'tr');row.forEach(s=>el(tr,i?'td':'th',s))}
const lab=section('practicas',pages.practicas);
const cards=el(lab,'div',null,'choices');
link(cards,t('Deriva genética','Genetic drift','Deriva genètica'),resource('deriva'));
link(cards,t('Rarefacción en R','Rarefaction in R','Rarefacció en R'),resource('rarefaccion'));
link(cards,t('Vídeos y tutoriales','Videos and tutorials','Vídeos i tutorials'),'recursos.html');
el(lab,'h3',t('Juegos y repaso','Games and revision','Jocs i repàs')).id='repaso';
link(lab,t('Acceder con la clave de aula','Enter with the class password','Entra amb la clau de l’aula'),'juegos/');
const down=section('descargas',pages.descargas);
link(down,t('Libro en castellano · PDF y EPUB','Spanish edition · PDF and EPUB','Llibre en castellà · PDF i EPUB'),'descargas.html');
el(down,'p',t('Para guardar esta versión en PDF, selecciona Imprimir.','To save this edition as a PDF, choose Print.','Per a guardar esta edició en PDF, tria Imprimeix.'));
el(down,'h3',t('Paleobiblioteca','Palaeolibrary','Paleobiblioteca'));
el(down,'p',t('Biblioteca privada del autor.','The author’s private library.','Biblioteca privada de l’autor.'));
link(down,t('Aplicación móvil','Mobile app','Aplicació mòbil'),'app/?lang='+codes[k]);
const contact=section('contacto',pages.contacto);
const mail='humberto.ferron@uv.es';link(contact,mail,'mailto:'+mail);
const form=el(contact,'form');
function field(label,tag='input'){const a=el(el(form,'label',label),tag);a.required=true;return a}
const name=field(t('Nombre','Name','Nom')),sender=field(t('Correo electrónico','Email','Correu electrònic'));sender.type='email';
const topic=field(t('Asunto','Subject','Assumpte')),msg=field(t('Mensaje','Message','Missatge'),'textarea');msg.rows=5;
el(form,'button',t('Abrir en mi correo','Open in my email app','Obri en el meu correu'));
form.onsubmit=e=>{e.preventDefault();location.href='mailto:'+mail+'?subject='+encodeURIComponent(topic.value)+'&body='+encodeURIComponent(msg.value+'\n\n'+name.value+'\n'+sender.value)};
const bib=section('referencias',pages.referencias);
for(const [key,r] of Object.entries(refs).sort((a,b)=>(a[1].author+a[1].year).localeCompare(b[1].author+b[1].year))){
 const p=el(bib,'p');p.id='ref-'+key;
 el(p,'strong',r.author.replaceAll(' and ',t(' y ',' and ',' i '))+(r.year?' ('+r.year+')':'')+'. ');
 el(p,r.type==='book'?'em':'span',r.title);p.append(' ');
 el(p,'em',[r.booktitle||r.journal,r.series].filter(Boolean).join(', '));
 p.append([r.volume+(r.number?' ('+r.number+')':''),r.pages||r.eid,r.publisher].filter(x=>x&&!x.startsWith('undefined')).map(x=>', '+x).join('')+' ');
 if(r.doi||r.url)link(p,r.doi||t('Fuente','Source','Font'),r.doi?'https://doi.org/'+r.doi:r.url)
}
const lic=section('licencia',pages.licencia);licence.forEach(row=>inline(el(lic,'p'),row[k]));
link(lic,t('Créditos de las ilustraciones','Image credits','Crèdits de les il·lustracions'),'creditos.html');
document.body.replaceChildren(root);
if(!navigator.onLine)dispatchEvent(new Event('offline'));
function go(id){const node=document.getElementById(id);if(!node)return;if(node.tagName==='DETAILS')node.open=true;node.scrollIntoView()}
addEventListener('hashchange',()=>go(decodeURIComponent(location.hash.slice(1))));
if(target)go(target);
if(target && query.has('passage'))history.replaceState(null,'',to(codes[k],target));
let scheduled=false,last,saveTimer;
function remember(){
 if(!last)return;
 try{localStorage.setItem(positionKey,JSON.stringify({href:rootPath+'index.html#'+last,title:chapters.find(c=>c.sections.some(s=>s[0]===last))?.title[k],saved:Date.now()}))}catch{}
}
addEventListener('pagehide',remember);
const anchors=[...main.querySelectorAll('section')];
function sync(){
 const node=anchors.find(n=>n.getBoundingClientRect().bottom>90);
 if(node){
 active=node.id;
 if(ids.includes(active)&&active!==last){last=active;clearTimeout(saveTimer);saveTimer=setTimeout(remember,550)}
}
 languages.forEach((a,i)=>a.href=to(codes[i],active));scheduled=false
}
sync();addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(sync)}},{passive:true});
})().catch(err=>console.error(err));