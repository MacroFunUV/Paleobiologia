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
// El lector ya monta los tutores temáticos en cada pasaje.
const companion=document.createElement('script');
companion.dataset.readerLang=codes[k];
companion.src='asistentes/integracion.js?v=258';
document.head.append(companion);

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
menu.onchange=()=>{if(location.hash==='#'+menu.value)go(menu.value);else location.hash=menu.value;menu.selectedIndex=0};
link(bar,'App','app/?lang='+codes[k]);
const back=link(bar,t('Inicio','Home','Inici'),'#inicio');const print=el(bar,'button',t('Imprimir','Print','Imprimeix'));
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
 if(titles.some(row=>row[0]===tid)){
 const launch=el(box,'button',t('Abrir tutor','Open tutor','Obri el tutor'));
 launch.type='button';
 launch.onclick=async()=>{
  launch.disabled=true;
  box.querySelector('.tutor-status')?.remove();const notice=el(box,'p',t('Conectando…','Connecting…','Connectant…'));
  notice.className='tutor-status';notice.role='status';
  try{
   const cfg=await (await fetch('asistentes/config.json',{cache:'no-store'})).json();
   if(!cfg.enabled||cfg.endpoint!=="https://desktop-tmccurk.tail0fac6b.ts.net"||!['book_fingerprint','registry_fingerprint'].every(key=>/^[a-f0-9]{64}$/.test(cfg[key])))throw Error();
   const url=new URL('/piloto-'+codes[k]+'.html',cfg.endpoint);
   url.search=new URLSearchParams({scope:tid,lang:codes[k],passage:id,book:cfg.book_fingerprint,registry:cfg.registry_fingerprint});
   const frame=el(box,'iframe');
   frame.title=titleForTutor();frame.style.width='100%';frame.height='680';frame.referrerPolicy='no-referrer';
   function titleForTutor(){return titles.find(row=>row[0]===tid)[2+k]}
   function receive(e){
    if(e.origin!==url.origin||e.source!==frame.contentWindow||e.data?.type!=='paleo-ready')return;
    const m=e.data;
    if(m.scope===tid&&m.lang===codes[k]&&m.passage===id&&m.book_fingerprint===cfg.book_fingerprint&&m.registry_fingerprint===cfg.registry_fingerprint){
     clearTimeout(timer);removeEventListener('message',receive);notice.remove();launch.remove();frame.hidden=false;frame.focus();
    }
   }
   frame.hidden=true;addEventListener('message',receive);
   const timer=setTimeout(()=>{removeEventListener('message',receive);frame.remove();fail()},15000);
   frame.src=url.href;
  }catch{fail()}
  function fail(){launch.disabled=false;notice.textContent=t('Tutor no disponible. Comprueba la conexión y vuelve a intentarlo.','Tutor unavailable. Check your connection and try again.','Tutor no disponible. Comprova la connexió i torna-ho a provar.')}

 };
 }else  link(box,t('Abrir tutor en castellano','Open tutor in Spanish','Obri el tutor en castellà'),'es/introduccion.html#tutor-'+tid)
 }
 }}
const tutorList=el(section('tutores',pages.tutores),'ol');
titles.forEach(r=>link(el(tutorList,'li'),r[k+2],'#scope-'+r[0]));
const gl=section('glosario',pages.glosario),gt=el(el(gl,'div',null,'scroll'),'table');
el(gl,'p',t('Consulta cómo se dice un término científico en los tres idiomas.','Look up a scientific term in any of the three languages.','Consulta com es diu un terme científic en les tres llengües.'));
const term=el(gl,'input');term.type='search';term.placeholder=t('Buscar término','Find a term','Busca un terme');term.setAttribute('aria-label',term.placeholder);gl.append(gt.parentNode);
term.oninput=()=>{for(const r of Array.from(gt.rows).slice(1))r.hidden=![...r.cells].some(c=>norm(c.textContent).includes(norm(term.value.trim())))};
for(const [i,row] of [['Castellano','English','Valencià'],...glossary.sort((a,b)=>a[k].localeCompare(b[k]))].entries()){
 const tr=el(gt,'tr');row.forEach(s=>el(tr,i?'td':'th',s))}
