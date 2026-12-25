// Public credits and classroom entry share the reader's language and captions.
(async function(){
'use strict';
const base=new URL('../',document.currentScript.src),codes=['CAS','ENG','VAL'];
let code=new URL(location.href).searchParams.get('lang');
try{if(!codes.includes(code))code=localStorage.getItem('paleo.lang:'+base.pathname)}catch{}
const k=Math.max(0,codes.indexOf(code)),t=(...v)=>v[k], games=!!document.querySelector('#entrada');
code=codes[k];
document.documentElement.lang=t('es','en-GB','ca-valencia');
const el=(s,...texts)=>{const a=document.querySelector(s);if(a)a.textContent=t(...texts);return a};
const point=(a,page)=>{const u=new URL(page,base);u.searchParams.set('lang',code);a.href=u};
const title=t('Paleobiología Esencial','Essential Palaeobiology','Paleobiologia Essencial');
const heading=games?t('Paleobiología en juego','Palaeobiology games','Paleobiologia en joc'):t('Créditos de las ilustraciones','Image credits','Crèdits de les il·lustracions');
document.title=heading+' · '+title;
document.querySelector('meta[name=description]').content=games?t('Acceso a los cuatro juegos de aula.','Access the four classroom games.','Accés als quatre jocs d’aula.'):t('Procedencia y atribución de las ilustraciones del libro.','Sources and attribution for the illustrations in the book.','Procedència i atribució de les il·lustracions del llibre.');
const brand=document.querySelector('.brand');
brand.firstChild.data=title.toUpperCase();point(brand,'index.html');
const nav=document.querySelector('header nav');
nav.setAttribute('aria-label',t('Principal','Main navigation','Principal'));
const links=[['index.html#lectura','Libro','Book','Llibre'],['index.html#practicas','Aplicaciones y prácticas','Activities and practicals','Aplicacions i pràctiques'],['index.html#descargas','Descargas','Downloads','Descàrregues'],['app/','App móvil','Mobile app','Aplicació mòbil']];
[...nav.querySelectorAll('a')].forEach((a,i)=>{const [page,...labels]=links[i];a.textContent=t(...labels);point(a,page)});
const picker=document.createElement('nav');picker.className='app-languages';picker.setAttribute('aria-label','Idioma / Language / Llengua');
for(const [i,c] of codes.entries()){
 const a=document.createElement('a'),u=new URL(location.href);u.searchParams.set('lang',c);
 a.textContent=c;a.href=u;a.hreflang=['es','en-GB','ca-valencia'][i];a.title=['Castellano','English','Valencià'][i];
 if(k===i)a.setAttribute('aria-current','page');picker.append(a);
}
document.querySelector('.page-title').before(picker);
document.querySelector('h1').textContent=heading;
const foot=document.querySelector('footer .wrap>div');foot.firstChild.data=title+' · Humberto G. Ferrón';
const license=el('footer a[href$="licencia.html"]','Licencia y créditos','Licence and credits','Llicència i crèdits');point(license,'index.html#licencia');
if(games){
 el('.eyebrow','Juegos de mesa · Acceso restringido','Board games · Restricted access','Jocs de taula · Accés restringit');
 el('.page-title p:last-child','El libro incluye cuatro juegos de mesa: PaleoReto, Pulso Fósil, La Ruta del Tiempo Profundo y ¿Qué llevo en el cráneo?','The book includes four board games. Their Spanish titles are PaleoReto, Pulso Fósil, La Ruta del Tiempo Profundo and ¿Qué llevo en el cráneo?','El llibre inclou quatre jocs de taula amb els títols en castellà PaleoReto, Pulso Fósil, La Ruta del Tiempo Profundo i ¿Qué llevo en el cráneo?');
 el('#entrada','Acceso de aula','Classroom access','Accés a l’aula');
 el('#entrada + p','Usa la misma clave de aula que para los tutores del libro. Puedes jugar y consultar los materiales en castellano, valenciano e inglés. Necesitas conexión a Internet.','Use the same course key as for the book tutors. The games and materials are available in Spanish, Valencian and English. You need an internet connection.','Utilitza la mateixa clau d’aula que per als tutors del llibre. Pots jugar i consultar els materials en castellà, valencià i anglés. Necessites connexió a Internet.');
 const access=el('a.button','Entrar con la clave de aula ↗','Enter with the course key ↗','Entra amb la clau d’aula ↗');
 point(access,access.href);
 point(el('section a[href$="recursos.html"]','Volver a Aplicaciones y prácticas','Back to activities and practicals','Torna a Aplicacions i pràctiques'),'index.html#practicas');
 const guide=document.createElement('section');
 guide.className='section';
 const heading=document.createElement('h2');
 heading.textContent=t('Cómo se juega','How to play','Com s’hi juga');guide.append(heading);
 const gamesList=[
  [
    "PaleoReto",
    "Lanza el dado y responde a la pregunta del color de tu casilla. En las estaciones puedes ganar un sector. Cuando hayas reunido los tres o seis sectores de tu modalidad, vuelve al centro para resolver el caso final.",
    "Roll the die and answer a question matching the colour of the space you land on. Earn sectors at stations. Once you have collected the three or six sectors required in your game, return to the centre to solve the final case.",
    "Llança el dau i respon a la pregunta del color de la casella on has caigut. A les estacions pots guanyar un sector. Quan reunisques els tres o sis sectors de la teua modalitat, torna al centre per a resoldre el cas final."
  ],
  [
    "Pulso Fósil",
    "En un duelo, escucha la pregunta completa y espera la señal para tocar el tótem. Tienes cinco segundos para una respuesta rápida o diez si debes justificarla. En la modalidad simultánea, todos los equipos muestran su respuesta a la vez.",
    "In a duel, listen to the whole question and wait for the signal before touching the totem. You have five seconds to give a short answer or ten if you need to explain it. In simultaneous play, all teams reveal their answers together.",
    "En un duel, escolta la pregunta sencera i espera el senyal per a tocar el tòtem. Tens cinc segons per a una resposta ràpida o deu si l’has de justificar. En la modalitat simultània, tots els equips mostren la resposta alhora."
  ],
  [
    "La Ruta del Tiempo Profundo",
    "El tablero recorre la historia de la Tierra en 36 casillas. Pulsa el número de una piedra para explorar su ficha. Para jugar en mesa, imprime el tablero a tamaño real en una hoja A3 o en dos hojas A4.",
    "Follow Earth’s history across 36 spaces. Select a numbered stone to explore its topic. For tabletop play, print the board at actual size on one A3 sheet or two A4 sheets.",
    "El tauler recorre la història de la Terra en 36 caselles. Prem el número d’una pedra per a explorar-ne la fitxa. Per a jugar a taula, imprimix el tauler a mida real en un full A3 o en dos fulls A4."
  ],
  [
    "¿Qué llevo en el cráneo?",
    "Coloca una carta en tu diadema sin mirarla. Tienes un minuto para adivinar qué representa con preguntas que admitan «sí», «no» o «depende». A los 30 segundos puedes pedir una pista.",
    "Put a card in your headband without looking at it. You have one minute to guess what it shows by asking questions that can be answered with “yes”, “no” or “it depends”. After 30 seconds you can ask for a clue.",
    "Posa una carta a la diadema sense mirar-la. Tens un minut per a endevinar què representa amb preguntes que admeten «sí», «no» o «depén». Al cap de 30 segons pots demanar una pista."
  ]
];
 for(const [name,...desc] of gamesList){
  const d=document.createElement('details'),summary=document.createElement('summary'),p=document.createElement('p');
  summary.textContent=name;summary.lang='es';p.textContent=t(...desc);
  d.append(summary,p);guide.append(d);
 }
 document.querySelector('main').append(guide);
 return;
}
foot.lastChild.data=t('Edición en preparación · Noviembre de 2026','Edition in progress · November 2026','Edició en preparació · Novembre de 2026');
point(el('footer a[href$="bibliografia.html"]','Bibliografía','References','Bibliografia'),'index.html#referencias');
const self=document.querySelector('footer a[href$="creditos.html"]');self.textContent=heading;point(self,'creditos.html');
el('.eyebrow','Procedencia de los materiales','Sources of materials','Procedència dels materials');
el('.page-title p:last-child','Se conservan los créditos indicados en los pies de las figuras de esta edición. Los materiales de terceros mantienen sus condiciones particulares.','These credits follow the figure captions in this edition. Third-party materials remain subject to their own terms of use.','Es conserven els crèdits dels peus de figura d’esta edició. Els materials de tercers mantenen les seues condicions d’ús.');
const entries=[...document.querySelectorAll('details')];
function format(p,text,original){
 const fragment=document.createDocumentFragment();
 for(const part of text.split(/(\*[^*]+\*|\[[^\]]+\]\(https:\/\/[^)]+\))/g)){
  if(part.startsWith('*')&&part.endsWith('*')&&part.length>2){const em=document.createElement('em');em.textContent=part.slice(1,-1);fragment.append(em)}
  else if(part.startsWith('[')&&original){const a=original.cloneNode(false);a.textContent=t('Ver figura original en Bookdown','View original figure on Bookdown','Consulta la figura original en Bookdown');fragment.append(a)}
  else fragment.append(part)
 }
 if(original&&!fragment.querySelector('a'))fragment.append(' ',original);
 p.replaceChildren(fragment)
}
try{
 const res=await fetch(new URL('assets/libro-trilingue.json',base));if(!res.ok)throw Error();
 const data=await res.json();
 const figs=data.chapters.flatMap(x=>x.sections.flatMap(y=>y[1])).filter(row=>row[0]==='img');
 const ids=['distribucionrocas','actuotafabundancias','probabilidadmuestreo1','probabilidadmuestreo2','rarefaccion1','rarefaccion2'];
 const rows=entries.map(d=>{
  const label=d.querySelector('summary'),p=d.querySelector('p'),a=p.querySelector('a'),name=label.textContent;
  let text;
  if(name==='kahoot.jpg')text=t(p.textContent,'Kahoot quiz on the modern evolutionary synthesis','Kahoot de repàs de la síntesi evolutiva');
  else if(/^C1-B09_(comun|normalizada)\.png$/.test(name))text=t(p.textContent,'Graph for the rarefaction practical, calculated in R using teaching datasets derived from the Paleobiology Database.','Gràfic de la pràctica de rarefacció calculat en R amb les llistes didàctiques derivades de la Paleobiology Database.');
  else{
   const row=a?figs.find(f=>f[4].id==='fig-'+ids[Number(name.split('.')[1])-46]):figs.find(f=>f[1]===p.textContent);
   if(!row||!row[1+k])throw Error(name);
   text=row[1+k];
  }
  return ()=>{if(name.startsWith('Figura '))label.textContent=name.replace('Figura ',t('Figura ','Figure ','Figura '));format(p,text,a)}
 });
 rows.forEach(render=>render());
}catch{
 const note=document.createElement('p');note.role='status';note.textContent=t('Se muestran los créditos originales en castellano.','The original credits are shown in Spanish.','Es mostren els crèdits originals en castellà.');
 document.querySelector('.page-title').append(note);document.querySelector('main section').lang='es';
}
})();