const lab=section('practicas',pages.practicas);
el(lab,'h3',t('Prácticas y simulaciones','Practicals and simulations','Pràctiques i simulacions'));
const cards=el(lab,'div',null,'choices');
link(cards,t('Deriva genética','Genetic drift','Deriva genètica'),resource('deriva'));
link(cards,t('Rarefacción en R','Rarefaction in R','Rarefacció en R'),resource('rarefaccion'));
link(cards,t('Código y datos','Code and data','Codi i dades'),'recursos.html');
el(lab,'h3',t('Modelos interactivos','Interactive models','Models interactius'));
const models=el(lab,'ul');
for(const [url,...labels] of [
['https://macrofun.shinyapps.io/modelo_logistico_simple/','Crecimiento logístico','Logistic growth','Creixement logístic'],
['https://macrofun.shinyapps.io/modelo_logistico_acoplado','Modelos logísticos acoplados','Coupled logistic models','Models logístics acoblats'],
['https://macrofun.shinyapps.io/modelo_logistico_acoplado3fases','Tres faunas evolutivas','Three evolutionary faunas','Tres faunes evolutives'],
['https://pmneila.github.io/jsexp/grayscott/','Reacción y difusión','Reaction and diffusion','Reacció i difusió']])link(el(models,'li'),labels[k],url);
el(lab,'h3',t('Vídeos y tutoriales','Videos and tutorials','Vídeos i tutorials'));
link(lab,t('Introducción a Paleobiology Database','Introduction to the Paleobiology Database','Introducció a Paleobiology Database'),'https://bookdown.org/humgrafe/Paleobiologia/videos/Curso%20PBDB.mp4');
el(lab,'h3',t('Juegos y repaso','Games and revision','Jocs i repàs')).id='repaso';
link(lab,t('Acceder con la clave de aula','Enter with the class password','Entra amb la clau de l’aula'),'juegos/?lang='+codes[k]);
const down=section('descargas',pages.descargas);
const panel=label=>{const box=el(down,'article',null,'download');el(box,'h3',label);return box};
const editions=panel(t('El libro','The book','El llibre'));
for(const [i,name] of ['Castellano','English','Valencià'].entries()){
 const line=el(editions,'div',null,'formats');el(line,'strong',name);
 for(const ext of ['pdf','epub']){
 const a=link(line,ext.toUpperCase(),'descargas/paleobiologia-esencial-'+['es','en','va'][i]+'-parcial.'+ext);
 a.download='';a.setAttribute('aria-label',name+' · '+ext.toUpperCase())
 }}
const library=panel(t('Paleobiblioteca','Palaeolibrary','Paleobiblioteca'));
const courseLibrary='https://desktop-tmccurk.tail0fac6b.ts.net/fuentes?lang='+codes[k], courseWorks=new Set(["agnesi2007-gigantes","allmon2020-a2ea76","alvarez2007-aljahiz","bak1991-3226ec","benton2010-hateg","brenchley1997-89f10f","buffetaut1991-desfossiles","chapman2017-laozhuang","dietrich2003-f123a0","faria2017-8bcaa6","fitzjames2022-epigenetic","foote2007-54bbf9","gould1979-1254eb","grehan2018-f3d1bf","hunt2025-punctuated","kohler2021-falconeri","kutschera2004-cd3ecb","kutschera2007-6b6db0","laland2014-bcad6b","levit-olsson2006-orthogenesis","liu2016-zhuangzi","loison2018-830bad","malik2019-oldtexts","martin2014-35587f","navazoruiz2024-pradovargas","nova2023-ciclope","olson1981-48d6b8","osborn1933-e21682","rudwick1985-meaning","rudwick2018-be026b","sander2002-81ab5d","scarborough2022-elefantes","sepkoski1997-060b9b","sequeiros2002-6e2a13","shen2014-evolutionism","sole1999-733cf8","sourtovar2004-mitos","stanley1975theory","tamborini2020-40ade6","uller2018-developmental-bias","walton2001-lyngurium","watts2019-a216f0","weishampel2023-1cce0d","holland2025-stratigraphic","kidwell-holland2002-quality","raja2021-preprint-bias","chao2012coverage"]);
const askWork=(p,key='')=>{const a=link(p,t('Pregunta a la fuente','Ask this source','Pregunta a la font'),courseLibrary+(key?'&obra='+encodeURIComponent(key):''));a.style.cssText='display:inline-block;padding:.55rem .35rem;line-height:1.55;min-height:44px;font:600 16px/1.65 system-ui';return a};
el(library,'p',t('Escoge una obra y consulta las páginas citadas con la clave de aula.','Choose a work and check the cited pages with your course key.','Tria una obra i consulta les pàgines citades amb la clau d’aula.'));
askWork(library);
const personal=el(library,'details');
el(personal,'summary',t('Acceso personal del docente','Teacher access','Accés personal del docent'));
el(personal,'p',t('Acceso personal desde el ordenador de la oficina. Introduce la clave personal en la biblioteca.','Private access from the office computer. Enter your personal password in the library.','Accés personal des de l’ordinador del despatx. Introdueix la clau personal a la biblioteca.'));
const unlock=el(personal,'button',t('Abrir Paleobiblioteca','Open the library','Obri la Paleobiblioteca'));
const setup=el(personal,'details');
el(setup,'summary',t('Configurar acceso en este dispositivo','Set up access on this device','Configura l’accés en este dispositiu'));
el(setup,'p',t('Indica una vez el puerto del servicio local. Solo se guardará ese número en este navegador.','Enter the local service port once. Only this number will be saved in this browser.','Indica una vegada el port del servei local. Només es guardarà este número al navegador.'));
const port=el(el(setup,'label',t('Puerto local','Local port','Port local')),'input');port.type='number';port.min=1024;port.max=65535;port.required=true;
const save=el(setup,'button',t('Guardar y abrir','Save and open','Guarda i obri'));
const info=el(setup,'p');info.setAttribute('role','status');
const libraryKey='paleo.library.port:'+rootPath;
function openLibrary(n){
 if(!/^\d{4,5}$/.test(n)||+n<1024||+n>65535){setup.open=true;port.focus();return}
 window.open('http://127.0.0.1:'+n+'/','_blank','noopener,noreferrer')
}
unlock.onclick=()=>{let n;try{n=localStorage.getItem(libraryKey)}catch{}openLibrary(n)};
save.onclick=()=>{
 if(!port.reportValidity())return;
 try{localStorage.setItem(libraryKey,port.value);info.textContent=t('Acceso guardado.','Access saved.','Accés guardat.')}catch{}
 openLibrary(port.value)
};
const mobile=panel(t('Aplicación móvil','Mobile app','Aplicació mòbil'));
el(mobile,'p',t('Instala la app o guarda la lectura en los tres idiomas para consultarla sin conexión.','Install the app or save the book in all three languages for offline reading.','Instal·la l’aplicació o guarda la lectura en les tres llengües per a consultar-la sense connexió.'));
link(mobile,t('Abrir la app','Open the app','Obri l’aplicació'),'app/?lang='+codes[k]);
const contact=section('contacto',pages.contacto);
const mail='humberto.ferron@uv.es';link(contact,mail,'mailto:'+mail);
el(contact,'p',t('Tu nombre, correo y mensaje se enviarán a Humberto Ferrón para responder a tu consulta. Evita incluir datos sensibles.','Your name, email and message will be sent to Humberto Ferrón so he can reply. Please leave out sensitive information.','El nom, el correu i el missatge s’enviaran a Humberto Ferrón perquè puga respondre a la consulta. Evita incloure dades sensibles.'));
const form=el(contact,'form');
function field(label,tag='input'){const a=el(el(form,'label',label),tag);a.required=true;return a}
const name=field(t('Nombre','Name','Nom')),sender=field(t('Correo electrónico','Email','Correu electrònic'));sender.type='email';
const topic=field(t('Asunto','Subject','Assumpte')),msg=field(t('Mensaje','Message','Missatge'),'textarea');msg.rows=6;
name.autocomplete='name';sender.autocomplete='email';
const inputs=[name,sender,topic,msg];
inputs.forEach((v,i)=>{v.maxLength=[100,254,160,4000][i];v.oninput=()=>v.setCustomValidity('')});
const trap=el(form,'input');trap.name='website';trap.hidden=true;trap.autocomplete='off';trap.tabIndex=-1;
const send=el(form,'button',t('Enviar mensaje','Send message','Envia el missatge'));send.type='submit';
const status=el(form,'p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
const draft=el(form,'button',t('Abrir en mi correo','Open in my email app','Obri en el meu correu'));draft.type='button';
draft.onclick=()=>{location.href='mailto:'+mail+'?subject='+encodeURIComponent(topic.value)+'&body='+encodeURIComponent(msg.value+'\n\n'+name.value+'\n'+sender.value)};
form.onsubmit=async e=>{
 e.preventDefault();if(send.disabled)return;
 for(const v of inputs)if(!v.value.trim()){v.setCustomValidity(t('Completa este campo.','Please fill in this field.','Ompli este camp.'));v.reportValidity();return}
 const body=JSON.stringify({name:name.value,email:sender.value,subject:topic.value,message:msg.value,website:trap.value});
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),35000);
 send.disabled=true;inputs.forEach(v=>v.readOnly=true);
 status.textContent=t('Enviando…','Sending…','Enviant…');
 try{
  const result=await fetch('https://desktop-tmccurk.tail0fac6b.ts.net/api/contacto',{method:'POST',headers:{'Content-Type':'application/json'},body,signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'});
  if(result.status===202){form.reset();feedback.replaceChildren();status.textContent=t('El servidor de correo ha aceptado tu mensaje. Gracias.','The mail server has accepted your message. Thank you.','El servidor de correu ha acceptat el missatge. Gràcies.')}
  else if(result.status===429)status.textContent=t('Se ha alcanzado el límite de envíos o el mensaje está repetido. Espera unos minutos.','Too many requests or a duplicate message. Please wait a few minutes.','S’ha arribat al límit d’enviaments o el missatge està repetit. Espera uns minuts.');
  else if([400,413].includes(result.status))status.textContent=t('Revisa el correo y los campos del formulario.','Check your email address and the form fields.','Revisa el correu i els camps del formulari.');
  else throw Error();
 }catch{status.textContent=t('No se pudo confirmar el envío. El texto sigue aquí. Puedes copiarlo o abrir tu correo.','We could not confirm submission. Your text is still here. Copy it or open your email app.','No s’ha pogut confirmar l’enviament. El text continua ací. Pots copiar-lo o obrir el correu.')}
 finally{clearTimeout(timer);send.disabled=false;inputs.forEach(v=>v.readOnly=false)}
};

const copy=el(form,'button',t('Copiar mensaje','Copy message','Copia el missatge'));copy.type='button';
const feedback=el(form,'p');feedback.setAttribute('role','status');
copy.onclick=async()=>{const text=[topic.value,msg.value,name.value,sender.value].join('\n\n');try{await navigator.clipboard.writeText(text);feedback.textContent=t('Mensaje copiado.','Message copied.','Missatge copiat.')}catch{feedback.replaceChildren();const a=el(feedback,'textarea');a.value=text;a.select()}};
const bib=section('referencias',pages.referencias);
askWork(el(bib,'p'));
for(const [key,r] of Object.entries(refs).sort((a,b)=>(a[1].author+a[1].year).localeCompare(b[1].author+b[1].year))){
 const p=el(bib,'p');p.id='ref-'+key;
 el(p,'strong',r.author.replaceAll(' and ',t(' y ',' and ',' i '))+(r.year?' ('+r.year+')':'')+'. ');
 el(p,r.type==='book'?'em':'span',r.title);p.append(' ');
 el(p,'em',[r.booktitle||r.journal,r.series].filter(Boolean).join(', '));
 p.append([r.volume+(r.number?' ('+r.number+')':''),r.pages||r.eid,r.publisher].filter(x=>x&&!x.startsWith('undefined')).map(x=>', '+x).join('')+' ');
 if(courseWorks.has(key)){p.append(' ');askWork(p,key);p.append(' · ')}
 if(r.doi||r.url)link(p,r.doi||t('Fuente','Source','Font'),r.doi?'https://doi.org/'+r.doi:r.url)
}
const lic=section('licencia',pages.licencia);licence.forEach(row=>inline(el(lic,'p'),row[k]));
link(lic,t('Créditos de las ilustraciones','Image credits','Crèdits de les il·lustracions'),'creditos.html?lang='+codes[k]);
document.body.replaceChildren(root);
if(!navigator.onLine)dispatchEvent(new Event('offline'));
const screens=[...main.children].filter(x=>x.tagName==='SECTION');
const isReading=s=>s.id==='lectura'||s.classList.contains('passage');
function go(id){
 const node=document.getElementById(id)||home;
 const parent=node.closest('section')||home;
 const reading=isReading(parent);
 for(const s of screens)s.hidden=reading?!isReading(s):s!==parent;
 if(node.tagName==='DETAILS')node.open=true;
 active=parent.id;back.hidden=parent===home;print.hidden=!reading;
 if(node===parent&&!parent.classList.contains('passage'))window.scrollTo({top:0,behavior:'instant'});
 else node.scrollIntoView({behavior:'instant',block:'start'});
 languages.forEach((a,i)=>a.href=to(codes[i],active));
}
root.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.getAttribute('href')?.startsWith('#')&&a.hash===location.hash){e.preventDefault();go(a.hash.slice(1))}});
addEventListener('hashchange',()=>go(decodeURIComponent(location.hash.slice(1))));
go(target||'inicio');
if(target && query.has('passage'))history.replaceState(null,'',to(codes[k],target));
let scheduled=false,last,saveTimer;
function remember(){
 if(!last)return;
 try{localStorage.setItem(positionKey,JSON.stringify({href:rootPath+'index.html#'+last,title:chapters.find(c=>c.sections.some(s=>s[0]===last))?.title[k],saved:Date.now()}))}catch{}
}
addEventListener('pagehide',remember);
const anchors=[...main.querySelectorAll('section')];
function sync(){
 const node=anchors.find(n=>!n.hidden&&n.getBoundingClientRect().bottom>90);
 if(node){
 active=node.id;
 if(ids.includes(active)&&active!==last){last=active;clearTimeout(saveTimer);saveTimer=setTimeout(remember,550)}
}
 languages.forEach((a,i)=>a.href=to(codes[i],active));scheduled=false
}
sync();addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(sync)}},{passive:true});
})().catch(err=>console.error(err));